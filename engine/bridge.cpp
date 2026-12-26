// What the page calls. Google's engine plays the match; this hands it the teams and the keys, and
// hands back where everybody is and how every joint is turned.
#include <emscripten.h>
#include <cmath>
#include <cstdlib>
#include <cstring>
#include "game_env.hpp"
#include "gametask.hpp"
#include "onthepitch/match.hpp"
#include "onthepitch/AIsupport/AIfunctions.hpp"
#include "onthepitch/player/player.hpp"
#include "onthepitch/player/playerofficial.hpp"
#include "onthepitch/player/humanoid/humanoid.hpp"

// The pose is protected in the engine; a derived class may name it.
typedef BodyPose HumanoidBase::*PosePtr;
template <typename Tag, typename Tag::type M> struct Open { friend typename Tag::type get(Tag) { return M; } };
struct PoseTag { typedef PosePtr type; friend type get(PoseTag); };
template struct Open<PoseTag, &HumanoidBase::pose>;
struct BodyTag { typedef std::unique_ptr<HumanoidBase> PlayerBase::*type; friend type get(BodyTag); };
template struct Open<BodyTag, &PlayerBase::humanoid>;
struct CardTag { typedef int Player::*type; friend type get(CardTag); };
template struct Open<CardTag, &Player::cards>;

namespace {
GameEnv *env = nullptr;
const int HEAD = 48, BODY = 72, MEN = 25;
float out[HEAD + BODY * MEN];
float stats[2][11][player_stat_max];
float heights[2][11];
float spots[2][11][5];  // x, y, role, kick off x, kick off y
unsigned seed = 1;

Match *match() { return env->context->gameTask->GetMatch(); }
// two people a side at most
AIControlledKeyboard *pad(int team, int n) { return GetControllers()[(team ? MAX_PLAYERS : 0) + n]; }
int men[2] = {11, 11};

void bones(float *o, HumanoidBase *h, bool mirror) {
  if (mirror) h->Mirror();
  const BodyPose &p = h->*get(PoseTag());
  for (int i = 0; i < 3; i++) o[i] = p.position.coords[i];
  for (int j = 0; j < body_part_max; j++)
    for (int k = 0; k < 4; k++) o[3 + j * 4 + k] = p.rotations[j].elements[k];
  if (mirror) h->Mirror();
}
// A walking man moves on a clock of his own (Player::Steps): this is where he is between two of his moments.
struct Between { float was[3 + body_part_max * 4], is[3 + body_part_max * 4]; Player *man = nullptr; int64_t at = 0; } between[22];
void smooth(float *o, Between &b, Player *man, int64_t now) {
  const int size = 3 + body_part_max * 4;
  if (b.man != man || now < b.at) { std::copy(o, o + size, b.is); std::copy(o, o + size, b.was); b.man = man; }
  else if (now != b.at) { if (man->moves) { std::copy(b.is, b.is + size, b.was); std::copy(o, o + size, b.is); } }
  b.at = now;
  const float a = man->clock;
  if (a > 0.999f || hypotf(b.is[0] - b.was[0], b.is[1] - b.was[1]) > 0.4f) return;
  for (int i = 0; i < 3; i++) o[i] = b.was[i] + (b.is[i] - b.was[i]) * a;
  for (int j = 0; j < body_part_max; j++) {
    const float *p = b.was + 3 + j * 4, *q = b.is + 3 + j * 4;
    const float s = p[0] * q[0] + p[1] * q[1] + p[2] * q[2] + p[3] * q[3] < 0 ? -1 : 1;
    float l = 0, *r = o + 3 + j * 4;
    for (int k = 0; k < 4; k++) { r[k] = p[k] * s * (1 - a) + q[k] * a; l += r[k] * r[k]; }
    l = sqrtf(l);
    for (int k = 0; k < 4; k++) r[k] /= l;
  }
}
int indexOf(Player *p) {
  if (!p) return -1;
  for (int t = 0; t < 2; t++) {
    std::vector<Player *> all;
    match()->GetTeam(t)->GetAllPlayers(all);
    for (size_t i = 0; i < all.size(); i++) if (all[i] == p) return t * 11 + i;
  }
  return -1;
}
}  // namespace

extern "C" {
EMSCRIPTEN_KEEPALIVE float *tl_out() { return out; }
EMSCRIPTEN_KEEPALIVE float *tl_stats(int t, int i) { return stats[t][i]; }
EMSCRIPTEN_KEEPALIVE float *tl_height(int t) { return heights[t]; }
EMSCRIPTEN_KEEPALIVE float *tl_spot(int t, int i) { return spots[t][i]; }

EMSCRIPTEN_KEEPALIVE void tl_boot() {
  setenv("GFOOTBALL_DATA_DIR", "/data", 1);
  setenv("GFOOTBALL_FONT", "/data/font.ttf", 1);
  env = new GameEnv();
  env->game_config.render = false;
  env->game_config.render_resolution_x = 64;
  env->game_config.render_resolution_y = 36;
  SetGame(env);
  env->start_game();
  SetGame(env);
}

// people: how many of the page's players are on each side. n: how many men each side has (a match has 11,
// the training ground fewer). minutes: real minutes of play in a half. The ball starts at x, y (-1 to 1).
// The engine never ends a half by itself here: the page has the watch and calls tl_order.
EMSCRIPTEN_KEEPALIVE void tl_start(int people0, int people1, int n0, int n1, float level0, float level1, float minutes, int s, int offsides, float x, float y) {
  SetGame(env);
  seed = s;
  men[0] = n0; men[1] = n1;
  auto c = ScenarioConfig::make();
  for (int t = 0; t < 2; t++)
    for (int i = 0; i < men[t]; i++) {
      const float *q = spots[t][i];
      FormationEntry f(0, 0, e_PlayerRole(int(q[2])), false, true);
      f.position = Vector3(q[0], q[1], 0);
      f.start_position = Vector3(q[3], q[4], 0);
      (t ? c->right_team : c->left_team).push_back(f);
    }
  c->ball_position = Vector3(x * pitchHalfW / X_FIELD_SCALE, y * pitchHalfH / Y_FIELD_SCALE, 0);
  c->left_agents = people0;
  c->right_agents = people1;
  c->left_team_difficulty = level0;
  c->right_team_difficulty = level1;
  c->offsides = offsides;
  c->game_engine_random_seed = s;
  c->game_duration = 100000000;
  c->second_half = 100000000;
  GetConfiguration()->Set("match_duration", (minutes / 45.0f - 0.05f) / 0.2f);
  env->reset(*c, true);
}

// mode: 1 kick off, 2 goal kick, 3 free kick, 4 corner, 5 throw in, 6 penalty. wait: seconds until everybody is in place.
EMSCRIPTEN_KEEPALIVE void tl_order(int mode, int team, float x, float y, float wait) {
  SetGame(env);
  match()->GetReferee()->Order(e_GameMode(mode), team, Vector3(x, y, 0), int(wait * 100) * 10);
}
// the way the ball would go: velocity and spin, then x, y, z every 20 ms
EMSCRIPTEN_KEEPALIVE float *tl_flight(float vx, float vy, float vz, float sx, float sy, float sz) {
  static Vector3 way[300];
  static float path[150 * 3];
  SetGame(env);
  match()->GetBall()->Foresee(Vector3(vx, vy, vz), sx, sy, sz, way, 300);
  for (int i = 0; i < 150; i++) for (int k = 0; k < 3; k++) path[i * 3 + k] = way[i * 2].coords[k];
  return path;
}
// on: the next kick of this side sends the ball exactly this way
EMSCRIPTEN_KEEPALIVE void tl_strike(int on, int blind_ms, int team, float vx, float vy, float vz, float sx, float sy, float sz) {
  SetGame(env);
  Match::Strike &s = match()->strike;
  s.on = on; s.blind_ms = blind_ms; s.team = team; s.v = Vector3(vx, vy, vz); s.spinX = sx; s.spinY = sy; s.spinZ = sz;
}
EMSCRIPTEN_KEEPALIVE void tl_taker(int team, int i) { SetGame(env); match()->setPieceTaker[team] = i; }
// a man in the box at a corner: where he runs (pitch axes) and how fast
EMSCRIPTEN_KEEPALIVE void tl_run(int on, int team, int i, float x, float y, float speed) {
  SetGame(env);
  Match::Runner &r = match()->runner;
  if (!on) { r = Match::Runner(); return; }
  std::vector<Player *> all;
  match()->GetTeam(team)->GetAllPlayers(all);
  if (i < 0 || i >= (int)all.size()) return;
  r.on = true; r.team = team; r.man = all[i]; r.speed = speed;
  r.way = (Vector3(x, y, 0) * (team == 1 ? -1.0f : 1.0f)).GetNormalized(Vector3(1, 0, 0));
}
EMSCRIPTEN_KEEPALIVE void tl_guess(int on, int team, float y) {
  SetGame(env);
  Match::Guess &g = match()->guess[team];
  g.on = on; g.y = y; g.until = 0;
}
EMSCRIPTEN_KEEPALIVE void tl_hurry() { SetGame(env); match()->GetReferee()->Hurry(); }

// a new formation while the match goes on
EMSCRIPTEN_KEEPALIVE void tl_shape(int t) {
  SetGame(env);
  for (int i = 0; i < men[t]; i++) {
    const float *q = spots[t][i];
    TeamData &d = match()->GetMatchData()->GetTeamData(t);
    FormationEntry f = d.GetFormationEntry(i);
    f.role = e_PlayerRole(int(q[2]));
    f.position = Vector3(q[0], q[1], 0) * 0.9f + GetDefaultRolePosition(f.role) * 0.1f;
    d.SetFormationEntry(i, f);
  }
}
// how high and how wide the side plays with the ball and without it
EMSCRIPTEN_KEEPALIVE void tl_lean(int t, float offDepth, float defDepth, float offWidth, float defWidth, float line) {
  SetGame(env);
  TeamAIController *c = match()->GetTeam(t)->GetController();
  c->Lean("position_offense_depth_factor", offDepth);
  c->Lean("position_defense_depth_factor", defDepth);
  c->Lean("position_offense_width_factor", offWidth);
  c->Lean("position_defense_width_factor", defWidth);
  c->highestLine = line;
}
EMSCRIPTEN_KEEPALIVE void tl_level(int t, float v) { SetGame(env); match()->GetTeam(t)->SetAiDifficulty(v); }
EMSCRIPTEN_KEEPALIVE void tl_rest(int t, int i, float v) {
  SetGame(env);
  std::vector<Player *> all;
  match()->GetTeam(t)->GetAllPlayers(all);
  if (i < (int)all.size()) all[i]->RelaxFatigue(v);
}

EMSCRIPTEN_KEEPALIVE void tl_player(int t, int i) {
  SetGame(env);
  match()->GetMatchData()->GetTeamData(t).GetPlayerData(i)->Override(stats[t][i], heights[t][i]);
}

// bits: 0 pass, 1 through, 2 lob, 3 shot, 4 slide, 5 tackle, 6 sprint, 7 switch, 8 keeper out, 9 team press
EMSCRIPTEN_KEEPALIVE void tl_keys(int t, int n, int on, float x, float y, int bits, int style) {
  SetGame(env);
  AIControlledKeyboard *k = pad(t, n);
  if (!on) { if (!k->Disabled()) k->SetDisabled(true); return; }
  if (k->Disabled()) k->SetDisabled(false);
  k->SetDirection(Vector3(x, y, 0));
  static const e_ButtonFunction B[] = {e_ButtonFunction_ShortPass, e_ButtonFunction_LongPass, e_ButtonFunction_HighPass, e_ButtonFunction_Shot, e_ButtonFunction_Sliding, e_ButtonFunction_Pressure, e_ButtonFunction_Sprint, e_ButtonFunction_Switch, e_ButtonFunction_KeeperRush, e_ButtonFunction_TeamPressure};
  for (int i = 0; i < 10; i++) k->SetButton(B[i], bits >> i & 1);
  k->shotStyle = style;
}

// one hundredth of a second
EMSCRIPTEN_KEEPALIVE void tl_step(int n) {
  SetGame(env);
  while (n--) {
    // the engine reseeds itself at every set piece; without this they would all go the same way
    GetScenarioConfig().game_engine_random_seed = seed = seed * 1664525u + 1013904223u;
    env->context->gameTask->ProcessPhase();
    for (int i = 0; i < 4; i++) pad(i & 1, i >> 1)->Latch();
  }
}

EMSCRIPTEN_KEEPALIVE void tl_read() {
  SetGame(env);
  Match *m = match();
  Ball *b = m->GetBall();
  float *o = out;
  memset(out, 0, sizeof(out));
  Vector3 p = b->Predict(0), v = b->GetMovement(), r = b->GetRotation();
  for (int i = 0; i < 3; i++) { o[i] = p.coords[i]; o[3 + i] = v.coords[i]; o[6 + i] = r.coords[i]; }
  o[9] = m->GetScore(0); o[10] = m->GetScore(1);
  o[11] = m->GetMatchTime_ms() / 1000.0; o[12] = m->GetActualTime_ms() / 1000.0;
  o[13] = m->GetMatchPhase(); o[14] = m->IsInPlay(); o[15] = m->IsInSetPiece();
  const RefereeBuffer &f = m->GetReferee()->GetBuffer();
  o[16] = f.active; o[17] = f.desiredSetPiece; o[18] = f.teamID;
  o[19] = f.stopTime / 1000.0; o[20] = f.prepareTime / 1000.0; o[21] = f.startTime / 1000.0;
  o[22] = f.restartPos.coords[0]; o[23] = f.restartPos.coords[1];
  o[24] = m->GetReferee()->GetCurrentFoulType(); o[25] = indexOf(m->GetReferee()->GetCurrentFoulPlayer());
  o[26] = m->IsGoalScored(); o[27] = m->GetLastTouchTeamID(); o[28] = indexOf(m->GetLastTouchPlayer());
  o[29] = indexOf(m->GetDesignatedPossessionPlayer()); o[30] = indexOf(m->GetBallRetainer());
  o[31] = o[32] = o[33] = o[34] = o[40] = o[41] = -1; o[35] = b->BallTouchesNet();
  Vector3 q = b->Predict(500), w = b->Predict(1000);
  o[36] = q.coords[0]; o[37] = q.coords[1]; o[38] = w.coords[0]; o[39] = w.coords[1];
  // where a high ball comes down, by the engine's own look ahead
  if (p.coords[2] > 1.0 && m->GetBallRetainer() == 0)
    for (int ms = 50; ms < 3000; ms += 50) {
      Vector3 z = b->Predict(ms);
      if (z.coords[2] < 0.25) { o[42] = z.coords[0]; o[43] = z.coords[1]; o[44] = ms / 1000.0; break; }
    }
  int n = 0;
  for (int t = 0; t < 2; t++) {
    std::vector<Player *> all;
    m->GetTeam(t)->GetAllPlayers(all);
    for (size_t i = 0; i < 11; i++, n++) {
      if (i >= all.size() || (int)i >= men[t]) continue;
      Player *a = all[i];
      float *d = out + HEAD + n * BODY, s = t ? -1 : 1;  // the second team sees the pitch the other way round
      if (HumanController *c = a->ExternalController()) {
        if (c->GetHIDevice() != pad(t, 0)) { o[40 + t] = n; } else {
        o[31 + t] = n;
        Vector3 dir = c->GetHIDevice()->GetOriginalDirection() * s, res; float power; Player *to = nullptr;
        if (dir.GetLength() < 0.5) dir = a->GetDirectionVec();
        AI_GetPass(a, e_FunctionType_ShortPass, dir.GetNormalized(0), 0.03, 1, 1, res, power, to);
        o[33 + t] = indexOf(to);
        }
      }
      if (!a->IsActive()) continue;
      bones(d, (a->*get(BodyTag())).get(), t == 1);
      smooth(d, between[n], a, m->GetActualTime_ms());
      Vector3 mv = a->GetMovement() * s * a->pace, di = a->GetBodyDirectionVec() * s;
      const Anim *an = a->GetCurrentAnim();
      d[59] = 1; d[60] = a->GetCurrentFunctionType(); d[61] = a->HasPossession(); d[62] = a->*get(CardTag());
      d[63] = a->GetFatigueFactorInv(); d[64] = mv.coords[0]; d[65] = mv.coords[1]; d[66] = di.coords[0]; d[67] = di.coords[1];
      d[68] = a->GetTimeNeededToGetToBall_ms() / 1000.0; d[69] = an->frameNum; d[70] = an->touchFrame; d[71] = a->GetLastTouchTime_ms() / 1000.0;
    }
  }
  std::vector<PlayerBase *> off;
  m->GetOfficialPlayers(off);
  for (size_t i = 0; i < off.size() && i < 3; i++) {
    float *d = out + HEAD + (22 + i) * BODY;
    bones(d, (off[i]->*get(BodyTag())).get(), false);
    Vector3 mv = off[i]->GetMovement();
    d[59] = 1; d[60] = off[i]->GetCurrentFunctionType(); d[64] = mv.coords[0]; d[65] = mv.coords[1];
  }
}
}

void print_stacktrace() {}
void install_stacktrace() {}
