// Copyright 2019 Google LLC & Bastiaan Konings
// Licensed under the Apache License, Version 2.0 (the "License");
// you may not use this file except in compliance with the License.
// You may obtain a copy of the License at
//
//     http://www.apache.org/licenses/LICENSE-2.0
//
// Unless required by applicable law or agreed to in writing, software
// distributed under the License is distributed on an "AS IS" BASIS,
// WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
// See the License for the specific language governing permissions and
// limitations under the License.

// written by bastiaan konings schuiling 2008 - 2015
// this work is public domain. the code is undocumented, scruffy, untested, and should generally not be used for anything important.
// i do not offer support, so don't ask. to be used for inspiration :)

#include "humanoid.hpp"

#include <cmath>

#include "humanoid_utils.hpp"

#include "../player.hpp"
#include "../../team.hpp"
#include "../../match.hpp"

#include "../../../main.hpp"

#include "../../AIsupport/AIfunctions.hpp"

#include "../../../utils/animationextensions/footballanimationextension.hpp"

#include "../../../systems/graphics/objects/graphics_geometry.hpp"
#include "../../../systems/graphics/graphics_scene.hpp"
#include "../../../systems/graphics/graphics_system.hpp"

constexpr bool animSmoothing = true;
constexpr float cheatFactor = 0.5f;
constexpr bool useContinuousBallCheck = true;
constexpr bool enableMovementSmuggle = true;
constexpr float cheatDiscardDistance = 0.02f; // don't 'display' this distance of cheat (looks better for small distances, but will look funny when too large, players 'missing' the ball and all. also has big influence on gameplay, since this influences player collisions etc)
constexpr float cheatDistanceBonus = 0.02f; // add extra allowed cheat distance (in meters). don't 'display' this distance of cheat (looks better for small distances, but will look funny when too large, players 'missing' the ball and all. also has big influence on gameplay, since this influences player collisions etc)
constexpr float cheatDiscardDistanceMultiplier = 0.4f; // lower == more snappy
constexpr float maxSmuggleDiscardDistance = 0.2f;
constexpr bool enableActionSmuggleDiscard = true;
constexpr bool forceFullActionSmuggleDiscard = false;
constexpr bool discardForwardSmuggle = true;
constexpr bool discardSidewaysSmuggle = false;
constexpr float bodyRotationSmoothingFactor = 1.0f;
constexpr float bodyRotationSmoothingMaxAngle = animSmoothing ? 0.25f * pi : 0.0f;
constexpr int initialReQueueDelayFrames = 22;
constexpr int minRemainingMovementReQueueFrames = 6; // after this # of frames remaining, just let anim finish; we're almost there anyway
constexpr int minRemainingTrapReQueueFrames = 6; // after this # of frames remaining to touchframe, just let anim finish; we're almost there anyway
constexpr int maxBallControlReQueueFrame = 8;
constexpr bool allowReQueue = true;
constexpr bool allowMovementReQueue = true;
constexpr bool allowBallControlReQueue = true;
constexpr bool allowTrapReQueue = true;
constexpr bool allowPreTouchRotationSmuggle = false;

// Touchline: letting go of the keys after a kick was asked for does not change where it was aimed
static Vector3 PersonsDirection(Player *player, const Vector3 &asked) {
  if (!player->ExternalControllerActive()) return asked;
  const Vector3 now = player->ExternalController()->GetDirection();
  return now.GetLength() > 0.2f ? now : asked;
}

// Touchline: a person's shot. How long the key was held sets the pace and the
// height, the arrows choose the part of the goal, and the player's shooting,
// his balance and whoever is on top of him decide how far off it lands. The
// kick itself comes from the ball's own flight, so it goes where it was meant to.
static Vector3 PersonsShot(Match *match, Player *player, const Vector3 &pointing, float asked, int style, bool head,
                           const Vector3 &running, float stretch, float spin[3]) {
  Ball *ball = match->GetBall();
  const Vector3 from = ball->Predict(0);
  const float side = -player->GetTeam()->GetDynamicSide();
  const float power = clamp((std::pow(asked, 1.0f / 0.6f) * 940.0f) / 420.0f, 0.0f, 1.0f);
  const float deep = std::max(1.0f, pitchHalfW - from.coords[0] * side);
  // near goal it is his finishing, from range his long shots, in the air his heading
  const float range = NormalizedClamp(deep, 14.0f, 24.0f) * 0.7f;
  const float skill = head ? player->GetStat(technical_header) : player->GetStat(technical_shot) * (1.0f - range) + player->GetStat(physical_shotpower) * range;
  if (head) style = 0;
  const bool chip = style == 3;

  // where the arrows point on the goal line, held inside the posts
  const float inside = goalHalfWidth - (style == 1 ? 0.38f : 0.5f) - 0.45f * std::max(0.0f, 0.72f - skill) + 0.12f * std::max(0.0f, skill - 0.72f) / 0.28f;
  const float ahead = pointing.coords[0] * side;
  float y;
  if (ahead > 0.15f) y = from.coords[1] + pointing.coords[1] / ahead * deep;
  else if (fabs(pointing.coords[1]) > 0.5f) y = signSide(pointing.coords[1]) * inside;
  else y = 0.0f;
  y = clamp(y, -inside, inside);
  // straight at the keeper is what nobody means: past him, on the side with more goal
  if (Player *keeper = match->GetTeam(1 - player->GetTeamID())->GetGoalie()) {
    const Vector3 k = keeper->GetPosition();
    const float kd = pitchHalfW - k.coords[0] * side;
    if (kd < deep - 1.0f && !chip) {  // a chip goes over him
      const float shade = from.coords[1] + (k.coords[1] - from.coords[1]) * deep / (deep - kd);  // his shadow on the line
      if (fabs(y - shade) < 1.5f) {
        const float way = fabs(y - shade) > 0.4f ? signSide(y - shade) : -signSide(shade);
        y = clamp(shade + way * 1.9f, -inside, inside);
      }
    }
  }

  float speed, z;
  if (head) {
    speed = 13.0f + 6.0f * power;
    z = 0.4f + 1.3f * power;
  } else {
    speed = (21.5f + 11.0f * std::pow(power, 0.75f)) * (0.82f + 0.29f * player->GetStat(physical_shotpower));
    z = 0.25f + 1.95f * std::pow(power, 1.5f) + 0.6f * std::pow(power, 4.0f) * NormalizedClamp(deep, 9.0f, 28.0f);
    if (style == 1) { speed *= 0.9f; z = 0.5f + 1.3f * power; }
    if (style == 2) { speed *= 0.97f; z = 0.18f; }
    if (chip) { speed = std::sqrt(9.81f * deep) * 1.05f; z = 0.2f + 2.6f * std::pow(power, 1.2f); }  // 1.5 to 2 of the 4 bars drop it in
    if (style == 4) speed = std::min(38.0f, speed * 1.17f);
  }

  // how hard it is
  const Vector3 way = (Vector3(pitchHalfW * side, y, 0) - from.Get2D()).GetNormalized(Vector3(side, 0, 0));
  const float pace = running.GetLength();
  const float turn = pace > 1.0f ? fabs(running.GetAngle2D(way)) / pi : 0.1f;
  float pressed = 0.0f;
  std::vector<Player *> foes;
  match->GetTeam(1 - player->GetTeamID())->GetActivePlayers(foes);
  for (Player *foe : foes)
    pressed = std::max(pressed, 1.0f - NormalizedClamp((foe->GetPosition() - player->GetPosition()).GetLength(), 0.6f, 2.0f));
  const float volley = head ? 2.4f : NormalizedClamp(from.coords[2], 0.35f, 1.2f);
  float off = (0.006f + 0.082f * std::pow(1.0f - skill, 1.45f)) *
              (1.0f + 1.6f * turn + 0.5f * NormalizedClamp(pace, 5.0f, 8.0f) + 0.8f * pressed + 0.9f * volley +
               1.2f * stretch + 0.6f * NormalizedClamp(power, 0.8f, 1.0f));
  if (style == 1) off *= 0.8f;
  if (style == 4) off *= 1.35f;
  if (!chip) speed *= (1.0f - 0.22f * stretch) * (1.0f - 0.25f * NormalizedClamp(turn, 0.45f, 1.0f));
  auto chance = []() { return boostrandom(-1, 1) + boostrandom(-1, 1); };  // most of the time close to 0
  const float reach = sqrt(deep * deep + (y - from.coords[1]) * (y - from.coords[1]));
  y += chance() * 1.2f * off * reach;
  z = std::max(0.12f, z + chance() * (style == 2 ? 0.25f : 0.8f) * off * reach);  // a low one goes wide, not up

  // the kick that goes there, whatever the spin
  const Vector3 to = Vector3(pitchHalfW * side, y, 0) - from.Get2D();
  const float far = std::max(0.5f, to.GetLength());
  const Vector3 along = to.GetNormalized(Vector3(side, 0, 0));
  static Vector3 path[300];
  Vector3 best;
  float widest = -1.0f;
  for (int bend = style == 1 ? -1 : 0; bend <= 1; bend += 2) {
    const float curl = style == 1 ? bend * 34.0f : boostrandom(-5, 5), dip = head || chip ? 0.0f : style == 1 ? 6.0f : 14.0f * power;
    float turned = 0.0f, up = clamp((z - from.coords[2]) / far + 4.9f * far / (speed * speed), -0.5f, 0.7f);
    if (chip) up = 0.8f;
    Vector3 kick;
    float s[3];
    for (int i = 0; i < 7; i++) {
      const Vector3 aim = along.GetRotated2D(turned);
      kick = aim * std::cos(up) * speed + Vector3(0, 0, std::sin(up) * speed);
      s[0] = aim.coords[1] * dip; s[1] = aim.coords[0] * dip; s[2] = curl;
      ball->Foresee(kick, s[0], s[1], s[2], path, 300);
      int k = 1;
      while (k < 299 && (path[k].Get2D() - from.Get2D()).GetDotProduct(along) < far) k++;
      const Vector3 miss = path[k] - from;
      const float aside = along.coords[0] * miss.coords[1] - along.coords[1] * miss.coords[0], high = path[k].coords[2] - z;
      if (fabs(aside) < 0.04f && fabs(high) < 0.05f) break;
      turned -= aside / far * 0.95f;
      if (chip) speed *= clamp(1.0f - high / far * 0.5f, 0.7f, 1.4f);  // the loft stays, the weight changes
      else up = clamp(up - high / far * 0.9f, -0.6f, 0.8f);
    }
    // a curled one starts outside the post and comes back in
    const float outside = (from.coords[1] + kick.coords[1] / std::max(1.0f, kick.coords[0] * side) * deep - y) * signSide(y);
    if (style != 1 || widest == -1.0f || outside > widest) { best = kick; widest = outside; for (int j = 0; j < 3; j++) spin[j] = s[j]; }
  }
  return best;
}

// Touchline: where a ball that is won or parried should go: near the wanted
// direction, to a team-mate or into space, not back to an opponent
static Vector3 SafeDirection(Match *match, Player *player, const Vector3 &wanted, float reach) {
  const Vector3 ball = match->GetBall()->Predict(0).Get2D();
  const Vector3 base = wanted.Get2D().GetNormalized(Vector3(-player->GetTeam()->GetDynamicSide(), 0, 0));
  std::vector<Player*> own, foes;
  match->GetTeam(player->GetTeamID())->GetActivePlayers(own);
  match->GetTeam(abs(player->GetTeamID() - 1))->GetActivePlayers(foes);
  Vector3 best = base;
  float bestRating = -1000.0f;
  for (int i = -5; i <= 5; i++) {
    const Vector3 dir = base.GetRotated2D(i * 0.1f * pi);
    const Vector3 spot = ball + dir * reach;
    float foe = 12.0f, mate = 12.0f;
    for (Player *p : foes) foe = std::min(foe, (p->GetPosition() + p->GetMovement() * 0.4f - spot).GetLength());
    for (Player *p : own) {
      if (p != player) mate = std::min(mate, (p->GetPosition() + p->GetMovement() * 0.4f - spot).GetLength());
    }
    mate = std::min(mate, (player->GetPosition() + player->GetMovement() * 0.4f - spot).GetLength() + 1.0f);
    float rating = foe - mate * 0.8f - std::abs(i) * 0.3f;
    // never across the own goal
    const float side = player->GetTeam()->GetDynamicSide();
    if (spot.coords[0] * side > pitchHalfW - 1.0f && std::fabs(spot.coords[1]) < 6.0f) rating -= 50.0f;
    if (rating > bestRating) {
      bestRating = rating;
      best = dir;
    }
  }
  return best;
}

Humanoid::Humanoid(Player *player,
                   blunted::intrusive_ptr<Node> humanoidSourceNode,
                   blunted::intrusive_ptr<Node> fullbodySourceNode,
                   std::map<Vector3, Vector3> &colorCoords,
                   std::shared_ptr<AnimCollection> animCollection,
                   blunted::intrusive_ptr<Node> fullbodyTargetNode,
                   blunted::intrusive_ptr<Resource<Surface> > kit)
    : HumanoidBase(player, player->GetTeam()->GetMatch(), humanoidSourceNode,
                   fullbodySourceNode, colorCoords, animCollection,
                   fullbodyTargetNode, kit) {
  DO_VALIDATION;
  team = CastPlayer()->GetTeam();
}

Humanoid::~Humanoid() { DO_VALIDATION; }

Player *Humanoid::CastPlayer() const { return static_cast<Player*>(player); }

bool _PassFiddlingEnabled() {
  DO_VALIDATION;
  return true;
}

// Touchline: where the keys point now, nothing if none is held
Vector3 Humanoid::Keys() {
  IController *keys = CastPlayer()->ExternalController();
  return keys->GetFloatVelocity() < 0.5f ? Vector3(0) : keys->GetDirection();
}

// Touchline: when the keys point well away from where he is going, a person's man
// does not finish his stride first
bool Humanoid::CutsShort() {
  if (!CastPlayer()->ExternalControllerActive() || TouchPending() || currentAnim.frameNum < currentAnim.touchFrame + 5) return false;
  if (CastPlayer()->ExternalController()->Aiming()) return false;
  const Vector3 wanted = Keys();
  const Vector3 heading = CalculateOutgoingMovement(currentAnim.positions);
  if (heading.GetLength() < 1.0f) return false;
  return wanted.GetLength() < 0.2f ? heading.GetLength() > 4.0f : fabs(wanted.GetAngle2D(heading)) > 0.3f * pi;
}

// Touchline: Google's players follow the animation they are in, and a new
// direction waits for the next one. A person's man answers at once: his whole
// run, the ball at his feet with it, bends the way the keys point. The next
// animation then only has to do what is left of the turn.
void Humanoid::Steer() {
  if (!CastPlayer()->ExternalControllerActive()) { steering = braking = 0.0f; return; }
  const Vector3 wanted = Keys();
  const e_FunctionType type = currentAnim.functionType;
  const Vector3 ballPos = match->GetBall()->Predict(0);
  const bool his = CastPlayer()->HasPossession() && match->GetBallRetainer() == 0 &&
                   match->GetLastTouchTeamID() == team->GetID() && team->GetLastTouchPlayer() == CastPlayer() &&
                   ballPos.coords[2] < 0.6f && (ballPos.Get2D() - spatialState.position).GetLength() < 1.7f;
  const float speed = spatialState.floatVelocity;
  float rate = 0.0f, brake = 0.0f;
  if (match->IsInPlay() && !match->IsInSetPiece() && speed > 0.4f && !(his && CastPlayer()->ExternalController()->Aiming()) &&
      currentAnim.positions.size() > (unsigned int)currentAnim.anim->GetEffectiveFrameCount() &&
      currentAnim.anim->GetVariableCache().incoming_special_state().empty() &&
      currentAnim.anim->GetVariableCache().outgoing_special_state().empty() &&
      ((his && (type == e_FunctionType_Movement || type == e_FunctionType_BallControl || type == e_FunctionType_Trap)) ||
       (!his && type == e_FunctionType_Movement && match->GetDesignatedPossessionPlayer() != CastPlayer() && wanted.GetLength() > 0.2f &&
        currentAnim.originatingCommand.desiredDirection.GetDotProduct(wanted.GetNormalized(0)) > 0.7f))) {
    // where he will be heading when this animation is done
    const Vector3 heading = CalculateOutgoingMovement(currentAnim.positions);
    const Vector3 end = heading.GetLength() > 1.0f ? heading : spatialState.movement;
    const bool stop = wanted.GetLength() < 0.2f;
    const float off = stop ? 0.0f : float(wanted.GetAngle2D(end));
    const float skill = CastPlayer()->GetStat(his ? technical_dribble : physical_agility);
    // a sprinter leans into a bend, a man at a walk turns on the spot
    const float most = (2.4f + 4.6f * (1.0f - NormalizedClamp(speed, 2.5f, 7.5f))) * (0.8f + 0.3f * skill);
    rate = clamp(off * 9.0f, -most, most) *
           std::max(1.0f - NormalizedClamp(fabs(off), 0.82f * pi, 0.95f * pi), 1.0f - NormalizedClamp(speed, 3.0f, 4.6f));  // slow enough: he pivots
    // to stop, or to go back, he digs his studs in: about what they hold on grass
    if (his && end.GetDotProduct(spatialState.movement) > 0.0f && (stop ? speed > 1.5f : fabs(off) > 0.5f * pi && speed > (fabs(off) > 0.85f * pi ? 2.4f : 3.1f)))
      brake = (9.0f + 4.0f * CastPlayer()->GetStat(physical_agility)) * (stop ? 1.0f : NormalizedClamp(fabs(off), 0.45f * pi, 0.7f * pi));
  }
  // off balance: slower, and pushed off his line, but still his to steer
  const float stagger = clamp(((float)CastPlayer()->staggerUntil_ms - (float)match->GetActualTime_ms()) / 650.0f, 0.0f, 1.0f);
  if (stagger > 0.0f && his) {
    if (stagger > 0.55f) rate = rate * 0.4f + CastPlayer()->staggerSide * 1.5f;
    if (speed > 2.6f) brake = std::max(brake, 7.0f * stagger);
  }
  braking += clamp(brake - braking, -3.0f, 1.5f);
  if (braking > 0.1f && speed > 1.0f && currentAnim.positions.size() > (unsigned int)currentAnim.frameNum) {
    const float keep = 1.0f - std::min(0.25f, braking * 0.01f / speed);
    const Vector3 at = currentAnim.positions.at(currentAnim.frameNum);
    for (unsigned int i = currentAnim.frameNum + 1; i < currentAnim.positions.size(); i++)
      currentAnim.positions[i] = at + (currentAnim.positions[i] - at) * keep;
    nextStartPos = spatialState.position + (nextStartPos - spatialState.position) * keep;
    for (Vector3 *v : {&currentAnim.outgoingMovement, &spatialState.movement, &spatialState.physicsMovement,
                       &spatialState.animMovement, &spatialState.actualMovement})
      *v = *v * keep;
    spatialState.floatVelocity *= keep;
    spatialState.enumVelocity = FloatToEnumVelocity(spatialState.floatVelocity);
    if (his) match->GetBall()->Swing(spatialState.position, 0.0f, keep);
  }
  steering += clamp(rate - steering, -0.7f, 0.7f);
  if (fabs(steering) < 0.02f) return;
  const float turn = steering * 0.01f;
  const Vector3 here = spatialState.position;
  startPos = here + (startPos - here).GetRotated2D(turn);
  nextStartPos = here + (nextStartPos - here).GetRotated2D(turn);
  previousPosition2D = here + (previousPosition2D - here).GetRotated2D(turn);
  const Vector3 touch = currentAnim.touchPos;
  currentAnim.touchPos = here + (touch.Get2D() - here).GetRotated2D(turn) + Vector3(0, 0, touch.coords[2]);
  startAngle = ModulateIntoRange(-pi, pi, startAngle + turn);
  nextStartAngle = ModulateIntoRange(-pi, pi, nextStartAngle + turn);
  for (Vector3 &position : currentAnim.positions) position.Rotate2D(turn);
  for (Vector3 *v : {&currentAnim.actionSmuggle, &currentAnim.actionSmuggleOffset, &currentAnim.actionSmuggleSustain,
                     &currentAnim.actionSmuggleSustainOffset, &currentAnim.movementSmuggle, &currentAnim.movementSmuggleOffset,
                     &currentAnim.incomingMovement, &currentAnim.outgoingMovement, &spatialState.actualMovement,
                     &spatialState.physicsMovement, &spatialState.animMovement, &spatialState.movement,
                     &spatialState.actionSmuggleMovement, &spatialState.movementSmuggleMovement, &spatialState.directionVec,
                     &spatialState.bodyDirectionVec})
    v->Rotate2D(turn);
  spatialState.angle = ModulateIntoRange(-pi, pi, spatialState.angle + turn);
  if (his) match->GetBall()->Swing(here, turn);
}

// Touchline: Google's players brake as their pass animation does, from a sprint
// to a walk. A pass on the run is part of the run: he keeps most of his speed
// through the kick, and is back in his stride soon after the ball has gone.
void Humanoid::Carry() {
  const e_FunctionType type = currentAnim.functionType;
  if (type != e_FunctionType_ShortPass && type != e_FunctionType_LongPass && type != e_FunctionType_HighPass) return;
  const unsigned int frame = currentAnim.frameNum;
  if (frame == 0) runUp = spatialState.movement;
  if (!match->IsInPlay() || match->IsInSetPiece() || currentAnim.touchFrame < 0 || currentAnim.frameNum <= currentAnim.touchFrame ||
      frame + 1 >= currentAnim.positions.size() || team->GetLastTouchPlayer() != CastPlayer() || runUp.GetLength() < 2.5f ||
      !currentAnim.anim->GetVariableCache().outgoing_special_state().empty()) return;
  if (currentAnim.frameNum == currentAnim.touchFrame + 1) CastPlayer()->strideUntil_ms = match->GetActualTime_ms() + 900;
  // less of it when the ball goes back the way he came
  const float along = runUp.GetNormalized(0).GetDotProduct(match->GetBall()->GetMovement().Get2D().GetNormalized(0));
  const Vector3 want = runUp * (0.92f - 0.45f * NormalizedClamp(-along, 0.0f, 0.9f));
  const Vector3 more = (want - spatialState.movement).GetNormalizedMax(0.45f);
  for (unsigned int i = frame + 1; i < currentAnim.positions.size(); i++) currentAnim.positions[i] += more * (0.01f * (i - frame));
  nextStartPos += more * (0.01f * (currentAnim.positions.size() - frame));
  for (Vector3 *v : {&currentAnim.outgoingMovement, &spatialState.movement, &spatialState.physicsMovement,
                     &spatialState.animMovement, &spatialState.actualMovement})
    *v += more;
  spatialState.floatVelocity = spatialState.movement.GetLength();
  spatialState.enumVelocity = FloatToEnumVelocity(spatialState.floatVelocity);
  if (spatialState.enumVelocity != e_Velocity_Idle) {
    spatialState.directionVec = spatialState.movement.GetNormalized();
    spatialState.angle = ModulateIntoRange(-pi, pi, FixAngle(spatialState.directionVec.GetAngle2D()));
  }
  if (currentAnim.frameNum > currentAnim.touchFrame + 12 && spatialState.floatVelocity > 3.0f && interruptAnim == e_InterruptAnim_None)
    interruptAnim = e_InterruptAnim_Switch;
}

void Humanoid::Process() {
  DO_VALIDATION;
  auto currentMentalImage = match->GetMentalImage(mentalImageTime);
  // this might be the solution to long-term imbalance
  decayingPositionOffset *= 0.95f;
  if (decayingPositionOffset.GetLength() < 0.005) decayingPositionOffset.Set(0);
  decayingDifficultyFactor = clamp(decayingDifficultyFactor - 0.002f, 0.0f, 1.0f);

  assert(match);

  bool instaDoorheb = false;
  if (match->GetLastTouchTeamID() == team->GetID()) instaDoorheb = true;
  mentalImageTime = instaDoorheb ? 0 : CastPlayer()->GetController()->GetReactionTime_ms();

  CalculateSpatialState();
  spatialState.positionOffsetMovement = Vector3(0);
  Steer();  // Touchline
  Carry();

  currentAnim.frameNum++;
  // Touchline: once the ball is turned, a person's man comes out of a sharp turn quicker
  if (CastPlayer()->ExternalControllerActive() && match->IsInPlay() && !match->IsInSetPiece() && interruptAnim == e_InterruptAnim_None &&
      currentAnim.functionType == e_FunctionType_BallControl && currentAnim.frameNum > currentAnim.touchFrame + 1 &&
      currentAnim.frameNum + 3 < currentAnim.anim->GetFrameCount() && (unsigned int)currentAnim.frameNum + 1 < currentAnim.positions.size() &&
      spatialState.floatVelocity < 3.2f && fabs(currentAnim.anim->GetOutgoingAngle()) > 0.4f * pi) {
    previousPosition2D += currentAnim.positions[currentAnim.frameNum + 1] - currentAnim.positions[currentAnim.frameNum];
    currentAnim.frameNum++;
  }
  previousAnim_frameNum++;

  assert(team);
  int teamID = team->GetID();

  /*

    bump if (currentAnim.positionOffset.GetLength() > 0.1f && interruptAnim ==
    e_InterruptAnim_None) { DO_VALIDATION; interruptAnim = e_InterruptAnim_Bump;
    }
  */

  if (currentAnim.frameNum == currentAnim.anim->GetFrameCount() - 1 &&
      interruptAnim == e_InterruptAnim_None) {
    DO_VALIDATION;
    interruptAnim = e_InterruptAnim_Switch;
  }

  bool mayReQueue = allowReQueue;
  bool kickOnly = false;  // Touchline


  // already some anim interrupt waiting?

  if (mayReQueue) {
    DO_VALIDATION;
    if (interruptAnim != e_InterruptAnim_None) {
      DO_VALIDATION;
      mayReQueue = false;
    }
  }

  // may requeue on this frame?

  /* can't do this: requeued movement anims should be requeueable into touch
    anims if (mayReQueue) { DO_VALIDATION; // never requeue a requeued anim if
    (currentAnim.originatingInterrupt != e_Interrupt_None &&
          currentAnim.originatingInterrupt != e_Interrupt_Switch) {
    DO_VALIDATION; mayRequeue = false;
    }*/

  if (mayReQueue) {
    DO_VALIDATION;
    bool frameNumPredicate = false;
    float actionDistance = ((spatialState.position + spatialState.movement * 0.1f) - match->GetBall()->Predict(100).Get2D()).GetLength();

    int team_id = team->GetID() == match->SecondTeam() ? 1 : 0;
    if (match->GetDesignatedPossessionPlayer() == player &&
        actionDistance < 3.0f) {
      DO_VALIDATION;
      frameNumPredicate = ((match->GetActualTime_ms() + team_id * 10) % 20) ==
                          0;  // .. 1 .. 2 .. 1 .. 2 ..

    } else if (match->GetDesignatedPossessionPlayer() == player) {
      DO_VALIDATION;
      frameNumPredicate = ((match->GetActualTime_ms() + team_id * 10) % 30) ==
                          0;  // .. 1 .. 2 .. x .. 1 .. 2 .. x ..

    } else if (team->GetDesignatedTeamPossessionPlayer() == player) {
      DO_VALIDATION;
      frameNumPredicate = ((match->GetActualTime_ms() + team_id * 20) % 40) ==
                          0;  // .. 1 .. x .. 2 .. x .. 1 .. x .. 2 ..

    } else if (actionDistance < 5.0f) {
      DO_VALIDATION;
      frameNumPredicate = ((match->GetActualTime_ms() + team_id * 20) % 50) ==
                          0;  // .. 1 .. x .. 2 .. x .. x ..

    } else if (actionDistance < 10.0f) {
      DO_VALIDATION;
      frameNumPredicate = ((match->GetActualTime_ms() + team_id * 40) % 80) ==
                          0;  // .. 1 .. x .. x .. x .. 2 .. x .. x .. x ..
    }

    if (!frameNumPredicate) mayReQueue = false;
  }

  // right anim to requeue?

  if (mayReQueue) {
    DO_VALIDATION;

    // Touchline: a pass or shot that is asked for breaks into the rest of a touch
    kickOnly = (currentAnim.functionType == e_FunctionType_BallControl || currentAnim.functionType == e_FunctionType_Trap) &&
               !TouchPending() && !CutsShort() && CastPlayer()->ExternalControllerActive() && CastPlayer()->HasPossession() &&
               currentAnim.frameNum > currentAnim.touchFrame + 3 && match->IsInPlay() && !match->IsInSetPiece() &&
               CastPlayer()->ExternalController()->Aiming();
    float ballDistance = (currentMentalImage->GetBallPrediction(500).Get2D() - spatialState.position).GetLength();
    if (((currentAnim.functionType == e_FunctionType_Movement &&
          !CastPlayer()->HasPossession() && ballDistance < 16.0f) ||
         (currentAnim.functionType == e_FunctionType_Movement &&
          CastPlayer()->HasPossession()) ||  // passes / shot
         (currentAnim.functionType == e_FunctionType_Trap && TouchPending()) ||
         (currentAnim.functionType == e_FunctionType_BallControl &&
          (TouchPending() || CutsShort())) ||
         kickOnly) &&
        /* now done later on, else we can't requeue to pass/shot during
        trap/ballcontrol (currentAnim.functionType == e_FunctionType_Trap &&
        TouchPending() && allowTrapReQueue && currentAnim.frameNum <=
        maxTrapReQueueFrame) || (currentAnim.functionType ==
        e_FunctionType_BallControl && TouchPending() && allowBallControlReQueue
        && currentAnim.frameNum <= maxBallControlReQueueFrame) ) &&
        */
        currentAnim.anim->GetVariableCache().incoming_special_state().empty() &&
        currentAnim.anim->GetVariableCache().outgoing_special_state().empty()) {
      DO_VALIDATION;
      mayReQueue = true;
    } else {
      mayReQueue = false;
    }
  }

  // okay, see if we need to requeue

  if (mayReQueue) {
    DO_VALIDATION;
    interruptAnim = e_InterruptAnim_ReQueue;
  }

  if (interruptAnim != e_InterruptAnim_None) {
    DO_VALIDATION;
    PlayerCommandQueue commandQueue;

    if (interruptAnim == e_InterruptAnim_Trip && tripType != 0) {
      DO_VALIDATION;
      AddTripCommandToQueue(commandQueue, tripDirection, tripType);
      tripType = 0;
      commandQueue.push_back(GetBasicMovementCommand(tripDirection, spatialState.floatVelocity)); // backup, if there's no applicable trip anim
    } else {
      CastPlayer()->RequestCommand(commandQueue);
    }

    // iterate through the command queue and pick the first that is applicable

    bool found = false;
    bool preferPassAndShot = false; // pass/shot and such; in that case we want trap/ballcontrol anims to be less prefered
    for (unsigned int i = 0; i < commandQueue.size(); i++) {
      DO_VALIDATION;

      const PlayerCommand &command = commandQueue[i];

      if (command.desiredFunctionType == e_FunctionType_ShortPass ||
          command.desiredFunctionType == e_FunctionType_LongPass ||
          command.desiredFunctionType == e_FunctionType_HighPass ||
          command.desiredFunctionType == e_FunctionType_Shot) {
        DO_VALIDATION;
        preferPassAndShot = true;
      } else if (kickOnly) {
        continue;
      } else if (preferPassAndShot && command.desiredFunctionType == e_FunctionType_Trap && CastPlayer()->ExternalControllerActive() &&
                 match->IsInPlay() && !match->IsInSetPiece() && commandQueue[0].desiredFunctionType == e_FunctionType_Shot &&
                 match->GetBall()->Predict(200).coords[2] > 1.0f) {
        continue;  // Touchline: asked to shoot under a high ball he goes for it with his head, and does not chest it down first
      }
      found = SelectAnim(command, interruptAnim, preferPassAndShot);
      // Touchline: there are few ways to pass or shoot at a run. A person's man then swings his leg as for a longer ball
      if (!found && CastPlayer()->ExternalControllerActive() && match->IsInPlay() && !match->IsInSetPiece() &&
          CastPlayer()->HasPossession() && spatialState.floatVelocity > 4.0f &&
          (command.desiredFunctionType == e_FunctionType_ShortPass || command.desiredFunctionType == e_FunctionType_LongPass ||
           command.desiredFunctionType == e_FunctionType_Shot)) {
        borrowKick = true;
        found = SelectAnim(command, interruptAnim, preferPassAndShot);
        borrowKick = false;
      }
      if (found) break;
    }

    if (interruptAnim == e_InterruptAnim_Switch && !found) {
      DO_VALIDATION;
      Log(e_Warning, "Humanoid", "Process", "RED ALERT! NO APPLICABLE ANIM FOUND! NOOOO!");
      Log(e_Warning, "Humanoid", "Process", "currentanimtype: " + currentAnim.anim->GetVariable("type"));
      for (unsigned int i = 0; i < commandQueue.size(); i++) {
        DO_VALIDATION;
        Log(e_Warning, "Humanoid", "Process", "desiredanimtype:" + int_to_str(commandQueue[i].desiredFunctionType));
        Log(e_Warning, "Humanoid", "Process", "desired velo: " + real_to_str(commandQueue[i].desiredVelocityFloat));
        Log(e_Warning, "Humanoid", "Process", "desired direction: " + real_to_str(commandQueue[i].desiredDirection.coords[0]) + ", " + real_to_str(commandQueue[i].desiredDirection.coords[1]) + ", " + real_to_str(commandQueue[i].desiredDirection.coords[2]));
      }
      Log(e_Warning, "Humanoid", "Process", "current velo: " + real_to_str(spatialState.floatVelocity));
      Log(e_Warning, "Humanoid", "Process", "current body angle: abs: " + real_to_str(spatialState.bodyDirectionVec.GetAngle2D(Vector3(0, -1, 0))) + ", rel: " + real_to_str(spatialState.relBodyAngle));
      Log(e_Warning, "Humanoid", "Process", "special state: " + currentAnim.anim->GetVariableCache().outgoing_special_state());
      print_stacktrace();
      exit(1);
    }

    if (found) {
      DO_VALIDATION;
      startPos = spatialState.position;
      startAngle = spatialState.angle;

      CalculatePredictedSituation(nextStartPos, nextStartAngle);

      animApplyBuffer.anim = currentAnim.anim;
      animApplyBuffer.smooth = animSmoothing;
      animApplyBuffer.smoothFactor = (interruptAnim == e_InterruptAnim_Switch && previousAnim_functionType == e_FunctionType_Movement && currentAnim.functionType == e_FunctionType_Movement) ? 0.0f : 1.0f; // more smoothing for mid-anim requeues
      if (currentAnim.functionType == e_FunctionType_Shot) animApplyBuffer.smoothFactor = 0.8f;
      if (currentAnim.functionType == e_FunctionType_ShortPass ||
          currentAnim.functionType == e_FunctionType_HighPass) animApplyBuffer.smoothFactor = 0.8f;
      if (currentAnim.functionType == e_FunctionType_Deflect ||
          currentAnim.functionType == e_FunctionType_Sliding) animApplyBuffer.smoothFactor = 0.8f;
      if (currentAnim.functionType == e_FunctionType_BallControl ||
          currentAnim.functionType == e_FunctionType_Trap) animApplyBuffer.smoothFactor = 0.8f;
      //printf("smoothfac: %f, interrupt: %i\n", animApplyBuffer.smoothFactor, interruptAnim);
      //animApplyBuffer.offsets.clear();

      // decaying difficulty
      float animDiff = currentAnim.anim->GetVariableCache().animdifficultyfactor();
      if (animDiff > decayingDifficultyFactor) decayingDifficultyFactor = animDiff;

      // if we just requeued, for example, from movement to ballcontrol, there's no reason we can not immediately requeue to another ballcontrol again (next time). only apply the initial requeue delay on subsequent anims of the same type
      // (so we can have a fast ballcontrol -> ballcontrol requeue, but after that, use the initial delay)
      if (interruptAnim == e_InterruptAnim_ReQueue &&
          previousAnim_functionType == currentAnim.functionType) {
        DO_VALIDATION;
        reQueueDelayFrames = CastPlayer()->ExternalControllerActive() ? 8 : initialReQueueDelayFrames; // don't try requeueing (some types of anims, see selectanim()) too often
      }
    }
  }
  reQueueDelayFrames = std::max(reQueueDelayFrames - 1, 0);

  interruptAnim = e_InterruptAnim_None;

  if (startPos.coords[2] != 0.f) {
    DO_VALIDATION;
    Log(e_FatalError, "Humanoid", "Process", "BWAAAAAH FLYING PLAYERS!! height: " + real_to_str(startPos.coords[2]));
  }

  float ballDistanceNow = (match->GetBall()->Predict(0).Get2D() - spatialState.position).GetLength();
  float ballDistanceFuture = (match->GetBall()->Predict(200).Get2D() - (spatialState.position + spatialState.movement * 0.2f)).GetLength();
  float lastTouchBias = CastPlayer()->GetLastTouchBias(1500);
  float oppLastTouchBias = match->GetTeam(abs(team->GetID() - 1))->GetLastTouchBias(240);

  if (CastPlayer() == match->GetDesignatedPossessionPlayer() &&
      ((lastTouchBias <= 0.01f && oppLastTouchBias <= 0.01f &&
        currentAnim.functionType == e_FunctionType_Movement &&
        ballDistanceNow < 0.6f && ballDistanceFuture > 0.65f &&
        ballDistanceFuture > ballDistanceNow)  // 0.5 / 0.6

       ||

       (lastTouchBias <= 0.7f && CastPlayer()->HasPossession() &&
        currentAnim.functionType == e_FunctionType_Trip &&
        ballDistanceNow < 0.4f)

       ) &&
      match->GetBall()->Predict(0).coords[2] < 1.6f) {
    DO_VALIDATION;

    CastPlayer()->TriggerControlledBallCollision();
    //SetGreenDebugPilon(spatialState.position);
  }

  // ------------------------ EXPERIMENTAL ------------------------------------------------
  bool controlledBallCollision = CastPlayer()->IsControlledBallCollisionTriggered();
  if (controlledBallCollision) CastPlayer()->ResetControlledBallCollisionTrigger();
  // Touchline: running into the man on the ball, or falling over him, does not win it
  if (controlledBallCollision && match->GetLastTouchTeamID() != team->GetID() &&
      match->GetTeam(1 - team->GetID())->GetLastTouchBias(1000) > 0.0f &&
      (currentAnim.functionType == e_FunctionType_Trip || match->Beaten(CastPlayer()))) controlledBallCollision = false;
  if (controlledBallCollision && currentAnim.touchFrame == -1) {
    DO_VALIDATION;
    Vector3 currentBallVec = match->GetBall()->GetMovement();
    radian nextBodyAngle = startAngle + currentAnim.anim->GetOutgoingAngle() + currentAnim.anim->GetOutgoingBodyAngle() + currentAnim.rotationSmuggle.end;

    radian xRot = 0;
    radian yRot = 0;
    Vector3 touchVec = GetTrapVector(match, CastPlayer(), nextStartPos, nextStartAngle, nextBodyAngle, CalculateOutgoingMovement(currentAnim.positions), currentAnim, currentAnim.frameNum, spatialState, decayingPositionOffset, xRot, yRot);
    if (currentAnim.originatingCommand.modifier &
        e_PlayerCommandModifier_KnockOn) {
      DO_VALIDATION;
      touchVec *= 1.35f;//1.2f;
    }

    float bumpyRideBias = 0.0f;
    touchVec = touchVec * (1.0f - bumpyRideBias) + currentBallVec * bumpyRideBias;

    match->GetBall()->Touch(touchVec);
    match->GetBall()->SetRotation(xRot, yRot, 0, 0.2f * (1.0f - bumpyRideBias)); // 0.9
    team->SetLastTouchPlayer(CastPlayer(), GetTouchTypeForBodyPart(currentAnim.anim->GetVariable("touch_bodypart")));//, e_TouchType_Accidental);
  }
  // ---------------------- / EXPERIMENTAL ------------------------------------------------

  if (currentAnim.touchFrame == currentAnim.frameNum) {
    DO_VALIDATION;

    Vector3 desiredBallPosition;
    std::static_pointer_cast<FootballAnimationExtension>(currentAnim.anim->GetExtension("football"))->GetTouchPos(currentAnim.touchFrame, desiredBallPosition);
    float desiredBallHeight = desiredBallPosition.coords[2];

    float touchableDistance = 0.4f;

    float fullBallDistance = (match->GetBall()->Predict(0) - (currentAnim.touchPos + currentAnim.positionOffset)).GetLength();

    if (!currentAnim.anim->GetVariableCache().incoming_retain_state().empty()) {
      DO_VALIDATION;
      fullBallDistance = 0.0f;
      touchableDistance = 1.0f;
    }

    float bumpyRideBias = fullBallDistance / touchableDistance;
    bumpyRideBias = clamp(bumpyRideBias - 0.001f, 0.0f, 1.0f);
    bumpyRideBias = curve(bumpyRideBias, 1.0f);
    bumpyRideBias = curve(bumpyRideBias, 0.5f);
    Vector3 currentBallVec = match->GetBall()->GetMovement();

    if (fullBallDistance < touchableDistance &&
        fabs(desiredBallHeight - match->GetBall()->Predict(0).coords[2]) <
            1.0f &&
        (currentAnim.functionType == e_FunctionType_Deflect ||
         currentAnim.functionType == e_FunctionType_Sliding ||
         !match->Beaten(CastPlayer()))) {  // Touchline
      DO_VALIDATION;
      match->Won(CastPlayer());  // Touchline

      radian nextBodyAngle = startAngle + currentAnim.anim->GetOutgoingAngle() + currentAnim.anim->GetOutgoingBodyAngle() + currentAnim.rotationSmuggle.end;

      if (currentAnim.functionType == e_FunctionType_Trap ||
          (currentAnim.functionType == e_FunctionType_BallControl &&
           CastPlayer()->HasPossession() == false)) {
        DO_VALIDATION;
        //printf("trap!\n");
        radian xRot = 0;
        radian yRot = 0;
        Vector3 touchVec = GetTrapVector(match, CastPlayer(), nextStartPos, nextStartAngle, nextBodyAngle, CalculateOutgoingMovement(currentAnim.positions), currentAnim, currentAnim.frameNum, spatialState, decayingPositionOffset, xRot, yRot);
        if (currentAnim.originatingCommand.modifier &
            e_PlayerCommandModifier_KnockOn) {
          DO_VALIDATION;
          touchVec *= 1.35f;
        }

        touchVec = touchVec * (1.0f - bumpyRideBias) + currentBallVec * bumpyRideBias;

        match->GetBall()->Touch(touchVec);
        match->GetBall()->SetRotation(xRot, yRot, 0, 0.5f * (1.0f - bumpyRideBias));

        team->SetLastTouchPlayer(CastPlayer(), GetTouchTypeForBodyPart(currentAnim.anim->GetVariable("touch_bodypart")));
      }

      else if (currentAnim.functionType == e_FunctionType_BallControl) {
        DO_VALIDATION;
        radian xRot = 0;
        radian yRot = 0;
        Vector3 touchVec = GetBallControlVector(match->GetBall(), CastPlayer(), nextStartPos, nextStartAngle, nextBodyAngle, CalculateOutgoingMovement(currentAnim.positions), currentAnim, currentAnim.frameNum, spatialState, decayingPositionOffset, xRot, yRot);
        if (currentAnim.originatingCommand.modifier &
            e_PlayerCommandModifier_KnockOn) {
          DO_VALIDATION;
          touchVec *= 1.35f;
        }

        touchVec = touchVec * (1.0f - bumpyRideBias) + currentBallVec * bumpyRideBias;

        match->GetBall()->Touch(touchVec);
        match->GetBall()->SetRotation(xRot, yRot, 0, 0.6f * (1.0f - bumpyRideBias)); // 1.0

        team->SetLastTouchPlayer(CastPlayer(), GetTouchTypeForBodyPart(currentAnim.anim->GetVariable("touch_bodypart")));
      }

      else if (currentAnim.functionType == e_FunctionType_ShortPass ||
               currentAnim.functionType == e_FunctionType_LongPass ||
               currentAnim.functionType == e_FunctionType_HighPass) {
        DO_VALIDATION;

        Vector3 ballDirection = currentAnim.originatingCommand.touchInfo.desiredDirection;
        float ballPower = currentAnim.originatingCommand.touchInfo.desiredPower;
        Player *targetPlayer = currentAnim.originatingCommand.touchInfo.targetPlayer;
        Vector3 inputDirection = currentAnim.originatingCommand.touchInfo.inputDirection;
        inputDirection = PersonsDirection(CastPlayer(), inputDirection);


        // refine/change target, if new target is close enough to old target

        //targetPlayer = 0;//currentAnim.originatingCommand.touchInfo.targetPlayer;
        Vector3 tmpBallDirection = ballDirection;
        float tmpBallPower = ballPower;
        Player *tmpTargetPlayer = 0;
        // Touchline: the ball goes to the man the key was pressed for, unless the person has since pointed elsewhere
        bool kept = CastPlayer()->ExternalControllerActive() && targetPlayer && targetPlayer != CastPlayer() &&
                    fabs(inputDirection.GetAngle2D(currentAnim.originatingCommand.touchInfo.inputDirection)) < 0.2f * pi;
        AI_GetPass(CastPlayer(), currentAnim.originatingCommand.desiredFunctionType, inputDirection, currentAnim.originatingCommand.touchInfo.inputPower, currentAnim.originatingCommand.touchInfo.autoDirectionBias, currentAnim.originatingCommand.touchInfo.autoPowerBias, tmpBallDirection, tmpBallPower, tmpTargetPlayer, currentAnim.originatingCommand.touchInfo.forcedTargetPlayer, kept ? targetPlayer : 0);
        float maxDeviationAngle = 0.15f * pi;
        radian angleDiff = tmpBallDirection.Get2D().GetAngle2D(ballDirection.Get2D());
        if (fabs(angleDiff) <= maxDeviationAngle) {
          DO_VALIDATION;
          ballDirection = tmpBallDirection;
          ballPower = tmpBallPower;
          targetPlayer = tmpTargetPlayer;
        } else if (fabs(angleDiff) < 2.0f * maxDeviationAngle) {
          DO_VALIDATION;
          // get as close as possible
          float clampedAngleDiff = clamp(angleDiff, -maxDeviationAngle, maxDeviationAngle);
          ballDirection = ballDirection.GetRotated2D(clampedAngleDiff);

          if (tmpTargetPlayer != targetPlayer) {
            DO_VALIDATION;
            // if we can't make it to our refined target at all, just stick with original ballpower (think about refined target at ~180 deg, would be weird to pass forward with the power of that (unreachable) target)
            float refinedBias = NormalizedClamp(fabs(clampedAngleDiff), 0.0f, fabs(angleDiff));
            ballPower = ballPower * (1.0f - refinedBias) + tmpBallPower * refinedBias;
            targetPlayer = tmpTargetPlayer; // new, and removed line below
          } else {
            ballPower = tmpBallPower;
          }

        }  // else: just stick to original

        // Touchline: a person's high ball from the wing is a cross
        Vector3 crossVec;
        Player *crossed = 0;
        float crossCurl = 0.0f;
        if (currentAnim.functionType == e_FunctionType_HighPass && CastPlayer()->ExternalControllerActive() &&
            match->IsInPlay() && !match->IsInSetPiece())
          crossed = match->Cross(CastPlayer(), inputDirection, clamp(std::pow(currentAnim.originatingCommand.touchInfo.inputPower, 1.0f / 0.55f) * 940.0f / 420.0f, 0.0f, 1.0f),
                                 CastPlayer()->ExternalController()->GetHIDevice()->shotStyle == 2, crossVec, crossCurl);
        if (crossed) targetPlayer = crossed;

        const bool persons = CastPlayer()->ExternalControllerActive();  // before the keys go to the next man
        if (targetPlayer) {
          team->SelectPlayer(targetPlayer);
          team->KeepSelected(2000);  // Touchline
          // Touchline: a person's man who passes on the move keeps going for the return
          const e_PlayerRole role = CastPlayer()->GetFormationEntry().role;
          if (persons && match->IsInPlay() && !match->IsInSetPiece() && targetPlayer != CastPlayer() &&
              role != e_PlayerRole_GK && role != e_PlayerRole_CB && currentAnim.functionType != e_FunctionType_HighPass &&
              CastPlayer()->GetMovement().GetLength() > 2.0f &&
              CastPlayer()->GetPosition().coords[0] * -team->GetDynamicSide() > ((role == e_PlayerRole_LB || role == e_PlayerRole_RB) ? 5.0f : -20.0f))
            CastPlayer()->goUntil_ms = match->GetActualTime_ms() + 2400;

        }
        float zcurve = 0.0f;
        Vector3 touchVec = ballDirection * 36 * (ballPower + 0.3f);

        if (_PassFiddlingEnabled()) {
          DO_VALIDATION;
          //SetGreenDebugPilon(match->GetBall()->Predict(0).Get2D() + touchVec.Get2D() * 0.4f);

          touchVec = GetBestPossibleTouch(touchVec, currentAnim.functionType);

          // add a little curve for aesthetics & realism
          radian bodyTouchAngle = spatialState.bodyDirectionVec.GetAngle2D(touchVec) / pi;
          if (fabs(bodyTouchAngle) > 0.5f) bodyTouchAngle = (1.0f - fabs(bodyTouchAngle)) * signSide(bodyTouchAngle);
          bodyTouchAngle *= 2.0f;
          //printf("bodyTouchAngle: %f\n", bodyTouchAngle);
          radian amount = bodyTouchAngle * 0.25f;
          if (currentAnim.functionType == e_FunctionType_HighPass) amount *= 0.2f;
          touchVec.Rotate2D(amount * (0.4f + 0.6f * NormalizedClamp(touchVec.GetLength(), 0.0f, 70.0f)));
          zcurve = amount * -340;//-600;

          //SetRedDebugPilon(match->GetBall()->Predict(0).Get2D() + touchVec.Get2D() * 0.4f);
        }

        // Touchline: a keeper's long kick hangs in the air instead of being shot
        if (currentAnim.functionType == e_FunctionType_HighPass &&
            CastPlayer()->GetFormationEntry().role == e_PlayerRole_GK) {
          const float speed = std::min(touchVec.GetLength() * 0.66f, 23.5f);
          const float lift = 0.68f;  // of the speed, about 43 degrees
          touchVec = touchVec.Get2D().GetNormalized(0) * speed * std::sqrt(1.0f - lift * lift) +
                     Vector3(0, 0, speed * lift);
        } else if (currentAnim.functionType == e_FunctionType_HighPass && crossed) {
          // Touchline: as skilled as he is
          // and as much time as he has
          const float hurried = 1.0f + 0.25f * NormalizedClamp(spatialState.floatVelocity, 5.5f, 7.5f) +
                                0.45f * (1.0f - NormalizedClamp(CastPlayer()->GetClosestOpponentDistance(), 0.8f, 2.2f));
          const float miss = (0.012f + 0.13f * std::pow(1.0f - CastPlayer()->GetStat(technical_highpass), 1.3f)) * hurried;
          touchVec = crossVec.GetRotated2D(boostrandom(-miss, miss) * pi) * boostrandom(1.0f - miss, 1.0f + miss);
          zcurve = crossCurl;
        } else if (currentAnim.functionType == e_FunctionType_HighPass) {
          // Touchline: lobs and crosses come down in the same place, but slower and higher
          const float speed = touchVec.GetLength() * 0.86f;
          const float lift = std::max(0.57f, float(touchVec.GetNormalized(0).coords[2]));
          touchVec = touchVec.Get2D().GetNormalized(0) * speed * std::sqrt(1.0f - lift * lift) +
                     Vector3(0, 0, speed * lift);
        } else if (CastPlayer()->GetFormationEntry().role == e_PlayerRole_GK) {
          touchVec = touchVec * 0.68f;  // and what he rolls out can be controlled
        }

        touchVec = touchVec * (1.0f - bumpyRideBias) + currentBallVec * bumpyRideBias;

        match->GetBall()->Touch(touchVec);
        float forwardness = 3.5f;
        if (currentAnim.functionType == e_FunctionType_HighPass) forwardness = -1.3f;
        radian xRot = touchVec.GetNormalized(0).coords[1] * (clamp(touchVec.GetLength(), 0.0, 15.0) * forwardness);
        radian yRot = touchVec.GetNormalized(0).coords[0] * (clamp(touchVec.GetLength(), 0.0, 15.0) * forwardness);
        match->GetBall()->SetRotation(xRot, yRot, zcurve, 0.9f * (1.0f - bumpyRideBias));
        match->ApplyStrike(team->GetID());  // Touchline

        team->SetLastTouchPlayer(CastPlayer(), GetTouchTypeForBodyPart(currentAnim.anim->GetVariable("touch_bodypart")));
      }

      else if (currentAnim.functionType == e_FunctionType_Shot) {
        DO_VALIDATION;

        // alter direction, if needed
        Vector3 ballDirection = currentAnim.originatingCommand.touchInfo.desiredDirection;
        Vector3 inputDirection = currentAnim.originatingCommand.touchInfo.inputDirection;
        inputDirection = PersonsDirection(CastPlayer(), inputDirection);
        Vector3 ballDirectionAltered = AI_GetShotDirection(CastPlayer(), inputDirection, currentAnim.originatingCommand.touchInfo.autoDirectionBias);

        float maxDeviationAngle = 0.1f * pi;
        radian angleDiff = ballDirectionAltered.Get2D().GetAngle2D(ballDirection.Get2D());
        if (fabs(angleDiff) > maxDeviationAngle) {
          DO_VALIDATION;
          // get as close as possible
          float clampedAngleDiff = clamp(angleDiff, -maxDeviationAngle, maxDeviationAngle);
          ballDirection = ballDirection.GetRotated2D(clampedAngleDiff);
        } else {
          ballDirection = ballDirectionAltered;
        }

        radian xRot = 0;
        radian yRot = 0;
        radian zRot = 0;
        Vector3 touchVec = GetShotVector(match, CastPlayer(), nextStartPos, nextStartAngle, nextBodyAngle, CalculateOutgoingMovement(currentAnim.positions), currentAnim, currentAnim.frameNum, spatialState, decayingPositionOffset, xRot, yRot, zRot, currentAnim.originatingCommand.touchInfo.autoDirectionBias);

        touchVec = touchVec * (1.0f - bumpyRideBias) + currentBallVec * bumpyRideBias;

        if (CastPlayer()->ExternalControllerActive() && match->IsInPlay() && !match->IsInSetPiece()) {  // Touchline
          float spin[3] = {0, 0, 0};
          touchVec = PersonsShot(match, CastPlayer(), inputDirection.GetNormalized(Vector3(-team->GetDynamicSide(), 0, 0)),
                                 currentAnim.originatingCommand.touchInfo.desiredPower,
                                 CastPlayer()->ExternalController()->GetHIDevice()->shotStyle,
                                 currentAnim.anim->GetVariable("touch_bodypart").compare("head") == 0 ||
                                     currentAnim.anim->GetName().find("header") != std::string::npos,
                                 spatialState.movement, bumpyRideBias, spin);
          match->GetBall()->Touch(touchVec);
          match->GetBall()->SetRotation(spin[0], spin[1], spin[2], 1.0f);
        } else {
        match->GetBall()->Touch(touchVec);
        match->GetBall()->SetRotation(xRot, yRot, zRot, 0.7f * (1.0f - bumpyRideBias));
        }
        match->ApplyStrike(team->GetID());  // Touchline
        team->SetLastTouchPlayer(CastPlayer(), GetTouchTypeForBodyPart(currentAnim.anim->GetVariable("touch_bodypart")));
      }

      else if (currentAnim.functionType == e_FunctionType_Interfere) {
        DO_VALIDATION;
        radian xRot = 0;
        radian yRot = 0;
        Vector3 touchVec = GetTrapVector(match, CastPlayer(), nextStartPos, nextStartAngle, nextBodyAngle, CalculateOutgoingMovement(currentAnim.positions), currentAnim, currentAnim.frameNum, spatialState, decayingPositionOffset, xRot, yRot);
        // Touchline: a tackle or interception knocks the ball to a team-mate or into space
        // A pass that is read, with nobody on him, is taken under control instead
        const bool read = CastPlayer()->GetClosestOpponentDistance() > 1.8f && match->GetBall()->Predict(0).coords[2] < 0.8f &&
                          match->GetBall()->GetMovement().GetLength() < 24.0f;
        if (read) {
          const Vector3 run = spatialState.movement.Get2D();
          touchVec = SafeDirection(match, CastPlayer(), run + touchVec.Get2D() * 0.3f, 3.0f) * clamp(run.GetLength() * 0.8f, 1.2f, 4.5f);
        } else {
        touchVec = touchVec * 0.5f +
                   (match->GetBall()->Predict(0).Get2D() - spatialState.position).GetNormalized() * 4.0f;
        touchVec = SafeDirection(match, CastPlayer(), touchVec, 4.0f) *
                       clamp(touchVec.GetLength(), 3.0f, 6.0f) +
                   Vector3(0, 0, boostrandom(0.5f, 1.2f));
        }

        touchVec = touchVec * (1.0f - bumpyRideBias) + currentBallVec * bumpyRideBias;

        match->GetBall()->Touch(touchVec);
        match->GetBall()->SetRotation(xRot, yRot, 0.3f * (1.0f - bumpyRideBias));
        team->SetLastTouchPlayer(CastPlayer(), e_TouchType_Accidental); // it's not truly accidental, but the resulting direction somewhat is, so goalies may fetch these balls
      }

      else if (currentAnim.functionType == e_FunctionType_Deflect) {
        DO_VALIDATION;
        bool canRetain = true; // can we grab hold of the ball?
        if (currentAnim.anim->GetVariable("outgoing_retain_state").compare("") == 0) canRetain = false; // not the right anim, hopeless!
        if (match->GetBallRetainer() != 0) canRetain = false; // somebody is already holding the ball :( (dafuq, this should not happen, right?)

        float veloDifficulty = NormalizedClamp((match->GetBall()->GetMovement() - player->GetMovement()).GetLength(), 0.0f, 40.0f);
        float reactionDifficulty = 0.0f;
        Player *lastTouchPlayer = match->GetTeam(abs(team->GetID() - 1))->GetLastTouchPlayer();
        if (lastTouchPlayer) {
          DO_VALIDATION;
          reactionDifficulty =
              std::pow(lastTouchPlayer->GetLastTouchBias(
                           1200 - player->GetStat(physical_reaction) * 400),
                       0.6f);
        }
        if ((1.0f - veloDifficulty) * (1.0f - reactionDifficulty) < 0.3f) canRetain = false; // too hard!

        if (canRetain) {
          DO_VALIDATION;
          match->SetBallRetainer(CastPlayer());
        } else {
          Vector3 currentBallMovement = match->GetBall()->GetMovement().Get2D();
          Vector3 playerMovement = spatialState.movement;
          Vector3 touchVec =
              (-currentBallMovement * 0.1f + playerMovement * 2.0f +
               Vector3(-team->GetDynamicSide(), 0, 0) * 4.0f +
               Vector3(0, boostrandom(-1, 1), 0))
                  .GetNormalized(0) *
              (currentBallMovement.GetLength() * 0.3f +
               playerMovement.GetLength() * 2.5f);
          // Touchline: parried wide, away from the opponents
          touchVec = SafeDirection(match, CastPlayer(), touchVec, 7.0f) *
                     std::max(touchVec.GetLength(), 6.0f);
          touchVec.coords[2] += 1.2f;

          touchVec = touchVec * (1.0f - bumpyRideBias) + currentBallVec * bumpyRideBias;

          match->GetBall()->Touch(touchVec);
          match->GetBall()->SetRotation(0, 0, 0, 0.2f * (1.0f - bumpyRideBias));
        }
        team->SetLastTouchPlayer(CastPlayer(), e_TouchType_Accidental);
      }

      else if (currentAnim.functionType == e_FunctionType_Sliding) {
        DO_VALIDATION;
        Vector3 touchVec = GetVectorFromString(currentAnim.anim->GetVariable("balldirection")).GetRotated2D(spatialState.angle);
        touchVec = touchVec * 6.0f + match->GetBall()->GetMovement() * -0.28f;
        // Touchline: was 6 up into the air; now away from the opponents
        touchVec = SafeDirection(match, CastPlayer(), touchVec, 5.0f) *
                       clamp(touchVec.GetLength(), 4.0f, 8.0f) + Vector3(0, 0, 2);

        touchVec = touchVec * (1.0f - bumpyRideBias) + currentBallVec * bumpyRideBias;

        match->GetBall()->Touch(touchVec);

        team->SetLastTouchPlayer(CastPlayer(), e_TouchType_Accidental);
      }
    }
  }

  if (match->GetBallRetainer() == player) {
    DO_VALIDATION;
    if ((currentAnim.touchFrame <= currentAnim.frameNum &&
         currentAnim.anim->GetVariable("outgoing_retain_state") != "") ||
        (currentAnim.touchFrame > currentAnim.frameNum &&
         currentAnim.anim->GetVariableCache().incoming_retain_state() != "") ||
        (currentAnim.anim->GetVariable("incoming_retain_state") != "" &&
         currentAnim.anim->GetVariable("outgoing_retain_state") != "")) {
      DO_VALIDATION;
      // find body part the ball is stuck to (superglue powers)
      UpdateNodes();
      auto outgoing = currentAnim.anim->GetVariable("outgoing_retain_state");
      auto bodyPart = outgoing.empty() ? nullptr : nodeMap[BodyPartFromString(outgoing)];
      if (!bodyPart) {
        DO_VALIDATION;
        auto incoming = currentAnim.anim->GetVariable("incoming_retain_state");
        bodyPart = incoming.empty() ? nullptr : nodeMap[BodyPartFromString(incoming)];
      }
      assert(bodyPart);
      match->GetBall()->Touch(Vector3(0));
      match->GetBall()->SetRotation(0, 0, 0, 1.0);
      match->GetBall()->SetPosition(bodyPart->GetDerivedPosition() + bodyPart->GetDerivedRotation() * Vector3(0, 0, -0.36f));
      team->SetLastTouchPlayer(CastPlayer(), e_TouchType_Intentional_Nonkicked);
    } else {
      // no longer retaining
      match->SetBallRetainer(0);
    }
  }

  // action smuggle

  // start with +1, because we want to influence the first frame as well
  // as for finishing, finish with frameBias = 1.0, even if the last frame is 'spiritually' the one-to-last, since the first frame of the next anim is actually 'same-tempered' as the current anim's last frame.
  // however, it works best to have all values 'done' at this one-to-last frame, so the next anim can read out these correct (new starting) values.
  float frameBias = (currentAnim.frameNum + 1) / (float)(currentAnim.anim->GetEffectiveFrameCount() + 1);

  if (currentAnim.touchFrame != -1 &&
      currentAnim.frameNum <= currentAnim.touchFrame) {
    DO_VALIDATION;
    // linear version *outdated*
    // spatialState.actionSmuggleMovement = currentAnim.actionSmuggle / (float)(currentAnim.touchFrame - 1.0f);
    // currentAnim.actionSmuggleOffset += spatialState.actionSmuggleMovement;

    // smooth version
    assert(currentAnim.touchFrame > 0.0f);
    float value =
        std::cos((currentAnim.frameNum / (float)(currentAnim.touchFrame + 1) -
                  0.5f) *
                 pi * 2.0f) +
        1.0f;
    // add some linearity
    value = value * 0.1f + 0.9f;
    spatialState.actionSmuggleMovement = (currentAnim.actionSmuggle / (float)(currentAnim.touchFrame + 1)) * value * 100.0f;
    currentAnim.actionSmuggleOffset += spatialState.actionSmuggleMovement / 100.0f;

  } else {
    spatialState.actionSmuggleMovement = Vector3(0);
  }

  // movement smuggle

  if (currentAnim.touchFrame == -1 &&
      currentAnim.frameNum <= currentAnim.anim->GetEffectiveFrameCount()) {
    DO_VALIDATION;  // omit one frame, or balltouch will be influenced because
                    // of velo
    // linear version *outdated*
    // spatialState.movementSmuggleMovement = currentAnim.movementSmuggle / (float)(currentAnim.anim->GetEffectiveFrameCount());
    // currentAnim.movementSmuggleOffset += spatialState.movementSmuggleMovement;

    // smooth version
    float value =
        std::cos((currentAnim.frameNum /
                      (float)(currentAnim.anim->GetEffectiveFrameCount() + 1) -
                  0.5f) *
                 pi * 2.0f) +
        1.0f;
    // add some linearity
    value = value * 0.1f + 0.9f;
    spatialState.movementSmuggleMovement = (currentAnim.movementSmuggle / (float)(currentAnim.anim->GetEffectiveFrameCount() + 1)) * value * 100.0f;
    currentAnim.movementSmuggleOffset += spatialState.movementSmuggleMovement / 100.0f;
  } else {
    spatialState.movementSmuggleMovement = Vector3(0);
  }

  // rotation smuggle

  int beginRotationFrameCount = 16; // after this amount of frames, be ready with 'ease-in' rotation smuggle
  float cappedFrameBias = std::min(1.0f, (currentAnim.frameNum + 1) / (float)std::min(beginRotationFrameCount, currentAnim.anim->GetEffectiveFrameCount() + 1));
  float beginFrameBias = cappedFrameBias;
  float endFrameBias = cappedFrameBias;
  if (currentAnim.touchFrame != -1) {
    DO_VALIDATION;
    // beginFrameBias ranges from 0 to 1 during frame 0 to (touchframe OR beginRotationFrameCount) (depending on which comes first)
    beginFrameBias = std::min(1.0f, (currentAnim.frameNum + 1) / (float)std::min(beginRotationFrameCount, currentAnim.touchFrame + 1));
    if (!allowPreTouchRotationSmuggle) {
      DO_VALIDATION;
      if (currentAnim.frameNum > currentAnim.touchFrame) {
        DO_VALIDATION;
        // end rotation smuggle starts after touch
        endFrameBias = (currentAnim.frameNum - currentAnim.touchFrame) / (float)(currentAnim.anim->GetEffectiveFrameCount() - currentAnim.touchFrame);
      } else {
        // no smuggle before touch
        endFrameBias = 0.0f;
      }
    }
  }
  currentAnim.rotationSmuggleOffset = currentAnim.rotationSmuggle.begin * (1.0f - beginFrameBias) +
                                       currentAnim.rotationSmuggle.end   * endFrameBias;


  // ballretainer should not get out of 16 meter box

  if (match->GetBallRetainer() == player &&
      CastPlayer()->GetFormationEntry().role == e_PlayerRole_GK &&
      (match->IsInSetPiece() == false && match->IsInPlay() == true)) {
    DO_VALIDATION;
    if (match->GetBall()->Predict(0).coords[1] > 20.05f) {
      DO_VALIDATION;
      OffsetPosition(Vector3(0, clamp(20.05f - match->GetBall()->Predict(0).coords[1], -0.5f, 0.5f), 0) * 0.3f);
    }
    if (match->GetBall()->Predict(0).coords[1] < -20.05f) {
      DO_VALIDATION;
      OffsetPosition(Vector3(0, clamp(-20.05f - match->GetBall()->Predict(0).coords[1], -0.5f, 0.5f), 0) * 0.3f);
    }
    if (match->GetBall()->Predict(0).coords[0] * -team->GetDynamicSide() >
        -pitchHalfW + 16.4f) {
      DO_VALIDATION;
      OffsetPosition(Vector3(clamp((-pitchHalfW + 16.4f) -
                                       match->GetBall()->Predict(0).coords[0] *
                                           -team->GetDynamicSide(),
                                   -0.5f, 0.5f),
                             0, 0) *
                     -team->GetDynamicSide() * 0.3f);
    }
    if (match->GetBall()->Predict(0).coords[0] * -team->GetDynamicSide() <
        -pitchHalfW + 0.1f) {
      DO_VALIDATION;
      OffsetPosition(Vector3(clamp((-pitchHalfW + 0.1f) -
                                       match->GetBall()->Predict(0).coords[0] *
                                           -team->GetDynamicSide(),
                                   -0.5f, 0.5f),
                             0, 0) *
                     -team->GetDynamicSide() * 0.4f);
    }
  }

  // next frame

  animApplyBuffer.frameNum = currentAnim.frameNum;

  if (currentAnim.positions.size() > (unsigned int)currentAnim.frameNum) {
    DO_VALIDATION;
    //printf("size: %i\n", currentAnim.positions.size());
    animApplyBuffer.position = startPos + currentAnim.positions.at(currentAnim.frameNum) + currentAnim.actionSmuggleOffset + currentAnim.actionSmuggleSustainOffset + currentAnim.movementSmuggleOffset;
    animApplyBuffer.orientation = startAngle + currentAnim.rotationSmuggleOffset;
    animApplyBuffer.noPos = true;
  } else {
    animApplyBuffer.position = startPos + currentAnim.actionSmuggleOffset + currentAnim.actionSmuggleSustainOffset + currentAnim.movementSmuggleOffset;
    animApplyBuffer.orientation = startAngle;
    animApplyBuffer.noPos = false;
  }
  animApplyBuffer.offsets = offsets;
}

void Humanoid::CalculateGeomOffsets() {
  DO_VALIDATION;
  SetOffset(middle, 0.0, QUATERNION_IDENTITY);
  SetOffset(neck, 0.0, QUATERNION_IDENTITY);
  SetOffset(left_thigh, 0.0, QUATERNION_IDENTITY);
  SetOffset(right_thigh, 0.0, QUATERNION_IDENTITY);
  SetOffset(left_knee, 0.0, QUATERNION_IDENTITY);
  SetOffset(right_knee, 0.0, QUATERNION_IDENTITY);
  SetOffset(left_ankle, 0.0, QUATERNION_IDENTITY);
  SetOffset(right_ankle, 0.0, QUATERNION_IDENTITY);
  SetOffset(left_shoulder, 0.0, QUATERNION_IDENTITY);
  SetOffset(right_shoulder, 0.0, QUATERNION_IDENTITY);
  SetOffset(left_elbow, 0.0, QUATERNION_IDENTITY);
  SetOffset(right_elbow, 0.0, QUATERNION_IDENTITY);
  SetOffset(body, 0.0, QUATERNION_IDENTITY);

  // Touchline: he leans into a bend, and is thrown about when he is off balance
  if (CastPlayer()->ExternalControllerActive() && match->IsInPlay()) {
    const float stagger = clamp(((float)CastPlayer()->staggerUntil_ms - (float)match->GetActualTime_ms()) / 650.0f, 0.0f, 1.0f);
    const float lean = clamp(steering * spatialState.floatVelocity * 0.022f, -0.4f, 0.4f) +
                       CastPlayer()->staggerSide * 0.75f * std::sin(stagger * 2.0f * pi);
    if (fabs(lean) > 0.03f) {
      Quaternion roll, pitch;
      roll.SetAngleAxis(lean, Vector3(0, 1, 0));
      pitch.SetAngleAxis(0.25f + 0.35f * stagger, Vector3(1, 0, 0));
      SetOffset(middle, std::min(0.75f, (float)fabs(lean) * 3.0f), roll * pitch);
    }
  }

  constexpr bool adaptLegsToTrueVelocity = true;
  constexpr float adaptLegsToTrueVelocity_influence = 0.7f;
  constexpr bool adaptBodyToBallPosition = true;
  constexpr float adaptBodyToBallPosition_influence = 0.5f;
  constexpr bool adaptLegToTouchPos = false;
  constexpr float adaptLegToTouchPos_influence = 0.5f;
  constexpr bool adaptArmsToOpp = true;
  constexpr float adaptArmsToOpp_influence = 0.9f;

  if (match->IsInPlay() && match->GetBallRetainer() != player) {
    DO_VALIDATION;

    if (currentAnim.functionType == e_FunctionType_Movement) {
      DO_VALIDATION;

      // slow down legs when we're going slower than the anim (or speed up if we're going faster)

      if (adaptLegsToTrueVelocity) {
        DO_VALIDATION;
        float actualVelo = spatialState.actualMovement.GetLength();
        float animVelo = spatialState.animMovement.GetLength();
        float veloFactor = (actualVelo + 0.2f) / (animVelo + 0.2f); // avoid div by zero

        float allowFasterFactor = 0.0f;
        if (spatialState.actualMovement.GetLength() > 7.0f) allowFasterFactor += 0.1;
        veloFactor = clamp(veloFactor, 0.1f, 1.0f + allowFasterFactor);

        float bendFactor = 0.8f;

        Quaternion defaultLeftHipOrientation = Quaternion(QUATERNION_IDENTITY);
        defaultLeftHipOrientation.SetAngleAxis(-0.15f * pi * bendFactor, Vector3(1, 0.06, -0.12).GetNormalized());
        Quaternion defaultRightHipOrientation = Quaternion(QUATERNION_IDENTITY);
        defaultRightHipOrientation.SetAngleAxis(-0.15f * pi * bendFactor, Vector3(1, -0.06, 0.12).GetNormalized());
        Quaternion defaultKneeOrientation = Quaternion(QUATERNION_IDENTITY);
        defaultKneeOrientation.SetAngleAxis(0.3f * pi * bendFactor, Vector3(1, 0, 0));
        Quaternion defaultAnkleOrientation = Quaternion(QUATERNION_IDENTITY);
        defaultAnkleOrientation.SetAngleAxis(-0.1f * pi * bendFactor, Vector3(1, 0, 0));

        SetOffset(left_thigh,  (1.0f - veloFactor) * adaptLegsToTrueVelocity_influence, defaultLeftHipOrientation);
        SetOffset(right_thigh, (1.0f - veloFactor) * adaptLegsToTrueVelocity_influence, defaultRightHipOrientation);
        SetOffset(left_knee,   (1.0f - veloFactor) * adaptLegsToTrueVelocity_influence, defaultKneeOrientation);
        SetOffset(right_knee,  (1.0f - veloFactor) * adaptLegsToTrueVelocity_influence, defaultKneeOrientation);
        SetOffset(left_ankle,  (1.0f - veloFactor) * adaptLegsToTrueVelocity_influence, defaultAnkleOrientation);
        SetOffset(right_ankle, (1.0f - veloFactor) * adaptLegsToTrueVelocity_influence, defaultAnkleOrientation);
      }

      // aim a bit towards ball

      if (adaptBodyToBallPosition && !CastPlayer()->HasPossession()) {
        DO_VALIDATION;
        Vector3 toBall = (match->GetMentalImage(mentalImageTime)->GetBallPrediction(10).Get2D() - spatialState.position).GetNormalized(spatialState.directionVec);

        radian angle = toBall.GetAngle2D(spatialState.relBodyDirectionVecNonquantized.GetRotated2D(spatialState.angle));//FixAngle(toBall.GetAngle2D() - spatialState.bodyAngle);
        angle = clamp(fabs(angle) - 0.05f * pi, 0.0f, pi) * signSide(angle); // less influence
        float lookAtBallBias = std::pow(1.0f - fabs(angle / pi), 0.3f);
        lookAtBallBias = clamp(lookAtBallBias * adaptBodyToBallPosition_influence, 0.0f, 1.0f);
        float ballDistance = match->GetBall()->Predict(100).Get2D().GetDistance(spatialState.position);
        float ballProximityFalloff = 1.6f;
        if (ballDistance < ballProximityFalloff) {
          DO_VALIDATION;  // close ball can be a problem
          lookAtBallBias *= NormalizedClamp(ballDistance, ballProximityFalloff * 0.4f, ballProximityFalloff);
        }
        lookAtBallBias *=
            1.0f -
            std::pow(NormalizedClamp(spatialState.floatVelocity, idleVelocity,
                                     sprintVelocity - 0.5f),
                     2.0f) *
                0.3f;  // less effect on high velo

        Quaternion middleOrientation; middleOrientation.SetAngleAxis(angle, Vector3(0, 0, 1));
        middleOrientation.Normalize();

        // correct for body orientation
        SetOffset(middle, lookAtBallBias * 0.3f, middleOrientation, true);
        // this is an incorrect guesstimation
        Quaternion headOrientation; headOrientation.SetAngleAxis(angle, Vector3(0, 0, 1));
        // correct for body orientation
        headOrientation.Normalize();
        SetOffset(neck, lookAtBallBias * 0.7f, headOrientation, true);
      }

      // use arms to keep opponents away

      if (adaptArmsToOpp) {
        DO_VALIDATION;
        Player *opp = match->GetTeam(abs(team->GetID() - 1))->GetBestPossessionPlayer();
        if ((opp->GetPosition() - spatialState.position).GetLength() < 1.4 &&
            opp->GetDirectionVec().GetDotProduct(spatialState.directionVec) >
                0.0) {
          DO_VALIDATION;

          Vector3 baseRotVec = Vector3(0, -1, 0).GetRotated2D(spatialState.angle).GetRotated2D(spatialState.relBodyAngle);
          Vector3 oppVec = opp->GetPosition() - spatialState.position;
          radian angle = baseRotVec.GetAngle2D(oppVec.GetNormalized(baseRotVec));

          Quaternion shoulder;
          Quaternion elbow;

          // player is behind us, somewhat to the left or right. hold up arm to keep him back
          if (fabs(angle) > 0.6 * pi && fabs(angle) < 0.85 * pi) {
            DO_VALIDATION;
            if (angle > 0) {
              DO_VALIDATION;

              shoulder.SetAngleAxis(0.4 * pi, Vector3(0, 1, 0));
              elbow.SetAngleAxis(0, Vector3(0, 1, 0));
              SetOffset(right_shoulder, 0.8f * adaptArmsToOpp_influence, shoulder.GetNormalized());
              SetOffset(right_elbow, 0.7f * adaptArmsToOpp_influence, elbow.GetNormalized());

            } else {
              shoulder.SetAngleAxis(-0.4 * pi, Vector3(0, 1, 0));
              elbow.SetAngleAxis(0, Vector3(0, 1, 0));
              SetOffset(left_shoulder, 0.8f * adaptArmsToOpp_influence, shoulder.GetNormalized());
              SetOffset(left_elbow, 0.7f * adaptArmsToOpp_influence, elbow.GetNormalized());
            }

            // bend forwards
            Quaternion middle_q;
            middle_q.SetAngleAxis(0.2f * pi, Vector3(1, 0, 0));
            SetOffset(middle, 0.3f * adaptArmsToOpp_influence, middle_q.GetNormalized());
          }

          // player is next to us, use arm to protect our position
          if (fabs(angle) > 0.2 * pi && fabs(angle) <= 0.6 * pi) {
            DO_VALIDATION;
            if (angle > 0) {
              DO_VALIDATION;

              shoulder.SetAngleAxis(0.4 * pi, Vector3(0, 1, 0));
              elbow.SetAngleAxis(-0.5 * pi, Vector3(1, 0, 0));
              SetOffset(right_shoulder, 0.7f * adaptArmsToOpp_influence, shoulder.GetNormalized());
              SetOffset(right_elbow, 0.8f * adaptArmsToOpp_influence, elbow.GetNormalized());
            } else {
              shoulder.SetAngleAxis(-0.4 * pi, Vector3(0, 1, 0));
              elbow.SetAngleAxis(-0.5 * pi, Vector3(1, 0, 0));
              SetOffset(left_shoulder, 0.7f * adaptArmsToOpp_influence, shoulder.GetNormalized());
              SetOffset(left_elbow, 0.8f * adaptArmsToOpp_influence, elbow.GetNormalized());
            }
          }

          // player is in front of us, pull shirt :p
          if (fabs(angle) < 0.2) {
            DO_VALIDATION;
            if (angle > 0) {
              DO_VALIDATION;

              shoulder.SetAngleAxis(-0.4 * pi, Vector3(1, 0, 0));
              elbow.SetAngleAxis(-0.2 * pi, Vector3(1, 0, 0));
              SetOffset(right_shoulder, 0.6f * adaptArmsToOpp_influence, shoulder.GetNormalized());
              SetOffset(right_elbow, 0.8f * adaptArmsToOpp_influence, elbow.GetNormalized());

            } else {
              shoulder.SetAngleAxis(-0.4 * pi, Vector3(1, 0, 0));
              elbow.SetAngleAxis(-0.2 * pi, Vector3(1, 0, 0));
              SetOffset(left_shoulder, 0.6f * adaptArmsToOpp_influence, shoulder.GetNormalized());
              SetOffset(left_elbow, 0.8f * adaptArmsToOpp_influence, elbow.GetNormalized());
            }
          }
        }
      }

    }

    else if (currentAnim.touchFrame != -1) {
      DO_VALIDATION;

      if (adaptLegToTouchPos) {
        DO_VALIDATION;

        // dynamic legs so we can reach the ball

        int smoothFrames = 0;

        int leftOrRightLeg = currentAnim.anim->GetVariableCache().touch_leg(); // -1 == left, 1 == right

        if (leftOrRightLeg != 0) {
          DO_VALIDATION;  // wrong bodypart? don't do anything

          int influenceFrames = 8;
          float frameFactor = curve(NormalizedClamp(influenceFrames - fabs(currentAnim.frameNum - (currentAnim.touchFrame - smoothFrames)), 0.0f, (float)influenceFrames), 0.5f);
          float ignoreDistance = 0.0f; // only start using this effect after this amount of desired- vs. actual ball pos offset
          float neededFactor = 1.0f;

          UpdateNodes();
          Vector3 hipJointPos;
          if (leftOrRightLeg == -1) hipJointPos = nodeMap[left_thigh]->GetDerivedPosition();
          else                     hipJointPos = nodeMap[right_thigh]->GetDerivedPosition();

          Quaternion bodyOrientationRel = nodeMap[body]->GetRotation();

          Vector3 autoTouchOffsetRel = currentAnim.touchPos - hipJointPos;
          autoTouchOffsetRel.Rotate2D(-spatialState.angle - spatialState.relBodyAngleNonquantized);

          // make this position shift dynamically, making it relative to the body instead of it being a static world position
          Vector3 bodyPosTouch = currentAnim.positions.at(currentAnim.touchFrame - smoothFrames);
          Vector3 bodyPosNow = currentAnim.positions.at(currentAnim.frameNum);
          autoTouchOffsetRel -= (bodyPosTouch - bodyPosNow).GetRotated2D(-spatialState.angle - spatialState.relBodyAngleNonquantized);

          // if ball is further away, stretch more. if close, bend knee and such
          radian bendAngle = (1.0f - NormalizedClamp(autoTouchOffsetRel.GetLength(), 0.5f, 1.0f)) * 0.34f * pi;

          float insideFactor = 0.4f;
          Quaternion hipTwist; hipTwist.SetAngleAxis(0.5f * pi, Vector3(0, 0, -leftOrRightLeg * insideFactor));
          Quaternion defaultHipOrientation; defaultHipOrientation.SetAngleAxis(-0.03f * pi - bendAngle, Vector3(1, 0, 0)); defaultHipOrientation = hipTwist * defaultHipOrientation;
          Quaternion defaultKneeOrientation; defaultKneeOrientation.SetAngleAxis(0.1f * pi + bendAngle * 2.2f, Vector3(1, 0, 0));
          Quaternion defaultAnkleOrientation; defaultAnkleOrientation.SetAngleAxis(0.4f * pi - bendAngle * 1.2f, Vector3(1, 0, 0));

          // calculate the desired forward/backward swing angle of the leg
          // first, convert z, y into y, x coords, so we can use Vector3's 2D functions
          Vector3 zy = Vector3(autoTouchOffsetRel.coords[2], autoTouchOffsetRel.coords[1], 0.0f);
          radian angle_X = zy.GetAngle2D(Vector3(-1, 0, 0));

          // now decide on the sideways sway angle
          Vector3 zx = Vector3(autoTouchOffsetRel.coords[2], autoTouchOffsetRel.coords[0], 0.0f);
          radian angle_Y = zx.GetAngle2D(Vector3(-1, 0, 0));

          // create rotation quaternions
          Quaternion sway_X; sway_X.SetAngleAxis(angle_X, Vector3(-1,  0, 0));
          Quaternion sway_Y; sway_Y.SetAngleAxis(angle_Y, Vector3( 0,  1, 0));

          // use em!
          defaultHipOrientation = sway_X * defaultHipOrientation;
          defaultHipOrientation.Normalize();
          defaultHipOrientation = sway_Y * defaultHipOrientation;
          defaultHipOrientation.Normalize();

          // overcorrect Z so we can rotate with the inverse of the body quaternion afterwards
          Quaternion quatZ; quatZ.SetAngleAxis(-spatialState.angle - spatialState.relBodyAngleNonquantized, Vector3(0, 0, -1));
          defaultHipOrientation = quatZ * defaultHipOrientation;
          defaultHipOrientation.Normalize();

          // finally, correct for body movements
          defaultHipOrientation = bodyOrientationRel.GetInverse() * defaultHipOrientation;
          defaultHipOrientation.Normalize();



          if (leftOrRightLeg == -1) {
            DO_VALIDATION;
            SetOffset(left_thigh,  frameFactor * neededFactor * adaptLegToTouchPos_influence, defaultHipOrientation);
            SetOffset(left_knee,   frameFactor * neededFactor * adaptLegToTouchPos_influence, defaultKneeOrientation);
            SetOffset(left_ankle,  frameFactor * neededFactor * adaptLegToTouchPos_influence, defaultAnkleOrientation);
          } else {
            SetOffset(right_thigh, frameFactor * neededFactor * adaptLegToTouchPos_influence, defaultHipOrientation);
            SetOffset(right_knee,  frameFactor * neededFactor * adaptLegToTouchPos_influence, defaultKneeOrientation);
            SetOffset(right_ankle, frameFactor * neededFactor * adaptLegToTouchPos_influence, defaultAnkleOrientation);
          }
        }
      }
    }
  }
}

void Humanoid::SelectRetainAnim() {
  DO_VALIDATION;
  CrudeSelectionQuery query;
  query.byFunctionType = true;
  query.functionType = e_FunctionType_Movement;
  query.byIncomingVelocity = true;
  query.incomingVelocity = e_Velocity_Idle;
  query.byOutgoingVelocity = true;
  query.outgoingVelocity = e_Velocity_Idle;
  query.properties.set("incoming_retain_state", "right_elbow");
  query.properties.set("outgoing_retain_state", "right_elbow");

  DataSet dataSet;
  anims->CrudeSelection(dataSet, query);

  assert(dataSet.size() != 0);

  GetContext().tracker_disabled++;
  SortByRating(dataSet, [this](int anim) { return GetMovementRating(anim); });
  GetContext().tracker_disabled--;

  startAngle = FixAngle((Vector3(0) - startPos).GetAngle2D());//0.5 * pi; (facing right)

  currentAnim.positions.clear();
  currentAnim.anim = anims->GetAnim(*dataSet.begin());
  currentAnim.id = *dataSet.begin();
  currentAnim.frameNum = 0;
  currentAnim.touchFrame = -1;
  currentAnim.actionSmuggle = Vector3(0);
  currentAnim.actionSmuggleOffset = Vector3(0);
  currentAnim.actionSmuggleSustain = Vector3(0);
  currentAnim.actionSmuggleSustainOffset = Vector3(0);
  currentAnim.movementSmuggle = Vector3(0);
  currentAnim.movementSmuggleOffset = Vector3(0);
  currentAnim.rotationSmuggle.begin = 0;
  currentAnim.rotationSmuggle.end = 0;
  currentAnim.rotationSmuggleOffset = 0;
  currentAnim.functionType = e_FunctionType_Movement;

  animApplyBuffer.anim = currentAnim.anim;
  animApplyBuffer.smooth = false;
  animApplyBuffer.position = startPos;
  animApplyBuffer.orientation = startAngle;
  match->SetBallRetainer(CastPlayer());
}

void Humanoid::ResetSituation(const Vector3 &focusPos) {
  DO_VALIDATION;
  HumanoidBase::ResetSituation(focusPos);
  //printf("humanoid reset\n");
}

bool Humanoid::SelectAnim(const PlayerCommand &command,
                          e_InterruptAnim localInterruptAnim,
                          bool preferPassAndShot) {
  DO_VALIDATION;  // returns false on no applicable anim found
  assert(command.desiredDirection.coords[2] == 0.0f);


  // optimizations
  auto currentMentalImage = match->GetMentalImage(mentalImageTime);
  if (command.desiredFunctionType != e_FunctionType_Movement &&
      command.desiredFunctionType != e_FunctionType_Trip &&
      command.desiredFunctionType != e_FunctionType_Special &&
      command.desiredFunctionType != e_FunctionType_Sliding) {
    DO_VALIDATION;
    if ((currentMentalImage->GetBallPrediction(200).Get2D() -
         spatialState.position)
            .GetLength() > ballDistanceOptimizeThreshold) {
      DO_VALIDATION;
      return false;
    }
    if ((currentMentalImage->GetBallPrediction(defaultTouchOffset_ms).Get2D() -
         spatialState.position)
                .GetLength() > 2.0f &&
        //    match->GetBall()->GetMovement().GetNormalized(0).GetDotProduct(player->GetMovement().GetNormalizedMax(1.0f))
        //    < 0) { DO_VALIDATION; // ball and player going the other way
        (currentMentalImage->GetBallPrediction(defaultTouchOffset_ms).Get2D() -
         (player->GetPosition() +
          player->GetMovement() * defaultTouchOffset_ms * 0.001))
                .GetLength() >
            (currentMentalImage->GetBallPrediction(0).Get2D() -
             (player->GetPosition()))
                .GetLength()) {
      DO_VALIDATION;  // ball moving away from player
      return false;
    }
  }

  // this stops these anims from happening when opp has touched the ball, deflecting the ball too far away
  if (command.desiredFunctionType != e_FunctionType_Movement &&
      command.desiredFunctionType != e_FunctionType_Trip &&
      command.desiredFunctionType != e_FunctionType_Special &&
      command.desiredFunctionType != e_FunctionType_Sliding &&
      command.desiredFunctionType != e_FunctionType_Deflect &&
      match->GetBallRetainer() != player) {
    DO_VALIDATION;
    if ((currentMentalImage->GetBallPrediction(1000) - match->GetBall()->Predict(1000)).GetLength() > 2.0f) return false;
  }

  // /optimizations

  if (localInterruptAnim == e_InterruptAnim_ReQueue) {
    DO_VALIDATION;

    float focusDistance = (match->GetDesignatedPossessionPlayer()->GetPosition() - spatialState.position).GetLength();

    if (currentAnim.functionType != e_FunctionType_Movement && command.desiredFunctionType == e_FunctionType_Movement) return false;
    if (currentAnim.functionType == e_FunctionType_Movement && command.desiredFunctionType == e_FunctionType_Movement && (CastPlayer()->HasPossession()/* || team->GetTeamPossessionAmount() >= 1.0f*/ || focusDistance > 12.0f)) return false;
    if (currentAnim.functionType == e_FunctionType_Movement && command.desiredFunctionType == e_FunctionType_Movement && currentAnim.frameNum + minRemainingMovementReQueueFrames > currentAnim.anim->GetEffectiveFrameCount()) return false;
    if (currentAnim.functionType == e_FunctionType_Movement && command.desiredFunctionType == e_FunctionType_Movement && (!allowMovementReQueue || reQueueDelayFrames > 0)) return false;
    if (currentAnim.functionType == e_FunctionType_BallControl && command.desiredFunctionType == e_FunctionType_BallControl && (!allowBallControlReQueue || (currentAnim.frameNum > (CastPlayer()->ExternalControllerActive() ? 16 : maxBallControlReQueueFrame) && !CutsShort()) || reQueueDelayFrames > 0)) return false;
    if (currentAnim.functionType == e_FunctionType_BallControl && command.desiredFunctionType == e_FunctionType_Trap) return false;
    if (currentAnim.functionType == e_FunctionType_Trap && command.desiredFunctionType == e_FunctionType_Trap && (!allowTrapReQueue || currentAnim.frameNum + minRemainingTrapReQueueFrames > currentAnim.touchFrame || reQueueDelayFrames > 0)) return false;
    if (currentAnim.functionType == e_FunctionType_Trap && command.desiredFunctionType == e_FunctionType_BallControl && (!allowTrapReQueue || currentAnim.frameNum + minRemainingTrapReQueueFrames > currentAnim.touchFrame || reQueueDelayFrames > 0)) return false;

    // too similar to what we are already trying to accomplish
    if (currentAnim.originatingCommand.desiredFunctionType ==
            command.desiredFunctionType &&
        ((currentAnim.originatingCommand.desiredDirection *
          currentAnim.originatingCommand.desiredVelocityFloat) -
         (command.desiredDirection * command.desiredVelocityFloat))
                .GetLength() < 1.5f) {
      DO_VALIDATION;
      return false;
    }

    // requeue not needed?
    if ((currentAnim.functionType == e_FunctionType_Movement &&
         command.desiredFunctionType == e_FunctionType_Movement) ||
        (currentAnim.functionType == e_FunctionType_BallControl &&
         command.desiredFunctionType == e_FunctionType_BallControl) ||
        (currentAnim.functionType == e_FunctionType_Trap &&
         command.desiredFunctionType == e_FunctionType_BallControl) ||
        (currentAnim.functionType == e_FunctionType_Trap &&
         command.desiredFunctionType == e_FunctionType_Trap)) {
      DO_VALIDATION;

      // current change in momentum
      Vector3 plannedMomentumChange = currentAnim.outgoingMovement - currentAnim.incomingMovement;
      Vector3 desiredMomentumChange = (command.desiredDirection * command.desiredVelocityFloat) - spatialState.movement;

      if ((desiredMomentumChange.GetDotProduct(plannedMomentumChange) > 0.0f &&
           desiredMomentumChange.GetDistance(plannedMomentumChange) < 4.0f) ||
          desiredMomentumChange.GetDotProduct(plannedMomentumChange) > 0.8f ||
          desiredMomentumChange.GetDistance(plannedMomentumChange) < 2.0f) {
        DO_VALIDATION;
        return false;
      }
    }

    // don't requeue movement to ballcontrol halfway movement anims, unless there's a serious change of movement desired
    if ((currentAnim.functionType == e_FunctionType_Movement) &&
        command.desiredFunctionType == e_FunctionType_BallControl &&
        (match->GetActualTime_ms() - CastPlayer()->GetLastTouchTime_ms() <
             600 &&
         CastPlayer()->GetLastTouchType() == e_TouchType_Intentional_Kicked) &&
        CastPlayer()->HasPossession()) {
      DO_VALIDATION;  // && !CastPlayer()->AllowLastDitch()) { DO_VALIDATION;
      float desiredMovementChange = (spatialState.movement - (command.desiredDirection * command.desiredVelocityFloat)).GetLength();
      if (desiredMovementChange < 1.0f) return false;
    }
  }

  if (localInterruptAnim != e_InterruptAnim_ReQueue || currentAnim.frameNum > 12) CalculateFactualSpatialState();

  assert(command.desiredLookAt.coords[2] == 0.0f);


  // CREATE A CRUDE SET OF POTENTIAL ANIMATIONS

  CrudeSelectionQuery query;

  query.byFunctionType = true;
  query.functionType = command.desiredFunctionType;

  query.byFoot = false;
  query.foot = spatialState.foot == e_Foot_Left ? e_Foot_Right : e_Foot_Left;


  // hax: long pass uses same anims as short pass
  if (query.functionType == e_FunctionType_LongPass) query.functionType = e_FunctionType_ShortPass;
  if (borrowKick) query.functionType = e_FunctionType_HighPass;  // Touchline

  if (command.touchInfo.desiredPower != 0.0f) {
    DO_VALIDATION;
    // Touchline: a throw-in at a sharp angle fitted no throw, and he stood there with the ball in his hands
    query.byOutgoingBallDirection = !(match->IsInSetPiece() && match->GetBallRetainer() == player);
    query.outgoingBallDirection = command.touchInfo.desiredDirection.GetRotated2D(-spatialState.angle);
  }

  query.byIncomingVelocity = true;
  query.incomingVelocity = spatialState.enumVelocity;

  if (query.functionType != e_FunctionType_Movement && query.incomingVelocity == e_Velocity_Dribble) query.incomingVelocity = e_Velocity_Walk;

  query.incomingVelocity_Strict = false;
  if (query.functionType != e_FunctionType_Movement &&
      query.functionType != e_FunctionType_BallControl) {
    DO_VALIDATION;
    query.incomingVelocity_ForceLinearity = false;
    if (query.functionType != e_FunctionType_Deflect) {
      DO_VALIDATION;
      query.incomingVelocity_NoDribbleToSprint = true;
      if (query.functionType != e_FunctionType_ShortPass &&
          query.functionType != e_FunctionType_LongPass &&
          query.functionType != e_FunctionType_HighPass &&
          query.functionType != e_FunctionType_Shot) {
        DO_VALIDATION;
        query.incomingVelocity_ForceLinearity = true;
        query.incomingVelocity_NoDribbleToIdle = true;
      } else {  // passes and such
        query.incomingVelocity_ForceLinearity = false;
        query.incomingVelocity_NoDribbleToIdle = false;
      }
    } else {  // deflect
      query.incomingVelocity_NoDribbleToSprint = false;
      query.incomingVelocity_NoDribbleToIdle = false;
    }
  } else {
    query.incomingVelocity_Strict = true;
  }

  query.byIncomingBodyDirection = true;

  query.incomingBodyDirection = spatialState.relBodyDirectionVec;
  if (query.functionType != e_FunctionType_Movement) {
    DO_VALIDATION;
    query.incomingBodyDirection_Strict = false;
    if (query.functionType != e_FunctionType_Deflect) {
      DO_VALIDATION;
      if (query.functionType != e_FunctionType_BallControl) {
        DO_VALIDATION;
        query.incomingBodyDirection_ForceLinearity = true;
      } else {
        query.incomingBodyDirection_ForceLinearity = false; // new, we want to be able to use ballcontrol anims as trap more often to stop ball from rolling past us
      }
    } else {  // deflect
      query.incomingBodyDirection_ForceLinearity = false;
    }
  } else {
    query.incomingBodyDirection_Strict = true;
  }

  query.bySide = false;
  if (command.useDesiredLookAt &&
      currentAnim.anim->GetVariableCache().outgoing_special_state().empty() &&
      match->GetBallRetainer() != CastPlayer()) {
    DO_VALIDATION;
    Vector3 playerLookAtVec = (command.desiredLookAt - spatialState.position).GetNormalized(spatialState.directionVec);
    query.lookAtVecRel = playerLookAtVec.GetRotated2D(-spatialState.angle);
    query.bySide = true;
  }

  if (command.onlyDeflectAnimsThatPickupBall == true) {
    DO_VALIDATION;
    query.byPickupBall = true;
    query.pickupBall = true;
  }

  if (command.desiredFunctionType == e_FunctionType_Trap ||
      command.desiredFunctionType == e_FunctionType_Interfere ||
      command.desiredFunctionType == e_FunctionType_Deflect) {
    DO_VALIDATION;
    query.byIncomingBallDirection = true;
    query.incomingBallDirection = (currentMentalImage->GetBallPrediction(180) - currentMentalImage->GetBallPrediction(120)).GetRotated2D(-spatialState.angle).GetNormalized(Vector3(0));
  }

  if (CastPlayer()->AllowLastDitch()) {
    DO_VALIDATION;
    query.allowLastDitchAnims = true;
  } else {
    query.allowLastDitchAnims = false;
  }

  if (command.desiredFunctionType == e_FunctionType_Trip) {
    DO_VALIDATION;
    query.byTripType = true;
    query.tripType = command.tripType;
  }

  query.properties.set("incoming_special_state", currentAnim.anim->GetVariableCache().outgoing_special_state());
  if (match->GetBallRetainer() == player) query.properties.set("incoming_retain_state", currentAnim.anim->GetVariable("outgoing_retain_state"));
  if (command.useSpecialVar1) query.properties.set_specialvar1(command.specialVar1);
  if (command.useSpecialVar2) query.properties.set_specialvar2(command.specialVar2);

  if (!currentAnim.anim->GetVariableCache().outgoing_special_state().empty()) query.incomingVelocity = e_Velocity_Idle; // standing up anims always start out idle

  DataSet dataSet;
  anims->CrudeSelection(dataSet, query);
  if (dataSet.size() == 0) {
    DO_VALIDATION;
    if (command.desiredFunctionType == e_FunctionType_Movement) {
      DO_VALIDATION;
      dataSet.push_back(GetIdleMovementAnimID()); // do with idle anim (should not happen too often, only after weird bumps when there's for example a need for a sprint anim at an impossible body angle, after a trip of whatever)
    } else
      return false;
  }

  //printf("dataset size after crude selection: %i\n", dataSet.size());

  if (command.useDesiredMovement) {
    DO_VALIDATION;

    Vector3 relDesiredDirection = command.desiredDirection.GetRotated2D(-spatialState.angle);
    float desiredAnimationVelocityFloat = command.desiredVelocityFloat;

    // // special case: 90 degrees cornering is tough with weak foot [hax version]
    // radian angle = command.desiredDirection.GetAngle2D(spatialState.directionVec);
    // if (command.desiredFunctionType == e_FunctionType_BallControl && adaptedDesiredVelocityFloat > dribbleVelocity && spatialState.floatVelocity > dribbleVelocity &&
    //     fabs(angle) > 0.3 * pi && fabs(angle) < 0.8 * pi && angle > 0) adaptedDesiredVelocityFloat = idleVelocity;

    SetMovementSimilarityPredicate(relDesiredDirection, FloatToEnumVelocity(desiredAnimationVelocityFloat));
    SetBodyDirectionSimilarityPredicate(command.desiredLookAt);

    if (command.desiredFunctionType == e_FunctionType_Movement) {
      DO_VALIDATION;
      // this makes body dirs lots better, at the cost of less correct movement anims. todo: maybe it's an idea to actually use this, and then allow more deviation in the physics code to fix the incorrect movement.
      //if (command.useDesiredLookAt) _KeepBestBodyDirectionAnims(dataSet, command, false, 0.5f * pi);

      // now strict-select from the remainder
      _KeepBestDirectionAnims(dataSet, command, true);
      if (command.useDesiredLookAt) _KeepBestBodyDirectionAnims(dataSet, command, true);
    }

    else if (command.desiredFunctionType == e_FunctionType_BallControl) {
      DO_VALIDATION;
      bool strict = true;
      if (CastPlayer()->AllowLastDitch()) {
        DO_VALIDATION;
        strict = false;
      }
      float allowedBaseAngle = 0.0f * pi;
      int allowedVelocitySteps = 0; // last ditch anims are always allowed > 0 velocity steps, as long as strict is false
      if (command.useDesiredLookAt) _KeepBestBodyDirectionAnims(dataSet, command, strict, allowedBaseAngle); // needed for idle outgoing velo, probably
      _KeepBestDirectionAnims(dataSet, command, strict, allowedBaseAngle, allowedVelocitySteps);
    }

    else if (command.desiredFunctionType == e_FunctionType_Trap) {
      DO_VALIDATION;

      /*
      bool haste = false;
      // doesn't work well for long anims: they may be disregarded early on as
      panicky, yet then missed when we are starting to panic because they have a
      long 'fadein' if (currentAnim.functionType != e_FunctionType_Trap) {
      DO_VALIDATION; float hasteFactor = GetHasteFactor(false); if (hasteFactor
      > 0.5f) hasteFactor = true; std::string hasteString = hasteFactor ? "YES!
      PANIC!" : "nah relax bro";
      }*/

      bool strict = true;
      if (CastPlayer()->AllowLastDitch(false) || _HighOrBouncyBall()) strict = false;
      float allowedBaseAngle = 0.3f * pi;
      int allowedVelocitySteps = 2;
      int bestBallControlQuadrantID = -1;
      _KeepBestDirectionAnims(dataSet, command, strict, allowedBaseAngle, allowedVelocitySteps, bestBallControlQuadrantID);
      if (command.useDesiredLookAt) _KeepBestBodyDirectionAnims(dataSet, command, strict, allowedBaseAngle);

      // when too unlike command's desired movement, just don't go for it (and hope for another ballcontrol/trap anim to save us later on)
      if (!_HighOrBouncyBall() && query.allowLastDitchAnims == false) {
        DO_VALIDATION;
        assert(!dataSet.empty());
        Vector3 desiredMovement = command.desiredDirection * command.desiredVelocityFloat;
        Animation *bestWeGot = anims->GetAnim(*dataSet.begin());
        Vector3 bestWeGotMovement = bestWeGot->GetOutgoingMovement().GetRotated2D(spatialState.angle);
        float currentDesiredDot = command.desiredDirection.GetDotProduct(spatialState.directionVec);

        bool allowAnim = true;

        radian angleDiff = fabs(bestWeGot->GetOutgoingDirection().GetRotated2D(spatialState.angle).GetAngle2D(command.desiredDirection));
        if (angleDiff > 0.375f * pi) {
          DO_VALIDATION;  // so we accept at least either 000 or 135 deg anims,
                          // which are two common anim types that are often
                          // available
          allowAnim = false;
        }

        Vector3 desiredBestDiff = bestWeGotMovement - desiredMovement;
        if ((desiredBestDiff.GetLength() > walkVelocity + 0.5f &&
             currentDesiredDot > 0.0f) ||
            (desiredBestDiff.GetLength() > sprintVelocity + 0.5f &&
             currentDesiredDot <= 0.0f)) {
          DO_VALIDATION;  // + margin
          allowAnim = false;
        }

        if (!allowAnim) {
          DO_VALIDATION;
          return false;
        }
      }

    }

    else if (command.desiredFunctionType == e_FunctionType_Interfere) {
      DO_VALIDATION;

      bool strict = false;
      float allowedAngle = 0.3f * pi;
      int allowedVelocitySteps = 1;
      if (command.strictMovement == e_StrictMovement_True) strict = true;

      _KeepBestDirectionAnims(dataSet, command, strict, allowedAngle, allowedVelocitySteps);
      if (command.useDesiredLookAt) _KeepBestBodyDirectionAnims(dataSet, command, strict, allowedAngle);
    }
  }

  GetContext().tracker_disabled++;
  SortByRating(dataSet, [this](int anim) { return GetPriorityRating(anim); });

  int desiredIdleLevel = 0;
  if (!match->IsInPlay()) desiredIdleLevel = 2;
  if (match->IsInSetPiece()) desiredIdleLevel = 1;
  else if ((match->GetBall()->Predict(200) - spatialState.position).GetLength() > 16.0f) desiredIdleLevel = 1;
  SetIdlePredicate(desiredIdleLevel);
  SortByRating(dataSet, [this](int anim) { return GetIdleRating(anim); });

  SetFootSimilarityPredicate(spatialState.foot);
  SortByRating(dataSet, [this](int anim) { return GetFootRating(anim); });

  if (command.desiredFunctionType != e_FunctionType_BallControl) {
    DO_VALIDATION;
    SetIncomingBodyDirectionSimilarityPredicate(spatialState.relBodyDirectionVec);
    SortByRating(dataSet, [this](int anim) { return GetIncomingBodyDirectionRating(anim); });
  }

  // moved down
  SetIncomingVelocitySimilarityPredicate(spatialState.enumVelocity);
  SortByRating(dataSet, [this](int anim) { return GetIncomingVelocityRating(anim); });

  // OLD METHOD
  if (command.useDesiredTripDirection) {
    DO_VALIDATION;
    Vector3 relDesiredTripDirection = command.desiredTripDirection.GetRotated2D(-spatialState.angle);
    SetTripDirectionSimilarityPredicate(relDesiredTripDirection);
    SortByRating(dataSet, [this](int anim) { return GetTripDirectionRating(anim); });
  }

  // OLD METHOD
  if (command.desiredFunctionType != e_FunctionType_Movement) {
    DO_VALIDATION;
    SortByRating(dataSet, [this](int anim) { return GetBaseanimRating(anim); });
  }

  if (command.desiredFunctionType == e_FunctionType_Deflect) {
    DO_VALIDATION;
    SortByRating(dataSet, [this](int anim) { return GetCatchOrDeflectRating(anim); });
  }
  GetContext().tracker_disabled--;

  int selectedAnimID = -1;
  std::vector<Vector3> positions_tmp;
  int touchFrame_tmp = -1;
  float radiusOffset_tmp = 0.0f;
  Vector3 touchPos_tmp;
  Vector3 fullActionSmuggle_tmp;
  Vector3 actionSmuggle_tmp;
  radian rotationSmuggle_tmp = 0;

  if (dataSet.size() == 0 &&
      command.desiredFunctionType == e_FunctionType_Movement) {
    DO_VALIDATION;
    dataSet.push_back(GetIdleMovementAnimID()); // do with idle anim (should not happen too often, only after weird bumps when there's for example a need for a sprint anim at an impossible body angle, after a trip of whatever)
  }

  Vector3 desiredBodyDirectionRel = Vector3(0, -1, 0);
  if (command.useDesiredLookAt) desiredBodyDirectionRel = (command.desiredLookAt - (spatialState.position + spatialState.movement * 0.1f)).GetNormalized(Vector3(0, -1, 0)).GetRotated2D(-spatialState.angle);

  if (command.desiredFunctionType == e_FunctionType_Movement ||
      command.desiredFunctionType == e_FunctionType_Trip ||
      command.desiredFunctionType == e_FunctionType_Special) {
    DO_VALIDATION;

    selectedAnimID = *dataSet.begin();
    Animation *nextAnim = anims->GetAnim(selectedAnimID);
    Vector3 desiredMovement = command.desiredDirection * command.desiredVelocityFloat;
    assert(desiredMovement.coords[2] == 0.0f);
    Vector3 physicsVector = CalculatePhysicsVector(nextAnim, command.useDesiredMovement, desiredMovement, command.useDesiredLookAt, desiredBodyDirectionRel, positions_tmp, rotationSmuggle_tmp);
  } else if (command.desiredFunctionType == e_FunctionType_BallControl) {
    DO_VALIDATION;
    if (NeedTouch(*dataSet.begin(), command)) {
      DO_VALIDATION;
      selectedAnimID = GetBestCheatableAnimID(dataSet, command.useDesiredMovement, command.desiredDirection, command.desiredVelocityFloat, command.useDesiredLookAt, desiredBodyDirectionRel, positions_tmp, touchFrame_tmp, radiusOffset_tmp, touchPos_tmp, fullActionSmuggle_tmp, actionSmuggle_tmp, rotationSmuggle_tmp, localInterruptAnim, preferPassAndShot);
    }
  } else if (command.desiredFunctionType == e_FunctionType_Trap ||
             command.desiredFunctionType == e_FunctionType_Interfere ||
             command.desiredFunctionType == e_FunctionType_Deflect) {
    DO_VALIDATION;
    selectedAnimID = GetBestCheatableAnimID(dataSet, command.useDesiredMovement, command.desiredDirection, command.desiredVelocityFloat, command.useDesiredLookAt, desiredBodyDirectionRel, positions_tmp, touchFrame_tmp, radiusOffset_tmp, touchPos_tmp, fullActionSmuggle_tmp, actionSmuggle_tmp, rotationSmuggle_tmp, localInterruptAnim, preferPassAndShot);
  } else if (command.desiredFunctionType == e_FunctionType_ShortPass ||
             command.desiredFunctionType == e_FunctionType_LongPass ||
             command.desiredFunctionType == e_FunctionType_HighPass ||
             command.desiredFunctionType == e_FunctionType_Shot) {
    DO_VALIDATION;

    selectedAnimID = GetBestCheatableAnimID(dataSet, command.useDesiredMovement, command.desiredDirection, command.desiredVelocityFloat, command.useDesiredLookAt, desiredBodyDirectionRel, positions_tmp, touchFrame_tmp, radiusOffset_tmp, touchPos_tmp, fullActionSmuggle_tmp, actionSmuggle_tmp, rotationSmuggle_tmp, localInterruptAnim);
  } else if (command.desiredFunctionType == e_FunctionType_Sliding) {
    DO_VALIDATION;
    selectedAnimID = GetBestCheatableAnimID(dataSet, command.useDesiredMovement, command.desiredDirection, command.desiredVelocityFloat, command.useDesiredLookAt, desiredBodyDirectionRel, positions_tmp, touchFrame_tmp, radiusOffset_tmp, touchPos_tmp, fullActionSmuggle_tmp, actionSmuggle_tmp, rotationSmuggle_tmp, localInterruptAnim);
    if (selectedAnimID == -1) {
      DO_VALIDATION;
      if (dataSet.size() > 0) {
        DO_VALIDATION;
        selectedAnimID = *dataSet.begin();
        Animation *nextAnim = anims->GetAnim(selectedAnimID);
        Vector3 desiredMovement = command.desiredDirection * command.desiredVelocityFloat;
        assert(desiredMovement.coords[2] == 0.0f);
        Vector3 physicsVector = CalculatePhysicsVector(nextAnim, command.useDesiredMovement, desiredMovement, command.useDesiredLookAt, desiredBodyDirectionRel, positions_tmp, rotationSmuggle_tmp);
      }
    }
  }

  // check if we really want to requeue; if the anim we dug up is actually better than the current

  if (localInterruptAnim == e_InterruptAnim_ReQueue && selectedAnimID != -1 &&
      currentAnim.positions.size() > 1 && positions_tmp.size() > 1) {
    DO_VALIDATION;

    // don't requeue to same quadrant
    if (currentAnim.functionType == command.desiredFunctionType &&

        ((FloatToEnumVelocity(currentAnim.anim->GetOutgoingVelocity()) !=
              e_Velocity_Idle &&
          currentAnim.anim->GetVariableCache().quadrant_id() ==
              anims->GetAnim(selectedAnimID)
                  ->GetVariableCache()
                  .quadrant_id()) ||
         ((FloatToEnumVelocity(currentAnim.anim->GetOutgoingVelocity()) ==
               e_Velocity_Idle &&
           FloatToEnumVelocity(
               anims->GetAnim(selectedAnimID)->GetOutgoingVelocity()) ==
               e_Velocity_Idle) &&
          fabs((ForceIntoPreferredDirectionAngle(
                    currentAnim.anim->GetOutgoingAngle()) -
                ForceIntoPreferredDirectionAngle(
                    anims->GetAnim(selectedAnimID)->GetOutgoingAngle()))) <
              0.06f * pi))) {
      DO_VALIDATION;

      selectedAnimID = -1;
    }
  }

  // make it so

  if (selectedAnimID != -1) {
    DO_VALIDATION;
    previousAnim_frameNum = currentAnim.frameNum;
    previousAnim_functionType = currentAnim.functionType;

    currentAnim.anim = anims->GetAnim(selectedAnimID);
    currentAnim.id = selectedAnimID;
    currentAnim.functionType = command.desiredFunctionType;//StringToFunctionType(currentAnim.anim->GetVariable("type"));
    currentAnim.frameNum = 0;
    currentAnim.touchFrame = touchFrame_tmp;
    currentAnim.originatingInterrupt = localInterruptAnim;
    currentAnim.touchPos = touchPos_tmp;
    currentAnim.rotationSmuggle.begin = clamp(ModulateIntoRange(-pi, pi, spatialState.relBodyAngleNonquantized - currentAnim.anim->GetIncomingBodyAngle()) * bodyRotationSmoothingFactor, -bodyRotationSmoothingMaxAngle * (currentAnim.functionType == e_FunctionType_Movement ? 1.0f : 0.5f), bodyRotationSmoothingMaxAngle * (currentAnim.functionType == e_FunctionType_Movement ? 1.0f : 0.5f));
    currentAnim.rotationSmuggle.end = rotationSmuggle_tmp;
    currentAnim.rotationSmuggleOffset = 0;
    currentAnim.actionSmuggle = actionSmuggle_tmp;
    currentAnim.actionSmuggleOffset = Vector3(0);
    currentAnim.actionSmuggleSustain = Vector3(0); // calculated below
    currentAnim.actionSmuggleSustainOffset = Vector3(0);
    currentAnim.movementSmuggle = Vector3(0); // needs to be reset here, else the previous calc is used in upcoming 'calculatemovementsmuggle'
    currentAnim.movementSmuggleOffset = Vector3(0);
    currentAnim.incomingMovement = spatialState.movement;
    currentAnim.outgoingMovement = CalculateOutgoingMovement(positions_tmp);
    currentAnim.positions.clear();
    currentAnim.positions.assign(positions_tmp.begin(), positions_tmp.end());
    currentAnim.positionOffset = Vector3(0);
    currentAnim.originatingCommand = command;
    currentAnim.movementSmuggle = CalculateMovementSmuggle(command.desiredDirection, command.desiredVelocityFloat);
    currentAnim.movementSmuggleOffset = Vector3(0);
    return true;
  }

  return false;
}

bool Humanoid::NeedTouch(int animID, const PlayerCommand &command) {
  DO_VALIDATION;

  // when idle (and desiredvelo is idle as well), don't want to touch the ball every frame

  Animation *anim = anims->GetAnim(animID);

  if (FloatToEnumVelocity(anim->GetOutgoingVelocity() != e_Velocity_Idle)) return true;
  if (command.desiredVelocityFloat > idleDribbleSwitch) return true;
  if (fabs(match->GetBall()->GetMovement().GetLength()) > 2.0f) return true;

  Vector3 animMovement = anim->GetOutgoingMovement().GetRotated2D(spatialState.angle) * 0.3f + spatialState.movement * 0.7f;

  float animVelo = animMovement.GetLength();
  animMovement.Normalize(spatialState.directionVec);
  animMovement *= spatialState.movement.GetLength() * 0.8f + animVelo * 0.2f;
  auto currentMentalImage = match->GetMentalImage(mentalImageTime);
  Vector3 ballMovement = (currentMentalImage->GetBallPrediction(250).Get2D() - currentMentalImage->GetBallPrediction(240).Get2D()) * 100;

  if (fabs(anim->GetOutgoingAngle()) > 0.125f * pi) return true;

  float distanceDeviation = (animMovement - ballMovement).GetLength();
  if (distanceDeviation >= 2.0) return true;

  float velocityDeviation = animMovement.GetLength() - ballMovement.GetLength(); // negative == ball is faster
  if (velocityDeviation < -1.4 || velocityDeviation >= 0.7) return true;

  if (FloatToEnumVelocity(anim->GetOutgoingVelocity()) != e_Velocity_Idle) {
    DO_VALIDATION;
    float angleDeviation = animMovement.GetNormalized(spatialState.directionVec).GetDotProduct(ballMovement.GetNormalized(spatialState.directionVec));
    if (angleDeviation < 0.975) return true;
  }

  return false;
}

float Humanoid::GetBodyBallDistanceAdvantage(const Animation *anim, e_FunctionType functionType, const Vector3 &animTouchMovement, const Vector3 &touchMovement, const Vector3 &incomingMovement, const Vector3 &outgoingMovement, radian outgoingAngle, /*const Vector3 &animBallToBall2D, */const Vector3 &bodyPos, const Vector3 &FFO, const Vector3 &animBallPos2D, const Vector3 &actualBallPos2D, const Vector3 &ballMovement2D, float radiusFactor, float radiusCheatDistance, float decayPow, bool debug) const {

  assert(touchMovement.coords[2] == 0.0f);
  assert(bodyPos.coords[2] == 0.0f);

  // super simplistic debug version
  //if (animBallPos2D.GetDistance(actualBallPos2D) < radiusFactor * 1.0) return 1.0f; else return 0.0f;

  float touchVelocity = touchMovement.GetLength();
  float animTouchVelocity = animTouchMovement.GetLength();
  float highestTouchVelocity = (animTouchVelocity > touchVelocity) ? animTouchVelocity : touchVelocity;

  float incomingVelocity = incomingMovement.GetLength();
  float outgoingVelocity = outgoingMovement.GetLength();
  float averageInOutVelocity = (incomingMovement + outgoingMovement).GetLength() * 0.5f;
  float highestInOutVelocity = (incomingVelocity > outgoingVelocity) ? incomingVelocity : outgoingVelocity;

  float highestVelocity = (highestTouchVelocity > highestInOutVelocity) ? highestTouchVelocity : highestInOutVelocity;

  float velocityChange = outgoingVelocity - incomingVelocity;
  float velocityChange_mps = velocityChange / (anim->GetFrameCount() * 0.01f);


  float bodyAnimBallBonus = 1.0f - curve(NormalizedClamp(((bodyPos + FFO.GetNormalized(0) * 0.1f) - animBallPos2D).GetLength(), 0.0f, 0.7f), 0.7f); // less FFO feels better
  float bodyActualBallBonus = 1.0f - curve(NormalizedClamp(((bodyPos + FFO.GetNormalized(0) * 0.1f) - actualBallPos2D).GetLength(), 0.0f, 0.7f), 0.4f);
  float velocityBonus = 1.0f - NormalizedClamp(averageInOutVelocity, idleVelocity, sprintVelocity);
  float velocityChangeBonus = 1.0f - NormalizedClamp(velocityChange_mps / 20.0f, -1.0f, 1.0f);


  float radius = radiusFactor;
  radius *= 1.0f +
            1.0f * bodyAnimBallBonus +
            0.6f * bodyActualBallBonus +
            0.8f * bodyAnimBallBonus * bodyActualBallBonus +
            0.0f * velocityChangeBonus +
            1.0f * velocityBonus;

  // more cheat for faster balls. rationale: with the current system, points in time are used as 'check if legal ball touch', while in reality, this is a continuum.
  // in other words, faster balls have an unrealistic disadvantage in this system. this tries to restore this balance. however; this widens the ball touch area, while
  // a better solution would be to actually somehow increase the number of checked points (or rather, to just check against the continuum instead of against points)
  //radius *= 0.5f + clamp((ballMovement2D - touchMovement).GetLength() * 0.1f, 0.0f, 1.5f);

  float effectiveRadiusCheatDistance = radiusCheatDistance;

  Vector3 outgoingDirection;
  if (FloatToEnumVelocity(outgoingMovement.GetLength()) == e_Velocity_Idle) {
    DO_VALIDATION;
    outgoingDirection = Vector3(0, -1, 0).GetRotated2D(outgoingAngle);
  } else {
    outgoingDirection = outgoingMovement.GetNormalized();
  }

  Vector3 behindVectorUnscaled = -(incomingMovement * 0.1f + touchMovement * 0.2f + outgoingMovement * 0.7f);
  Vector3 behindVector =
      behindVectorUnscaled.GetNormalized(0) *
      std::pow(
          NormalizedClamp(behindVectorUnscaled.GetLength(), 0, sprintVelocity),
          0.5f);

  // cornering with a more centered behindvector for 'richer' range
  float dot = Vector3(0, -1, 0).GetDotProduct(outgoingDirection);
  dot = 0.5f + clamp(dot * 0.5f + 0.5f, 0.0f, 1.0f) * 0.5f;
  behindVector *= dot;

  Vector3 animToActualBall = actualBallPos2D - animBallPos2D;

  bool deformArea = true;
  if (deformArea) {
    DO_VALIDATION;
    Vector3 straightAngleVectorUnscaled = incomingMovement;
    Vector3 straightAngleVector = straightAngleVectorUnscaled.GetNormalized(outgoingDirection);
    radian toStraightAngle = Vector3(0, -1, 0).GetAngle2D(straightAngleVector);

    // rotate animball to actualball vec into outgoing direction so we can do funky stuff with it
    animToActualBall.Rotate2D(toStraightAngle);

    // cheating to the side (lateral) (as seen from the outgoing direction vector) is harder at high velos (effectively changes cheat circle into ellipse)
    float lateralRadiusFactor =
        0.6f -
        0.3f * std::pow(NormalizedClamp(straightAngleVectorUnscaled.GetLength(),
                                        idleVelocity, sprintVelocity),
                        0.7f);
    animToActualBall.coords[0] /= lateralRadiusFactor; // coords[0] is now the lateral component
    radius *= std::pow(
        1.0f / lateralRadiusFactor,
        0.5f);  // make sure we stick with the same surface area (= pi * r ^ 2,
                // so just take the sqrt of lateralradiusfactor, which is
                // effectively a surface area multiplier)
    /*
    // brick wall: if balls are beyond animtouchpos in outgoingDirection
    territory, cut off at higher speeds and such if (animToActualBall.coords[1]
    < 0.0f) { DO_VALIDATION;
      //float brickWallDistanceFactor = 1.0f -
    NormalizedClamp(averageInOutVelocity, 0.0f, sprintVelocity);
      //float brickWallDistance = radiusFactor * brickWallDistanceFactor * 2.0f;
      //animToActualBall.coords[1] *= 1.0f + pow(averageInOutVelocity, 1.5f)
    * radiusFactor * 5.0f; animToActualBall.coords[1] *= 1.0f +
    pow(averageInOutVelocity, 1.5f) * radiusFactor * 0.4f;
    }
    */
    // rotate back and act like nothing happened
    animToActualBall.Rotate2D(-toStraightAngle);
  }

  // do some magic

  Vector3 adaptedActualBallPos2D = animBallPos2D + animToActualBall;

  float radiusCheatBehindBias = 0.6f; // how much the radiuscheat heeds behindvec
  Vector3 behindCenter = animBallPos2D + behindVector * (radius + (effectiveRadiusCheatDistance * radiusCheatBehindBias)) * cheatFactor;

  float result = 1.0f;
  float allowedRadius = (radius + effectiveRadiusCheatDistance) * cheatFactor + cheatDistanceBonus;
  if (adaptedActualBallPos2D.GetDistance(behindCenter) > allowedRadius) {
    DO_VALIDATION;
    result = 0.0f;
  }

  return result;
}

signed int Humanoid::GetBestCheatableAnimID(const DataSet &sortedDataSet, bool useDesiredMovement, const Vector3 &desiredDirection, float desiredVelocityFloat, bool useDesiredBodyDirection, const Vector3 &desiredBodyDirectionRel, std::vector<Vector3> &positions_ret, int &animTouchFrame_ret, float &radiusOffset_ret, Vector3 &touchPos_ret, Vector3 &fullActionSmuggle_ret, Vector3 &actionSmuggle_ret, radian &rotationSmuggle_ret, e_InterruptAnim localInterruptAnim, bool preferPassAndShot) const {

  // never allow touchanims when someone else is holding the ball in his/her hands
  if (match->GetBallRetainer() != 0 && match->GetBallRetainer() != player) return -1;

  Vector3 incomingMovement = spatialState.movement.GetRotated2D(-spatialState.angle);

  signed int bestAnimID = -1;
  Vector3 bestActionSmuggleVec2D;
  Vector3 bestTouchMovementAbs;

  DataSet::const_iterator iter = sortedDataSet.begin();

  Vector3 desiredMovement = desiredDirection * desiredVelocityFloat;

  float playerHeight = player->GetPlayerData()->GetHeight();

  e_FunctionType functionType =
      StringToFunctionType(anims->GetAnim(*iter)->GetAnimType());

  radian rotationSmuggle_ret_tmp = 0;
  radian predictedAngle = 0;
  Vector3 adaptedOutgoingMovement;

  Vector3 dud;

  bool found = false;
  while (iter != sortedDataSet.end() && found == false) {
    DO_VALIDATION;

    Animation *anim = anims->GetAnim(*iter);
    bool isBase = anim->GetVariableCache().baseanim();

    const std::vector<Vector3> &origPositionCache = match->GetAnimPositionCache(anim);

    Vector3 physicsVector = CalculatePhysicsVector(anim, useDesiredMovement, desiredMovement, useDesiredBodyDirection, desiredBodyDirectionRel, positions_ret, rotationSmuggle_ret_tmp);

    // anim space!
    predictedAngle = anim->GetOutgoingAngle() + rotationSmuggle_ret_tmp;
    predictedAngle = ModulateIntoRange(-pi, pi, predictedAngle);

    // iterate all possible touches of this anim
    int touchNum = 0;
    Vector3 animBallPos;
    int animTouchFrame = 0;

    Quaternion animBodyRot;
    Vector3 animBodyPos;
    Vector3 bodyPos;
    Vector3 prevBodyPos;

    Vector3 outgoingMovement = CalculateOutgoingMovement(positions_ret).GetRotated2D(-spatialState.angle);
    adaptedOutgoingMovement = outgoingMovement; // may be changed into touchMovement later on, when an anim is found

    int frameCount = anim->GetEffectiveFrameCount();

    std::shared_ptr<FootballAnimationExtension> footballExtension = std::static_pointer_cast<FootballAnimationExtension>(anim->GetExtension("football"));

    int totalTouches = footballExtension->GetTouchCount();
#ifdef WIN32
    std::vector<int> touchIDs(totalTouches);
#else
    int touchIDs[totalTouches];
#endif
    int count = 0;

    int defaultTouchFrame = anim->GetVariableCache().touchframe();
    assert(defaultTouchFrame >= 0 && defaultTouchFrame < frameCount);

    // first the middle one down to the first
    for (int i = totalTouches / 2; i > -1; i--) {
      DO_VALIDATION;
      touchIDs[count] = i;
      count++;
    }
    // then the 1-after-middle one and upwards
    for (int i = totalTouches / 2 + 1; i < totalTouches; i++) {
      DO_VALIDATION;
      touchIDs[count] = i;
      count++;
    }

    while (touchNum < totalTouches && found == false) {
      DO_VALIDATION;

      bool exists = footballExtension->GetTouch(touchIDs[touchNum], animBallPos, animTouchFrame);
      assert(exists);

      // out of bounds?
      if (match->GetBallRetainer() != player) {
        DO_VALIDATION;
        Vector3 absBallPos = match->GetBall()->Predict(animTouchFrame * 10);
        if (fabs(absBallPos.coords[0]) > pitchHalfW + lineHalfW + 0.11f ||
            fabs(absBallPos.coords[1]) > pitchHalfH + lineHalfW + 0.11f) {
          DO_VALIDATION;
          touchNum++;
          continue;
        }
      }

      Vector3 touchMovement = CalculateMovementAtFrame(positions_ret, animTouchFrame).GetRotated2D(-spatialState.angle);
      Vector3 animTouchMovement = CalculateMovementAtFrame(origPositionCache, animTouchFrame);// already anim space so no: .GetRotated2D(-spatialState.angle);

      Vector3 ballPos, ballMovement;
      auto mentalImage = match->GetMentalImage(mentalImageTime);
      ballPos = mentalImage->GetBallPrediction(animTouchFrame * 10);
      ballMovement = (mentalImage->GetBallPrediction(animTouchFrame * 10 + 10) - mentalImage->GetBallPrediction(animTouchFrame * 10)) * 100.0f;
      ballPos = (ballPos - spatialState.position).GetRotated2D(-spatialState.angle);
      ballMovement = ballMovement.GetRotated2D(-spatialState.angle);

      bodyPos = positions_ret.at(animTouchFrame).GetRotated2D(-spatialState.angle);
      bodyPos.coords[2] = 0;

      anim->GetKeyFrame(BodyPart::player, animTouchFrame, animBodyRot, animBodyPos);

      real x, y, z;
      animBodyRot.GetAngles(x, y, z);

      float animBallHeight = animBallPos.coords[2];
      if (allowPreTouchRotationSmuggle) {
        DO_VALIDATION;
        animBallPos = (animBallPos - animBodyPos).GetRotated2D(rotationSmuggle_ret_tmp * ((float)animTouchFrame / (float)frameCount)) + positions_ret.at(animTouchFrame).GetRotated2D(-spatialState.angle);
      } else {
        animBallPos = (animBallPos - animBodyPos) + positions_ret.at(animTouchFrame).GetRotated2D(-spatialState.angle);
      }
      animBallPos.coords[2] = animBallHeight * (playerHeight / defaultPlayerHeight);


      // now pick the ballPos from the previous 9ms that is closest to animBallPos. this is to emulate a continuous 'close enough?'-check instead of a 'single moment' check.
      if (useContinuousBallCheck) {
        DO_VALIDATION;
        Line ballLine(ballPos - ballMovement * 0.006f, ballPos + ballMovement * 0.003f);
        float u = clamp(ballLine.GetClosestToPoint(animBallPos), 0.0f, 1.0f);
        ballPos = ballLine.GetVertex(0) + (ballLine.GetVertex(1) - ballLine.GetVertex(0)) * u;
      }

      Vector3 actionSmuggleVec3D = ballPos - animBallPos;
      Vector3 actionSmuggleVec2D = actionSmuggleVec3D.Get2D();


      // ball height

      float ballDistanceZ = fabs(actionSmuggleVec3D.coords[2]);

      ballDistanceZ *= 1.0f - clamp((animBallPos.coords[2] - 0.11) * 0.3f, 0.0f, 0.2f); // higher balls == cheat more Z (else we would have to make 100000000 anims for high balls on different heights)
      ballDistanceZ *= 1.0f - clamp((ballPos.coords[2] - 0.11) * 0.4f, 0.0f, 0.3f);
      // enforce maximum height though
      if (ballPos.coords[2] > 1.8f && ballPos.coords[2] > animBallPos.coords[2] + 0.12f) ballDistanceZ *= 2.0f;
      if (ballPos.coords[2] > 2.6f && ballPos.coords[2] > animBallPos.coords[2] + 0.08f) ballDistanceZ *= 20.0f;
      if (functionType == e_FunctionType_Deflect) ballDistanceZ *= 0.8f;
      if (match->GetBallRetainer() == player) ballDistanceZ = 0.0f;

      if (ballPos.coords[2] < 0.5f && isBase) ballDistanceZ = std::max(ballDistanceZ - 0.15f, 0.0f); // low balls should be doable with ground level anims, doesn't look that bad :P

      // Touchline: hardly a cross was ever met in the air. He jumps or stoops a little further for it
      const bool inTheAir = functionType == e_FunctionType_Shot && ballPos.coords[2] > 0.6f && animBallPos.coords[2] > 0.6f && match->IsInPlay();
      if (inTheAir) ballDistanceZ *= 0.5f;

      if (ballDistanceZ < 0.22f) {
        DO_VALIDATION;

        // default touch can be 'cheated' towards best, has biggest 'radius'
        float touchFrameAwkwardness = NormalizedClamp(abs(defaultTouchFrame - animTouchFrame), 0.0f, 4.0f);
        touchFrameAwkwardness = std::pow(touchFrameAwkwardness, 2.0f) * 0.5f;

        /* todo: check if this is a possibility in some form
              // add this to desired cheatvec to get more of a flowing feeling to it
              Vector3 flowVector = spatialState.movement - match->GetBall()->GetMovement().Get2D();// - anims->GetAnim(*iter)->GetOutgoingMovement().GetRotated2D(spatialState.angle) * 2.0;
              flowVector.Rotate2D(-spatialState.angle);
              actionSmuggleVec2D += (flowVector).GetNormalized(0) * 0.3f;
        */

        float touchFrameFactor = animTouchFrame / 24.0f; // makes it 0.5 around the 'average touchframe' (educated guess average)
        touchFrameFactor = std::pow(
            touchFrameFactor,
            0.7f);  // advantage for anims that touch the ball earlier.
                    // rationale: more cheating, sure, but for a shorter period
        // even steeper falloff after 1.0
        if (touchFrameFactor > 1.0f) touchFrameFactor = 1.0f + ((touchFrameFactor - 1.0f) * 0.5f);

        float decayPow = 1.0f;
        float radiusCheatOffset = 0.0f;
        float radiusFactor = 0.3f * (1.0f - touchFrameAwkwardness);

        if (functionType == e_FunctionType_Deflect) {
          DO_VALIDATION;
          radiusFactor *= 1.8f;
          radiusCheatOffset += 0.4f;
        }

        if (functionType == e_FunctionType_Sliding) {
          DO_VALIDATION;
          radiusFactor *= 0.2f;
          radiusCheatOffset = 0.0f;
        }  // prefer sliding without ball touch
        if (functionType == e_FunctionType_Interfere) {
          DO_VALIDATION;
          // Touchline: was 1.4 and 0.2. The ball is passed on sooner now, so a foot gets in sooner too
          radiusFactor *= 1.9f;
          radiusCheatOffset += 0.58f;
        }

        if (functionType == e_FunctionType_ShortPass) {
          DO_VALIDATION;
          radiusFactor *= 1.3f;
          radiusCheatOffset += 0.15f;
        }
        if (functionType == e_FunctionType_LongPass) {
          DO_VALIDATION;
          radiusFactor *= 1.3f;
          radiusCheatOffset += 0.15f;
        }
        if (functionType == e_FunctionType_HighPass) {
          DO_VALIDATION;
          radiusFactor *= 1.3f;
          radiusCheatOffset += 0.15f;
        }
        if (functionType == e_FunctionType_Shot) {
          DO_VALIDATION;
          radiusFactor *= 1.3f;
          radiusCheatOffset += 0.15f;
          if (inTheAir) radiusCheatOffset += 0.2f;
        }

        if ((functionType == e_FunctionType_Trap ||
             functionType == e_FunctionType_BallControl) &&
            preferPassAndShot == true) {
          DO_VALIDATION;
          radiusFactor *= 0.3f;
        }

        radiusCheatOffset *= (1.0f - touchFrameAwkwardness);

        float touchVelo = touchMovement.GetLength();

        Vector3 FFO = GetFrontOfFootOffsetRel(touchVelo, z, ballPos.coords[2]);
        if (FloatToEnumVelocity(touchVelo) == e_Velocity_Idle) {
          DO_VALIDATION;
          //FFO.Rotate2D(z); // always towards y = -1, right? (hmmm not really)
        } else {
          FFO.Rotate2D(FixAngle(touchMovement.GetNormalized(Vector3(0, -1, 0)).GetAngle2D()));
        }
        // just touched ball
        // Touchline: a person's pass or shot does not have to wait that long for the next touch
        const bool personsKick = CastPlayer()->ExternalControllerActive() && match->IsInPlay() && !match->IsInSetPiece() &&
                                 (functionType == e_FunctionType_ShortPass || functionType == e_FunctionType_LongPass ||
                                  functionType == e_FunctionType_HighPass || functionType == e_FunctionType_Shot);
        float lastTouchBias = curve(player->GetLastTouchBias(personsKick ? 250 : 600, match->GetActualTime_ms() + animTouchFrame * 10), 1.0f);
        if (lastTouchBias > 0.0f) {
          DO_VALIDATION;
          float factor = 1.0f - lastTouchBias * 0.97f * (1.0f - player->GetStat(technical_ballcontrol) * 0.1f);
          radiusFactor *= factor;
          radiusCheatOffset *= factor;
        }

        bool debug = false;

        float touchFramedRadiusFactor = radiusFactor * touchFrameFactor;
        float bodyBallDistanceAdvantage = GetBodyBallDistanceAdvantage(anim, functionType, animTouchMovement, touchMovement, incomingMovement, adaptedOutgoingMovement, predictedAngle, bodyPos, FFO, animBallPos.Get2D(), ballPos.Get2D(), ballMovement.Get2D(), touchFramedRadiusFactor, radiusCheatOffset, 1.0f, debug);

        if (bodyBallDistanceAdvantage >= 1.0f ||
            match->GetBallRetainer() == player) {
          DO_VALIDATION;
          found = true;

          bestAnimID = (signed int)*iter;
          bestActionSmuggleVec2D = actionSmuggleVec2D;
          bestTouchMovementAbs = touchMovement.GetRotated2D(spatialState.angle);
          animTouchFrame_ret = animTouchFrame;
          radiusOffset_ret = 1000.0f;//radiusOffset; todo? is this still in use?
        }
      }
      touchNum++;
    }
    iter++;
  }

  if (found) {
    DO_VALIDATION;
    auto currentMentalImage = match->GetMentalImage(mentalImageTime);
    touchPos_ret = currentMentalImage->GetBallPrediction(animTouchFrame_ret * 10);

    fullActionSmuggle_ret = bestActionSmuggleVec2D.GetRotated2D(spatialState.angle);
    actionSmuggle_ret = fullActionSmuggle_ret;

    if (forceFullActionSmuggleDiscard) {
      DO_VALIDATION;

      actionSmuggle_ret = 0;

    } else if (enableActionSmuggleDiscard) {
      DO_VALIDATION;

      // cheat discard distance (don't show some amount of cheat, like, a cheat-cheat :D CHEATCEPTION)
      float smuggleDistance = actionSmuggle_ret.GetLength();
      float adaptedCheatDiscardDistanceMultiplier = cheatDiscardDistanceMultiplier;
      if (functionType != e_FunctionType_BallControl) adaptedCheatDiscardDistanceMultiplier *= 0.8f;
      if (touchPos_ret.coords[2] > 0.5f) adaptedCheatDiscardDistanceMultiplier *= 0.7f;
      if (touchPos_ret.coords[2] > 1.0f) adaptedCheatDiscardDistanceMultiplier *= 0.7f;
      float cheatDiscardDistanceBonus = 0.0f;
      if (functionType == e_FunctionType_Interfere) cheatDiscardDistanceBonus += 0.1f; // don't break flow


      // smuggle, in this context, is how much we will move to the ball after the physics have been accounted for.
      // this is so it seems like we actually touch the ball. we can discard this smuggle somewhat though to make the physics look better.
      // it always is a trade-off between visually touching the ball and visually moving 'correctly', physics-wise.

      // method 1: always discard a part of the smuggle distance
      smuggleDistance = clamp(smuggleDistance - (cheatDiscardDistance + cheatDiscardDistanceBonus), 0.0f, 100.0);
      smuggleDistance *= 1.0f - adaptedCheatDiscardDistanceMultiplier;

      smuggleDistance = std::min(smuggleDistance, actionSmuggle_ret.GetLength() - maxSmuggleDiscardDistance);

/* deprecated
      // method 2: force maximum smuggle - discard the rest
      float smuggleDistanceMPS = smuggleDistance / (animTouchFrame_ret / 100.0f);
      float maximumSmuggleMPSFactor = 1.0;
      if (functionType == e_FunctionType_Sliding) maximumSmuggleMPSFactor *= 4.0f;
      if (functionType == e_FunctionType_Deflect) maximumSmuggleMPSFactor *= 3.0f;
      //smuggleDistanceMPS = clamp(smuggleDistanceMPS, 0.0f, maximumSmuggleMPS * (1.0f / adaptedCheatDiscardDistanceMultiplier) * maximumSmuggleMPSFactor);
      smuggleDistanceMPS = clamp(smuggleDistanceMPS, 0.0f, maximumSmuggleMPS * maximumSmuggleMPSFactor);
      smuggleDistance = smuggleDistanceMPS * (animTouchFrame_ret / 100.0f);
*/

      if (match->GetBallRetainer() == player) smuggleDistance = 0.0f;
      actionSmuggle_ret = actionSmuggle_ret.GetNormalized(0) * smuggleDistance;


      // lose forward-facing part of smuggle

      if (discardForwardSmuggle || discardSidewaysSmuggle) {
        DO_VALIDATION;

        radian toStraightAngle = spatialState.angle + predictedAngle;
        actionSmuggle_ret.Rotate2D(-toStraightAngle);

        if (discardForwardSmuggle) {
          DO_VALIDATION;
          float shortenForwardDistance = 0.02f;
          float allowForwardDistance =
              0.25f *
              (1.0f -
               std::pow(NormalizedClamp(adaptedOutgoingMovement.GetLength(),
                                        idleVelocity, sprintVelocity - 2.0f),
                        0.6f)) *
              (animTouchFrame_ret * 0.1f);
          if (functionType != e_FunctionType_BallControl && functionType != e_FunctionType_Trap) allowForwardDistance += 0.1f; // allow pass/shot/intefere anims and such to smuggle forwards more, since their follow-up-movement doesn't matter that much
          if (actionSmuggle_ret.coords[1] < 0.0f) actionSmuggle_ret.coords[1] = clamp(actionSmuggle_ret.coords[1] + shortenForwardDistance, -allowForwardDistance, 0.0f);
        }
        if (discardSidewaysSmuggle) {
          DO_VALIDATION;
          actionSmuggle_ret.coords[0] *= 0.7f;
        }

        actionSmuggle_ret.Rotate2D(toStraightAngle);
      }

      // less chaos in micro battles
      actionSmuggle_ret *= 0.7f + 0.3f * NormalizedClamp(CastPlayer()->GetClosestOpponentDistance(), 0.6f, 1.2f);
    }

    assert(actionSmuggle_ret.coords[2] == 0.0f);
  }

  rotationSmuggle_ret = rotationSmuggle_ret_tmp;

  return bestAnimID;
}

Vector3 Humanoid::CalculateMovementSmuggle(const Vector3 &desiredDirection,
                                           float desiredVelocityFloat) {
  DO_VALIDATION;

  if (!enableMovementSmuggle) return Vector3(0);

  if (team->GetDesignatedTeamPossessionPlayer() != player || match->GetDesignatedPossessionPlayer() != player ||
      currentAnim.touchFrame != -1 || (currentAnim.functionType == e_FunctionType_Trip && currentAnim.anim->GetVariable("triptype").compare("1") != 0) || currentAnim.anim->GetVariableCache().incoming_special_state().compare("") != 0 || currentAnim.anim->GetVariableCache().outgoing_special_state().compare("") != 0 ||
      !match->IsInPlay() || match->IsInSetPiece() || match->GetBallRetainer() != 0) return Vector3(0);


  Vector3 toDesired;


  // various stuff needed by all

  unsigned int timeToBall_ms = CastPlayer()->GetTimeNeededToGetToBall_ms();
  if (CastPlayer()->GetDesiredTimeToBall_ms() > (signed int)timeToBall_ms) {
    DO_VALIDATION;
    timeToBall_ms = CastPlayer()->GetDesiredTimeToBall_ms();
  }
  unsigned int animTime_ms = currentAnim.anim->GetFrameCount() * 10;
  unsigned int futureTime_ms = std::max(animTime_ms + defaultTouchOffset_ms, timeToBall_ms);


  Vector3 predictedOutgoingMovement = CalculateOutgoingMovement(currentAnim.positions);
  Vector3 predictedPos;
  radian predictedAngle;
  CalculatePredictedSituation(predictedPos, predictedAngle);
  Vector3 ballPos = match->GetMentalImage(mentalImageTime)->GetBallPrediction(futureTime_ms);
  float ballHeight = ballPos.coords[2];
  Vector3 ffo = GetFrontOfFootOffsetRel(predictedOutgoingMovement.GetLength(), currentAnim.anim->GetOutgoingBodyAngle(), ballHeight).GetRotated2D(predictedAngle);
  Vector3 desiredBallPos = predictedPos + ffo;

  if (!CastPlayer()->HasPossession()) {
    DO_VALIDATION;

    // macro effect: consider a line going in the ball movement direction. consider the spot we want the ball at (in front of us) after this movement anim.
    // now calculate the shortest line between that line and that point. now move over that line from the point towards the line somewhat

    Line ballMovementLine;
    ballMovementLine.SetVertex(0, match->GetMentalImage(mentalImageTime)->GetBallPrediction(0).Get2D());
    ballMovementLine.SetVertex(1, match->GetMentalImage(mentalImageTime)->GetBallPrediction(futureTime_ms).Get2D());
    if (ballMovementLine.GetLength() < 0.5f) return Vector3(0); // ball is slow or very close


    float u = ballMovementLine.GetClosestToPoint(desiredBallPos);
    Vector3 closestBallPos = ballMovementLine.GetVertex(0) + (ballMovementLine.GetVertex(1) - ballMovementLine.GetVertex(0)) * u;

    toDesired = closestBallPos - desiredBallPos;

  } else {  // if HasPossession

    toDesired = ballPos.Get2D() - desiredBallPos;
  }

  unsigned int maxEffectTimeTreshold_ms = 250 + defaultTouchOffset_ms; // if the ball is this much longer 'farther away' than feasible, rather postpone effect until next anim (else we may overrun)
  if (FloatToEnumVelocity(currentAnim.anim->GetOutgoingVelocity()) == e_Velocity_Idle) maxEffectTimeTreshold_ms = 2000; // no danger of overrunning
  float maxEffectVelocity = dribbleWalkSwitch;
  float maxSmuggleMPS = 1.6f;

  if (futureTime_ms - (animTime_ms + defaultTouchOffset_ms) > maxEffectTimeTreshold_ms) return Vector3(0);

  Vector3 toDesiredMovement = toDesired / (animTime_ms * 0.001f);
  Vector3 resultingMovement = predictedOutgoingMovement + toDesiredMovement;
  float predictedVelocity = predictedOutgoingMovement.GetLength();
  float resultingVelocity = resultingMovement.GetLength();
  if (resultingVelocity > predictedVelocity && resultingVelocity > maxEffectVelocity) return Vector3(0);

  toDesired.NormalizeMax(maxSmuggleMPS * (currentAnim.anim->GetEffectiveFrameCount() * 0.01f));

  //SetGreenDebugPilon(predictedPos);

  float removeDistance = 0.06f; // remove part of the smuggle (allow staying this far away from ideal spot)
  toDesired = toDesired.GetNormalized(0) * std::max(0.0f, toDesired.GetLength() - removeDistance);
  return toDesired;
}

Vector3 Humanoid::GetBestPossibleTouch(const Vector3 &desiredTouch,
                                       e_FunctionType functionType) {
  DO_VALIDATION;
  constexpr float maxPowerShortPass = 30.0f;
  constexpr float maxPowerHighPass  = 42.0f;
  float maxPowerBase = maxPowerShortPass;
  if (functionType == e_FunctionType_HighPass) maxPowerBase = maxPowerHighPass;

  Vector3 resultTouch = desiredTouch;

  // fetch vars

  float maxPowerFactor = atof(currentAnim.anim->GetVariable("touch_maxpowerfactor").c_str());
  if (maxPowerFactor == 0.0f) maxPowerFactor = 1.0f;
  maxPowerFactor = maxPowerFactor * 0.7f + 0.3f;


  // clamp to maximum possible power (from anim vars)

  float maxPower = maxPowerBase * maxPowerFactor * (1.0f - clamp(decayingPositionOffset.GetLength() * 2.5f, 0.0f, 0.25f));
  maxPower += match->GetBall()->GetMovement().GetLength() * 0.5f; // can use some of current ballmomentum
  if (resultTouch.GetLength() > maxPower) {
    DO_VALIDATION;
    float missingPower = resultTouch.GetLength() - maxPower;
    resultTouch = resultTouch.GetNormalized(0) * maxPower;
    resultTouch.coords[2] += clamp(missingPower, 0.0f, 10.0f) * 0.25f;
  }

  // difficulty

  float difficultyFactor = atof(currentAnim.anim->GetVariable("touch_difficultyfactor").c_str());

  // apply stats
  if (functionType == e_FunctionType_ShortPass ||
      functionType == e_FunctionType_LongPass) difficultyFactor *= (1.0f - CastPlayer()->GetStat(technical_shortpass) * 0.5f);
  if (functionType == e_FunctionType_HighPass) difficultyFactor *= (1.0f - CastPlayer()->GetStat(technical_highpass)  * 0.5f);

  float distanceFactor = 0.0f;
  float heightFactor = 0.0f;
  float ballMovementFactor = 0.0f;
  GetDifficultyFactors(match, CastPlayer(), decayingPositionOffset, distanceFactor, heightFactor, ballMovementFactor);

  // difficult balls may go into a more random orientation, or, if the anim has a default outgoing direction, it may converge towards that (since it is the easiest direction for that anim)
  radian randomRotation = 0.0f;
  randomRotation = distanceFactor * 0.15f + heightFactor * 0.15f + ballMovementFactor * 0.3f + difficultyFactor * 0.5f;
  if (CastPlayer()->ExternalControllerActive() && match->IsInPlay() && !match->IsInSetPiece() &&  // Touchline: a person's pass goes where it was meant to
      (functionType == e_FunctionType_ShortPass || functionType == e_FunctionType_LongPass)) {
    randomRotation *= 0.35f;
    difficultyFactor *= 0.5f;
    ballMovementFactor *= 0.5f;
  }
  Vector3 animBallDirection = GetVectorFromString(currentAnim.anim->GetVariable("balldirection")).GetRotated2D(startAngle + currentAnim.rotationSmuggleOffset);
  if (animBallDirection.GetLength() > 0.01f) {
    DO_VALIDATION;
    float bias = clamp(randomRotation * 1.5f, 0.0f, 1.0f);
    Vector3 nativeTouch = animBallDirection.GetNormalized(resultTouch).Get2D() * resultTouch.GetLength() + resultTouch * Vector3(0, 0, 1);
    resultTouch = resultTouch * (1.0f - bias) + nativeTouch * bias;
  } else {
    radian rotation =
        boostrandom(-0.5f * pi, 0.5f * pi) * std::min((real) randomRotation, 0.5f);
    resultTouch.Rotate2D(rotation);
  }

  // ball far away == less power
  resultTouch *= 1.0f - distanceFactor * 0.3f;
  resultTouch.coords[2] += distanceFactor * 1.5f; // try to correct (add power) by playing higher ball (== less ground friction)

  resultTouch.coords[2] += match->GetBall()->GetMovement().coords[2] * heightFactor * 0.5f +
                           heightFactor * 1.0f;

  resultTouch = resultTouch * (1.0f - ballMovementFactor) +
                match->GetBall()->GetMovement() * ballMovementFactor;

  resultTouch.coords[2] += difficultyFactor * 5.0f * boostrandom(0.2f, 1.0f);

  return resultTouch;
}
