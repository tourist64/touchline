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
const int HEAD = 40, BODY = 72, MEN = 25;
float out[HEAD + BODY * MEN];
float stats[2][11][player_stat_max];
float heights[2][11];
float spots[2][11][5];  // x, y, role, kick off x, kick off y
unsigned seed = 1;

Match *match() { return env->context->gameTask->GetMatch(); }
AIControlledKeyboard *pad(int team) { return GetControllers()[team ? MAX_PLAYERS : 0]; }

void bones(float *o, HumanoidBase *h, bool mirror) {
  if (mirror) h->Mirror();
  const BodyPose &p = h->*get(PoseTag());
  for (int i = 0; i < 3; i++) o[i] = p.position.coords[i];
  for (int j = 0; j < body_part_max; j++)
    for (int k = 0; k < 4; k++) o[3 + j * 4 + k] = p.rotations[j].elements[k];
  if (mirror) h->Mirror();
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

// people: how many of the page's players are on each side. minutes: real minutes of play in a half.
EMSCRIPTEN_KEEPALIVE void tl_start(int people0, int people1, float level0, float level1, float minutes, int s, int offsides) {
  SetGame(env);
  seed = s;
  auto c = ScenarioConfig::make();
  for (int t = 0; t < 2; t++)
    for (int i = 0; i < 11; i++) {
      const float *q = spots[t][i];
      FormationEntry f(0, 0, e_PlayerRole(int(q[2])), false, true);
      f.position = Vector3(q[0], q[1], 0);
      f.start_position = Vector3(q[3], q[4], 0);
      (t ? c->right_team : c->left_team).push_back(f);
    }
  c->left_agents = people0;
  c->right_agents = people1;
  c->left_team_difficulty = level0;
  c->right_team_difficulty = level1;
  c->offsides = offsides;
  c->game_engine_random_seed = s;
  c->game_duration = 100000000;
  c->second_half = 1500;  // 45 minutes on the clock
  GetConfiguration()->Set("match_duration", (minutes / 45.0f - 0.05f) / 0.2f);
  env->reset(*c, true);
}

EMSCRIPTEN_KEEPALIVE void tl_player(int t, int i) {
  SetGame(env);
  match()->GetMatchData()->GetTeamData(t).GetPlayerData(i)->Override(stats[t][i], heights[t][i]);
}

// bits: 0 pass, 1 through, 2 lob, 3 shot, 4 slide, 5 tackle, 6 sprint, 7 switch, 8 keeper out, 9 team press
EMSCRIPTEN_KEEPALIVE void tl_keys(int t, int on, float x, float y, int bits, int style) {
  SetGame(env);
  AIControlledKeyboard *k = pad(t);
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
    pad(0)->Latch();
    pad(1)->Latch();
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
  o[31] = o[32] = o[33] = o[34] = -1; o[35] = b->BallTouchesNet();
  Vector3 q = b->Predict(500), w = b->Predict(1000);
  o[36] = q.coords[0]; o[37] = q.coords[1]; o[38] = w.coords[0]; o[39] = w.coords[1];
  int n = 0;
  for (int t = 0; t < 2; t++) {
    std::vector<Player *> all;
    m->GetTeam(t)->GetAllPlayers(all);
    for (size_t i = 0; i < all.size() && i < 11; i++, n++) {
      Player *a = all[i];
      float *d = out + HEAD + n * BODY, s = t ? -1 : 1;  // the second team sees the pitch the other way round
      if (HumanController *c = a->ExternalController()) if (a->ExternalControllerActive()) {
        o[31 + t] = n;
        Vector3 dir = c->GetHIDevice()->GetOriginalDirection() * s, res; float power; Player *to = nullptr;
        if (dir.GetLength() < 0.5) dir = a->GetDirectionVec();
        AI_GetPass(a, e_FunctionType_ShortPass, dir.GetNormalized(0), 0.2, 1, 1, res, power, to);
        o[33 + t] = indexOf(to);
      }
      if (!a->IsActive()) continue;
      bones(d, (a->*get(BodyTag())).get(), t == 1);
      Vector3 mv = a->GetMovement() * s, di = a->GetBodyDirectionVec() * s;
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
