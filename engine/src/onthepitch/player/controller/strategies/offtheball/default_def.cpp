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

#include "../strategy.hpp"
#include "default_def.hpp"
#include <cmath>

// Touchline: an attack down the wing brings the full back of that side with it.
// He goes round the outside of the man on the ball, or inside him when he hugs
// the line, and stays up while the attack lasts. Only with enough men behind the ball
static bool Overlap(ElizaController *controller, Vector3 &place) {
  Player *man = static_cast<Player*>(controller->GetPlayer());
  Match *match = controller->GetMatch();
  Team *team = controller->GetTeam();
  const e_PlayerRole role = man->GetFormationEntry().role;
  if (role != e_PlayerRole_LB && role != e_PlayerRole_RB) return false;
  const float home = man->GetFormationEntry().position.coords[0];
  if (home < -0.97f) return false;  // told to fall back
  const float early = home > -0.77f ? 9.0f : 0.0f;  // told to overlap
  const float forward = -team->GetDynamicSide();
  const Vector3 here = man->GetPosition();
  const Vector3 ball = match->GetBall()->Predict(300).Get2D();
  if (controller->GetFadingTeamPossessionAmount() < 1.05f || ball.coords[0] * forward < -14.0f - early) {
    man->overlapUntil_ms = 0;
    return false;
  }
  const bool up = man->overlapUntil_ms > match->GetActualTime_ms();
  if (ball.coords[0] * forward > (up ? -8.0f : -3.0f) - early && ball.coords[1] * here.coords[1] > 0.0f && fabs(here.coords[1]) > 8.0f &&
      fabs(ball.coords[1]) > (up ? 6.0f : 11.0f) && controller->GetFadingTeamPossessionAmount() > 1.2f) {
    int cover = 0;
    std::vector<Player*> mates;
    team->GetActivePlayers(mates);
    for (Player *mate : mates)
      if (mate != man && mate->GetFormationEntry().role != e_PlayerRole_GK && mate->GetPosition().coords[0] * forward < ball.coords[0] * forward - 4.0f) cover++;
    if (cover >= 3) man->overlapUntil_ms = match->GetActualTime_ms() + 2200;
  }
  if (man->overlapUntil_ms <= match->GetActualTime_ms()) return false;
  const float side = here.coords[1] > 0.0f ? 1.0f : -1.0f;
  const float wide = fabs(ball.coords[1]) > pitchHalfH - 8.0f ? fabs(ball.coords[1]) - 9.0f : pitchHalfH - 4.0f;
  const float line = AI_GetOffsideLine(match, match->GetMentalImage(0), abs(team->GetID() - 1)) * forward;
  const float deep = std::min(std::min(ball.coords[0] * forward + 9.0f, std::max(line, ball.coords[0] * forward) - 0.8f), pitchHalfW - 7.0f);
  place = Vector3(deep * forward, wide * side, 0);
  return true;
}

void DefaultDefenseStrategy::RequestInput(ElizaController *controller,
                                          const MentalImage *mentalImage,
                                          Vector3 &direction, float &velocity) {
  DO_VALIDATION;

  bool offensiveComponents = true;
  bool defensiveComponents = true;
  bool laziness = true;
  Vector3 desiredPosition_static = controller->GetTeam()->GetController()->GetAdaptedFormationPosition(static_cast<Player*>(controller->GetPlayer()), false);
  Vector3 desiredPosition_dynamic = controller->GetTeam()->GetController()->GetAdaptedFormationPosition(static_cast<Player*>(controller->GetPlayer()), true);
  float actionDistance = NormalizedClamp(controller->GetPlayer()->GetPosition().GetDistance(controller->GetMatch()->GetDesignatedPossessionPlayer()->GetPosition()), 15.0f, 20.0f);
  float staticPositionBias = curve(1.0f * actionDistance, 1.0f); // lower values = swap position with other players' formation positions more easily
  Vector3 desiredPosition = desiredPosition_static * staticPositionBias + desiredPosition_dynamic * (1.0f - staticPositionBias);

  if (offensiveComponents) {
    DO_VALIDATION;
    // support position
    float attackBias = NormalizedClamp((controller->GetFadingTeamPossessionAmount() - 0.5f) * 1.0f, 0.2f, 0.9f);
    Vector3 supportPosition = controller->GetSupportPosition_ForceField(mentalImage, desiredPosition);
    desiredPosition = desiredPosition * (1.0f - attackBias) + supportPosition * attackBias;
  }

  if (defensiveComponents) {
    DO_VALIDATION;

    float mindset = AI_GetMindSet(static_cast<Player*>(controller->GetPlayer())->GetDynamicFormationEntry().role);
    controller->AddDefensiveComponent(
        desiredPosition,
        std::pow(
            clamp(1.9f - mindset - controller->GetFadingTeamPossessionAmount(),
                  0.0f, 1.0f),
            0.7f));

    // offside trap (used to be applied before AddDefensiveComponent)
    controller->GetTeam()->GetController()->ApplyOffsideTrap(desiredPosition);
  }

  Vector3 place;
  const bool overlap = Overlap(controller, place);
  if (overlap) desiredPosition = place;
  controller->KeepApart(desiredPosition);
  direction = (desiredPosition - controller->GetPlayer()->GetPosition()).GetNormalized(controller->GetPlayer()->GetDirectionVec());
  float desiredVelocity = (desiredPosition - controller->GetPlayer()->GetPosition()).GetLength() * distanceToVelocityMultiplier;

  // laziness
  if (laziness && !overlap) desiredVelocity = controller->GetLazyVelocity(desiredVelocity);

  desiredVelocity = clamp(desiredVelocity, 0, sprintVelocity);

  velocity = desiredVelocity;
}
