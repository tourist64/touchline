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

// written by bastiaan konings schuiling 2008 - 2014
// this work is public domain. the code is undocumented, scruffy, untested, and should generally not be used for anything important.
// i do not offer support, so don't ask. to be used for inspiration :)

#include "animation.hpp"

#include "../base/utils.hpp"

#include <stdio.h>

#include <array>
#include <cmath>

#include "animationextensions/footballanimationextension.hpp"

namespace blunted {

e_FunctionType StringToFunctionType(e_DefString fun) {
  DO_VALIDATION;
  if (fun == e_DefString_Movement) return e_FunctionType_Movement;
  if (fun == e_DefString_BallControl) return e_FunctionType_BallControl;
  if (fun == e_DefString_Trap) return e_FunctionType_Trap;
  if (fun == e_DefString_ShortPass) return e_FunctionType_ShortPass;
  if (fun == e_DefString_LongPass) return e_FunctionType_LongPass;
  if (fun == e_DefString_HighPass) return e_FunctionType_HighPass;
  if (fun == e_DefString_Shot) return e_FunctionType_Shot;
  if (fun == e_DefString_Deflect) return e_FunctionType_Deflect;
  if (fun == e_DefString_Catch) return e_FunctionType_Catch;
  if (fun == e_DefString_Interfere) return e_FunctionType_Interfere;
  if (fun == e_DefString_Trip) return e_FunctionType_Trip;
  if (fun == e_DefString_Sliding) return e_FunctionType_Sliding;
  if (fun == e_DefString_Special) return e_FunctionType_Special;
  return e_FunctionType_None;
}


radian FixAngle(radian angle, bool modulateIntoRange = true) {
  DO_VALIDATION;
  // convert engine angle into football angle (different base orientation:
  // 'down' on y instead of 'right' on x)
  radian newAngle = angle;
  newAngle += 0.5 * pi;
  if (modulateIntoRange) newAngle = ModulateIntoRange(-pi, pi, newAngle);
  return newAngle;
}

Animation::Animation() {
  DO_VALIDATION;
  frameCount = 0;
  // all humanoid movies are supposed to have a moving right foot at first
  // (unless mirrored)
  currentFoot = e_Foot_Right;

  DirtyCache();
}

Animation::Animation(const Animation &src) {
  DO_VALIDATION;
  int animSize = src.nodeAnimations.size();
  for (int i = 0; i < animSize; i++) {
    DO_VALIDATION;
    nodeAnimations.push_back(new NodeAnimation(*src.nodeAnimations[i]));
  }

  frameCount = src.frameCount;
  name = src.name;

  // attention! shallow copy!
  extensions = src.extensions;

  std::shared_ptr<XMLTree> tmpCustomData(new XMLTree(*src.customData));
  customData = tmpCustomData;

  variableCache = src.variableCache;
  currentFoot = src.currentFoot;

  cache_translation_dirty = src.cache_translation_dirty;
  cache_translation = src.cache_translation;
  cache_incomingMovement_dirty = src.cache_incomingMovement_dirty;
  cache_incomingMovement = src.cache_incomingMovement;
  cache_incomingVelocity_dirty = src.cache_incomingVelocity_dirty;
  cache_incomingVelocity = src.cache_incomingVelocity;
  cache_outgoingDirection_dirty = src.cache_outgoingDirection_dirty;
  cache_outgoingDirection = src.cache_outgoingDirection;
  cache_outgoingMovement_dirty = src.cache_outgoingMovement_dirty;
  cache_outgoingMovement = src.cache_outgoingMovement;
  cache_rangedOutgoingMovement_dirty = src.cache_rangedOutgoingMovement_dirty;
  cache_rangedOutgoingMovement = src.cache_rangedOutgoingMovement;
  cache_outgoingVelocity_dirty = src.cache_outgoingVelocity_dirty;
  cache_outgoingVelocity = src.cache_outgoingVelocity;
  cache_angle_dirty = src.cache_angle_dirty;
  cache_angle = src.cache_angle;
  cache_incomingBodyAngle_dirty = src.cache_incomingBodyAngle_dirty;
  cache_incomingBodyAngle = src.cache_incomingBodyAngle;
  cache_outgoingBodyAngle_dirty = src.cache_outgoingBodyAngle_dirty;
  cache_outgoingBodyAngle = src.cache_outgoingBodyAngle;
  cache_incomingBodyDirection_dirty = src.cache_incomingBodyDirection_dirty;
  cache_incomingBodyDirection = src.cache_incomingBodyDirection;
  cache_outgoingBodyDirection_dirty = src.cache_outgoingBodyDirection_dirty;
  cache_outgoingBodyDirection = src.cache_outgoingBodyDirection;

  cache_AnimType = src.cache_AnimType;
}

Animation::~Animation() {
  DO_VALIDATION;
  Reset();
}

void Animation::DirtyCache() {
  DO_VALIDATION;
  cache_translation_dirty = true;
  cache_incomingMovement_dirty = true;
  cache_incomingVelocity_dirty = true;
  cache_outgoingDirection_dirty = true;
  cache_outgoingMovement_dirty = true;
  cache_rangedOutgoingMovement_dirty = true;
  cache_outgoingVelocity_dirty = true;
  cache_angle_dirty = true;
  cache_incomingBodyAngle_dirty = true;
  cache_outgoingBodyAngle_dirty = true;
  cache_incomingBodyDirection_dirty = true;
  cache_outgoingBodyDirection_dirty = true;
  poseTable.clear();
  bodyAngles.clear();
}

  int Animation::GetFrameCount() const {
    return frameCount;
  }

  bool Animation::GetKeyFrame(BodyPart nodeName, int frame, Quaternion &orientation, Vector3 &position) const {
    int animSize = nodeAnimations.size();
    for (int i = 0; i < animSize; i++) {
      DO_VALIDATION;
      if (nodeAnimations[i]->nodeName == nodeName) {
        DO_VALIDATION;
        GetInterpolatedValues(nodeAnimations[i]->animation, frame, orientation, position);
        return nodeAnimations[i]->animation.getFrame(frame) != nullptr;
      }
    }
    return false;
  }

  void Animation::SetKeyFrame(BodyPart nodeName, int frame,
                              const Quaternion &orientation,
                              const Vector3 &position) {
    DO_VALIDATION;
    if (frame >= frameCount) frameCount = frame + 1;

    NodeAnimation *nodeAnimation = 0;

    // find node
    int animSize = nodeAnimations.size();
    for (int i = 0; i < animSize; i++) {
      DO_VALIDATION;
      if (nodeAnimations[i]->nodeName == nodeName) {
        DO_VALIDATION;
        nodeAnimation = nodeAnimations[i];
        break;
      }
    }

    // node doesn't exist yet?
    if (nodeAnimation == 0) {
      DO_VALIDATION;
      nodeAnimation = new NodeAnimation();
      nodeAnimation->nodeName = nodeName;
      nodeAnimations.push_back(nodeAnimation);
    }

    // find frame
    auto i = nodeAnimation->animation.getFrame(frame);
    if (i) {
      DO_VALIDATION;
      // change
      i->orientation = orientation;
      i->position = position;
    } else {
      // insert
      KeyFrame keyFrame;
      keyFrame.orientation = orientation;
      keyFrame.position = position;
      nodeAnimation->animation.addFrame(std::pair<int, KeyFrame>(frame, keyFrame));
    }

    DirtyCache();
  }

  void Animation::GetInterpolatedValues(const KeyFrames &animation, int frame, Quaternion &orientation, Vector3 &position) const {
    WeighedKey weighedKeys[2];
    int weighedKeysSize = 0;


    position = Vector3(0);
    orientation = QUATERNION_IDENTITY;

    if (frame > 0 && frame < GetFrameCount()) {
      DO_VALIDATION;
      auto animIter = animation.d.begin();

      while (animIter != animation.d.end()) {
        DO_VALIDATION;

        // still before current frame and yet encountered keys? clear them, we don't need earlier keys
        if (animIter->first < frame) weighedKeysSize = 0;

        // add key, hopefully this is the last one before our current frame, or the first after
        weighedKeys[weighedKeysSize].keyFrame = &animIter->second;
        weighedKeys[weighedKeysSize++].frame = animIter->first;

        // if this keyframe came after our current frame, we've got everything we need, so bail out
        if (animIter->first >= frame) {
          DO_VALIDATION;
          animIter = animation.d.end();
        } else {
          animIter++;
        }
      }

      // we've now got either 1 keyframe (before/after/at our current frame) or 2, on both sides of (or 1 at) our keyframe.
      // calculate its/their influence
      float bias = 0;

      if (weighedKeysSize == 1) {
        DO_VALIDATION;

        WeighedKey &key = weighedKeys[0];
        key.influence = 1;

      } else if (weighedKeysSize == 2) {
        DO_VALIDATION;

        // distance between keyframes and current frame
        int distance = weighedKeys[1].frame - weighedKeys[0].frame;
        float distance1 = frame - weighedKeys[0].frame;
        float distance2 = weighedKeys[1].frame - frame;
        float ratio1 = 1 - distance1 / (distance * 1.0);
        float ratio2 = 1 - distance2 / (distance * 1.0);
        weighedKeys[0].influence = ratio1;
        weighedKeys[1].influence = ratio2;

        int relPosition = frame - weighedKeys[0].frame;
        bias = (relPosition * 1.0) / (distance * 1.0);
      }

      if (weighedKeysSize > 1) {
        DO_VALIDATION;
        orientation = weighedKeys[0].keyFrame->orientation.GetSlerped(bias, weighedKeys[1].keyFrame->orientation);
        position = weighedKeys[0].keyFrame->position * weighedKeys[0].influence + weighedKeys[1].keyFrame->position * weighedKeys[1].influence;
      } else {
        orientation = weighedKeys[0].keyFrame->orientation;
        position = weighedKeys[0].keyFrame->position * weighedKeys[0].influence;
      }
    } else if (frame >= GetFrameCount()) {
      DO_VALIDATION;

      // extrapolate beyond animation
      // remember, weighed keys are in reverse order here!

      // get last 2 keyframes
      auto animIter = animation.d.end();
      while (animIter != animation.d.begin()) {
        DO_VALIDATION;
        animIter--;

        // add key
        weighedKeys[weighedKeysSize].keyFrame = &animIter->second;
        weighedKeys[weighedKeysSize++].frame = animIter->first;

        if (weighedKeysSize == 2) {
          DO_VALIDATION;
          animIter = animation.d.begin();
        }
      }
      if (weighedKeysSize == 0) return; // should not happen
      if (weighedKeysSize == 1) {
        DO_VALIDATION;
        orientation = weighedKeys[0].keyFrame->orientation;
        position = weighedKeys[0].keyFrame->position;
        return;
      }
      // extrapolate
      //position = weighedKeys.at(0).keyFrame.position; // ignore position
      float dist1 = weighedKeys[0].frame - weighedKeys[1].frame;
      float dist2 = frame - weighedKeys[0].frame;
      float bias = 1 + ((1 / dist1) * dist2);
      // extrapolation through hax: bias > 1 doesn't really give proper results. however, it works for small angles so FUFUUFUUUU XD
      // (use slerp instead of lerp - lerp can't extrapolate at all)
      //bias = clamp(bias, 0.0f, 1.0f);
      orientation = weighedKeys[1].keyFrame->orientation.GetSlerped(bias, weighedKeys[0].keyFrame->orientation);
      position = weighedKeys[1].keyFrame->position * (1 - bias) + weighedKeys[0].keyFrame->position * bias;

    } else if (frame <= 0) {
      DO_VALIDATION;

      // extrapolate before animation
      // for now, just return first key

      auto animIter = animation.d.begin();
      orientation = animIter->second.orientation;
      position = animIter->second.position;
    }
  }

  void Animation::ConvertToStartFacingForwardIfIdle() {
    DO_VALIDATION;

    radian incomingBodyAngle = GetIncomingBodyAngle();

    // only applies to anims starting out idle
    if (GetIncomingVelocity() >= 1.8) return;

    // rotate player pos
    KeyFrames &player = nodeAnimations.at(0)->animation;
    auto animIter = player.d.begin();
    while (animIter != player.d.end()) {
      DO_VALIDATION;
      //animIter->second.position.Print();
      animIter->second.position.Rotate2D(-incomingBodyAngle);
      animIter++;
    }

    // rotate body dir
    KeyFrames &body = nodeAnimations.at(1)->animation;
    animIter = body.d.begin();
    while (animIter != body.d.end()) {
      DO_VALIDATION;
      //animIter->second.position.Print();
      Quaternion rotation(QUATERNION_IDENTITY);
      Quaternion zRot;
      zRot.SetAngleAxis(-incomingBodyAngle, Vector3(0, 0, 1));
      rotation = zRot * rotation;
      animIter->second.orientation = rotation * animIter->second.orientation;
      //animIter->second.angles.coords[2] -= GetIncomingBodyAngle();
      animIter++;
    }

    std::map < std::string, std::shared_ptr<AnimationExtension> >::iterator extensionIter = extensions.begin();
    while (extensionIter != extensions.end()) {
      DO_VALIDATION;
      extensionIter->second->Rotate2D(-incomingBodyAngle);
      extensionIter++;
    }

    // variables
    Vector3 newBallDirVec = GetVariable("balldirection") != "" ? GetVectorFromString(GetVariable("balldirection")).GetRotated2D(-incomingBodyAngle) : 0;
    Vector3 newIncomingBallDirVec = GetVariable("incomingballdirection") != "" ? GetVectorFromString(GetVariable("incomingballdirection")).GetRotated2D(-incomingBodyAngle) : 0;
    Vector3 newBumpDirVec = GetVariable("bumpdirection") != "" ? GetVectorFromString(GetVariable("bumpdirection")).GetRotated2D(-incomingBodyAngle) : 0;
    SetVariable("balldirection", GetStringFromVector(newBallDirVec));
    SetVariable("incomingballdirection", GetStringFromVector(newIncomingBallDirVec));
    SetVariable("bumpdirection", GetStringFromVector(newBumpDirVec));

    DirtyCache();
  }

  radian Animation::GetBodyAngle(int frame) const {
    auto calculate = [this](int frame) {
      Vector3 position;
      Quaternion orientation;
      GetKeyFrame(body, frame, orientation, position);
      real x, y, z;
      orientation.GetAngles(x, y, z);
      return z;
    };
    if (bodyAngles.empty()) {
      for (int f = 0; f < frameCount; f++) {
        bodyAngles.push_back(calculate(f));
      }
    }
    if (frame < 0 || frame >= (int)bodyAngles.size()) return calculate(frame);
    return bodyAngles[frame];
  }

  void Animation::GetPose(const KeyFrames &animation, int frame, float bias,
                          Quaternion &orientation, Vector3 &position) const {
    Quaternion orientation_pre, orientation_post;
    Vector3 position_pre, position_post;
    GetInterpolatedValues(animation, frame, orientation_pre, position_pre);
    GetInterpolatedValues(animation, frame + 1, orientation_post, position_post);
    orientation_pre.MakeSameNeighborhood(orientation_post);
    orientation = orientation_pre.GetLerped(bias, orientation_post).GetNormalized();
    position = position_pre * (1.0f - bias) + position_post * bias;
  }

  const Animation::Pose *Animation::GetPoses(int frame) const {
    if (frame < 0 || frame >= frameCount) return nullptr;
    if (poseTable.empty()) {
      poseTable.reserve(frameCount * nodeAnimations.size());
      for (int f = 0; f < frameCount; f++) {
        for (const NodeAnimation *nodeAnimation : nodeAnimations) {
          Pose pose;
          GetPose(nodeAnimation->animation, f, 0.5f, pose.orientation,
                  pose.position);
          poseTable.push_back(pose);
        }
      }
    }
    return poseTable.data() + frame * nodeAnimations.size();
  }

  namespace {

  float SmoothingBeginBias(int frame) {
    static const std::array<float, 9> values = [] {
      std::array<float, 9> result;
      for (int i = 0; i <= 8; i++) {
        result[i] =
            std::pow(curve(1.0f - NormalizedClamp(i, 0, 8), 1.0f), 0.5f);
      }
      return result;
    }();
    return values[clamp(frame, 0, 8)];
  }

  // Touchline: a turn as an axis times an angle, and back
  Vector3 TurnToVector(const Quaternion &q) {
    const float sign = q.elements[3] < 0 ? -1.0f : 1.0f;
    const Vector3 v(q.elements[0] * sign, q.elements[1] * sign, q.elements[2] * sign);
    const float s = v.GetLength();
    if (s < 0.00001f) return v * 2.0f;
    return v * (2.0f * std::atan2(s, float(q.elements[3] * sign)) / s);
  }
  Quaternion VectorToTurn(const Vector3 &v) {
    const float angle = v.GetLength();
    Quaternion q(QUATERNION_IDENTITY);
    if (angle > 0.00001f) q.SetAngleAxis(angle, v / angle);
    return q;
  }

  // Touchline: Google pulled every joint to a new animation as fast as a limit
  // let it, and stopped it dead when it got there. Here the joint goes on the
  // way it was moving, and the difference dies out like a damped spring, so
  // neither its place nor its speed ever jumps.
  Quaternion Settle(MovementHistoryEntry &joint, const Animation *anim, int frame, const Quaternion &shown,
                    const Quaternion &wanted, const Quaternion &next, float settle_sec) {
    constexpr float dt = 0.01f;
    const bool goesOn = joint.anim == anim && frame > joint.frame && frame <= joint.frame + 2;
    if (joint.anim == nullptr) {
      joint.behind = Vector3(0);
      joint.closing = Vector3(0);
      joint.spin = Vector3(0);
    } else {
      if (!goesOn) {
        const Vector3 motion = TurnToVector(next * wanted.GetInverse()) / dt;
        // where it would have been by now, had nothing changed
        joint.behind = TurnToVector(VectorToTurn(joint.spin * dt) * shown * wanted.GetInverse());
        joint.closing = joint.spin - motion;
        const float most = 14.0f, fast = joint.closing.GetLength();
        if (fast > most) joint.closing = joint.closing * (most / fast);
        if (joint.behind.GetLength() > 0.95f * pi) {  // he was put somewhere else
          joint.behind = Vector3(0);
          joint.closing = Vector3(0);
        }
      } else {
        const float w = 1.0f / settle_sec, e = std::exp(-w * dt);
        const Vector3 j = (joint.closing + joint.behind * w) * dt;
        joint.closing = (joint.closing - j * w) * e;
        joint.behind = (joint.behind + j) * e;
      }
    }
    joint.anim = anim;
    joint.frame = frame;
    const Quaternion result = (VectorToTurn(joint.behind) * wanted).GetNormalized();
    joint.spin = TurnToVector(result * shown.GetInverse()) / dt;
    const float turning = joint.spin.GetLength();
    if (turning > 30.0f) joint.spin = joint.spin * (30.0f / turning);
    return result;
  }

  }  // namespace

  void BodyPose::ReadFrom(const NodeMap &nodeMap) {
    for (int part = 0; part < body_part_max; part++) {
      rotations[part] = nodeMap[part]->GetRotation();
    }
    position = nodeMap[player]->GetPosition();
  }

  void BodyPose::WriteTo(const NodeMap &nodeMap) const {
    for (int part = 0; part < body_part_max; part++) {
      nodeMap[part]->SetRotation(rotations[part], false);
    }
    nodeMap[player]->SetPosition(position, false);
  }

  void Animation::Apply(const NodeMap &nodeMap, int frame, int timeOffset_ms,
                        bool smooth, float smoothFactor, const Vector3 &basePos,
                        radian baseRot, BiasedOffsets &offsets) {
    BodyPose pose;
    pose.ReadFrom(nodeMap);
    Apply(pose, frame, timeOffset_ms, smooth, smoothFactor, basePos, baseRot,
          offsets, nullptr);
    pose.WriteTo(nodeMap);
    nodeMap[nodeAnimations.at(0)->nodeName]->RecursiveUpdateSpatialData(e_SpatialDataType_Both);
  }

  void Animation::Apply(BodyPose &pose, int frame, int timeOffset_ms,
                        bool smooth, float smoothFactor, const Vector3 &basePos,
                        radian baseRot, BiasedOffsets &offsets,
                        MovementHistory *movementHistory, int timeDiff_ms,
                        bool noPos) {
    DO_VALIDATION;

    // Strength of the smoothing at the start of an animation.
    const float beginBias = SmoothingBeginBias(frame);
    const float currentBias = 0.0f + beginBias * smoothFactor * 0.5f;
    const Pose *poses = timeOffset_ms == -1 ? GetPoses(frame) : nullptr;

    for (size_t index = 0; index < nodeAnimations.size(); index++) {
      DO_VALIDATION;
      NodeAnimation *const nodeAnimation = nodeAnimations[index];
      Quaternion &rotation = pose.rotations[nodeAnimation->nodeName];
      Quaternion orientation;
      Vector3 position;
      if (poses) {
        orientation = poses[index].orientation;
        position = poses[index].position;
      } else {
        float bias = 0.5f;
        if (timeOffset_ms != -1) bias = clamp(timeOffset_ms / 10.0f, 0.0f, 1.0f);
        GetPose(nodeAnimation->animation, frame, bias, orientation, position);
      }

      if (nodeAnimation->nodeName == player) {
        DO_VALIDATION;
        if (noPos) {
          DO_VALIDATION;
          position.coords[0] = 0;
          position.coords[1] = 0;
        } else {
          position.Rotate2D(baseRot);
        }
      }
      if (nodeAnimation->nodeName == body) {
        DO_VALIDATION;
        Quaternion rotZ;
        rotZ.SetAngleAxis(baseRot, Vector3(0, 0, 1));
        orientation = rotZ * orientation;
        orientation.Normalize();
      }

      // offset
      {
        BiasedOffset& offset = offsets[nodeAnimation->nodeName];
        if (offset.bias != 0.0) {
          DO_VALIDATION;
          offset.orientation.MakeSameNeighborhood(orientation);
          orientation = orientation.GetLerped(offset.bias, offset.orientation).GetNormalized();
        }
      }


      // SMOOTHING

      if (smooth) {
        DO_VALIDATION;

        // needed for smoothing - keep track of old limb positions/movements so we can extrapolate those and use that for rotation change limit calculations

        assert(movementHistory);
        MovementHistoryEntry *movementHistoryEntry = 0;

        // The entries usually have the order of the node animations.
        if (index < movementHistory->size() &&
            (*movementHistory)[index].nodeName == nodeAnimation->nodeName) {
          movementHistoryEntry = &(*movementHistory)[index];
        } else {
          for (auto &entry : *movementHistory) {
            DO_VALIDATION;
            if (entry.nodeName == nodeAnimation->nodeName) {
              DO_VALIDATION;
              movementHistoryEntry = &entry;
            }
          }
        }
        if (movementHistoryEntry == 0) {
          DO_VALIDATION;  // not in movementhistory yet; add
          MovementHistoryEntry newEntry;
          newEntry.nodeName = nodeAnimation->nodeName;
          newEntry.position = position;
          newEntry.orientation = orientation;
          newEntry.timeDiff_ms = 10;
          movementHistory->push_back(newEntry);
          movementHistoryEntry = &movementHistory->back();
        }

        if (nodeAnimation->nodeName != player) {
          DO_VALIDATION;

          const Quaternion &previousOrientation = movementHistoryEntry->orientation;
          Quaternion currentOrientation = rotation;
          currentOrientation.MakeSameNeighborhood(previousOrientation);

          if (timeDiff_ms > 0) {
            DO_VALIDATION;

            // the same joint one frame on tells how the new animation moves
            Quaternion next = orientation;
            if (poses && frame + 1 < GetFrameCount()) {
              next = GetPoses(frame + 1)[index].orientation;
              if (nodeAnimation->nodeName == body) {
                Quaternion rotZ;
                rotZ.SetAngleAxis(baseRot, Vector3(0, 0, 1));
                next = (rotZ * next).GetNormalized();
              }
            }
            // feet and knees have to be on time for the ball, the rest may take longer
            const BodyPart part = nodeAnimation->nodeName;
            const bool leg = part == left_thigh || part == right_thigh || part == left_knee || part == right_knee ||
                             part == left_ankle || part == right_ankle;
            orientation = Settle(*movementHistoryEntry, this, frame, currentOrientation, orientation, next,
                                 leg ? 0.040f : part == body ? 0.055f : 0.075f);
            orientation.Normalize();

          }  // timeDiff_ms > 0
          movementHistoryEntry->orientation = currentOrientation;
          movementHistoryEntry->timeDiff_ms = timeDiff_ms;

        }

        else if (nodeAnimation->nodeName == player) {
          DO_VALIDATION;

          const Vector3 &previousPosition = movementHistoryEntry->position;
          Vector3 currentPosition = pose.position;

          if (timeDiff_ms > 0 && beginBias > 0.01f) {
            DO_VALIDATION;

            Vector3 currentMovement = (currentPosition - previousPosition) / (movementHistoryEntry->timeDiff_ms * 0.001f);
            // smooth
            position.coords[2] = position.coords[2] * (1.0f - currentBias) + currentPosition.coords[2] * currentBias;
            float maxMetersPerSec = 2.8f;//1.8f
            if (GetVariableCache().outgoing_special_state().compare("") != 0) maxMetersPerSec = 6.0f;
            volatile float allowedDistance = maxMetersPerSec * ((float)timeDiff_ms * 0.001f);

            float newZ = position.coords[2] + basePos.coords[2];
            volatile float desiredDistance = fabs(newZ - currentPosition.coords[2]);

            volatile float bias = 1.0f;
            if (desiredDistance > allowedDistance) {
              DO_VALIDATION;
              bias = allowedDistance / desiredDistance;
            }

            newZ = (newZ * bias + currentPosition.coords[2] * (1.0f - bias)) * beginBias +
                   newZ * (1.0f - beginBias); // dual biasses ^_^ works like this: currentPosition influence only effective when beginbias > 0
            position = position.Get2D() + Vector3(0, 0, newZ);
          }

          movementHistoryEntry->position = currentPosition;
          movementHistoryEntry->timeDiff_ms = timeDiff_ms;
        }

      }  // smoothing

      if (nodeAnimation->nodeName != player) {
        DO_VALIDATION;
        Quaternion currentOrientation = rotation;
        orientation.MakeSameNeighborhood(currentOrientation);
        rotation = orientation;
      } else if (nodeAnimation->nodeName == player) {
        DO_VALIDATION;
        pose.position = position + basePos;
      }
    }
  }

  Vector3 Animation::GetTranslation() const {
    if (cache_translation_dirty) {
      DO_VALIDATION;
      cache_translation = ((--nodeAnimations.at(0)->animation.d.end())->second.position -
                           nodeAnimations.at(0)->animation.d.begin()->second.position);
      cache_translation.coords[2] = 0;
      cache_translation_dirty = false;
    }
    DO_VALIDATION;
    return cache_translation;
  }

  Vector3 Animation::GetIncomingMovement() const {

    if (cache_incomingMovement_dirty) {
      DO_VALIDATION;
      if (nodeAnimations.at(0)->animation.d.size() > 1) {
        DO_VALIDATION;
        cache_incomingMovement = ((++nodeAnimations.at(0)->animation.d.begin())->second.position -
                                  nodeAnimations.at(0)->animation.d.begin()->second.position) /
                                 ((++nodeAnimations.at(0)->animation.d.begin())->first -
                                  nodeAnimations.at(0)->animation.d.begin()->first * 1.0) * 100;
        cache_incomingMovement.coords[2] = 0;
      } else {
        cache_incomingMovement = Vector3(0);
      }
      cache_incomingMovement_dirty = false;
    }
    DO_VALIDATION;
    return cache_incomingMovement;
  }

  float Animation::GetIncomingVelocity() const {
    if (cache_incomingVelocity_dirty) {
      DO_VALIDATION;
      if (nodeAnimations.at(0)->animation.d.size() > 1) {
        DO_VALIDATION;
        Vector3 result = ((++nodeAnimations.at(0)->animation.d.begin())->second.position -
                          nodeAnimations.at(0)->animation.d.begin()->second.position) /
                         ((++nodeAnimations.at(0)->animation.d.begin())->first -
                          nodeAnimations.at(0)->animation.d.begin()->first * 1.0) * 100;
        result.coords[2] = 0;
        cache_incomingVelocity = result.GetLength();
        if (cache_incomingVelocity < 1.8) cache_incomingVelocity = 0;
        else if (cache_incomingVelocity >= 1.8 && cache_incomingVelocity < 4.2) cache_incomingVelocity = 3.5;
        else if (cache_incomingVelocity >= 4.2 && cache_incomingVelocity < 6.0) cache_incomingVelocity = 5.0;
        else if (cache_incomingVelocity >= 6.0) cache_incomingVelocity = 7.0;
      } else {
        cache_incomingVelocity = 0;
      }
      cache_incomingVelocity_dirty = false;
    }
    return cache_incomingVelocity;
  }

  Vector3 Animation::GetOutgoingMovement() const {
    if (cache_outgoingMovement_dirty) {
      DO_VALIDATION;

      if (nodeAnimations.at(0)->animation.d.size() > 1) {
        DO_VALIDATION;
        cache_outgoingMovement = ((--nodeAnimations.at(0)->animation.d.end())->second.position -
                                  (--(--nodeAnimations.at(0)->animation.d.end()))->second.position) /
                                 ((--nodeAnimations.at(0)->animation.d.end())->first -
                                  (--(--nodeAnimations.at(0)->animation.d.end()))->first * 1.0) * 100;
        cache_outgoingMovement.coords[2] = 0;
      } else {
        cache_outgoingMovement = Vector3(0);
      }

      cache_outgoingMovement_dirty = false;
    }
    return cache_outgoingMovement;
  }

  Vector3 Animation::GetOutgoingDirection() const {
    if (cache_outgoingDirection_dirty || cache_angle_dirty) {
      DO_VALIDATION;
      cache_outgoingDirection = Vector3(0, -1, 0).GetRotated2D(GetOutgoingAngle());
      cache_outgoingDirection_dirty = false;
    }
    return cache_outgoingDirection;
  }

  Vector3 Animation::GetIncomingBodyDirection() const {
    if (cache_incomingBodyDirection_dirty || cache_incomingBodyAngle_dirty) {
      DO_VALIDATION;
      cache_incomingBodyDirection = Vector3(0, -1, 0).GetRotated2D(GetIncomingBodyAngle());
      cache_incomingBodyDirection_dirty = false;
    }
    return cache_incomingBodyDirection;
  }

  Vector3 Animation::GetOutgoingBodyDirection() const {
    if (cache_outgoingBodyDirection_dirty || cache_outgoingBodyAngle_dirty) {
      DO_VALIDATION;
      cache_outgoingBodyDirection = Vector3(0, -1, 0).GetRotated2D(GetOutgoingBodyAngle());
      cache_outgoingBodyDirection_dirty = false;
    }
    return cache_outgoingBodyDirection;
  }

  float Animation::GetOutgoingVelocity() const {
    if (cache_outgoingVelocity_dirty) {
      DO_VALIDATION;
      if (nodeAnimations.at(0)->animation.d.size() > 1) {
        DO_VALIDATION;
        Vector3 result = ((--nodeAnimations.at(0)->animation.d.end())->second.position -
                          (--(--nodeAnimations.at(0)->animation.d.end()))->second.position) /
                         ((--nodeAnimations.at(0)->animation.d.end())->first -
                          (--(--nodeAnimations.at(0)->animation.d.end()))->first * 1.0) * 100;
        result.coords[2] = 0;
        cache_outgoingVelocity = result.GetLength();
        if (cache_outgoingVelocity < 1.8) cache_outgoingVelocity = 0.0;
        else if (cache_outgoingVelocity >= 1.8 && cache_outgoingVelocity < 4.2) cache_outgoingVelocity = 3.5;
        else if (cache_outgoingVelocity >= 4.2 && cache_outgoingVelocity < 6.0) cache_outgoingVelocity = 5.0;
        else if (cache_outgoingVelocity >= 6.0) cache_outgoingVelocity = 7.0;
      } else {
        cache_outgoingVelocity = 0;
      }
      cache_outgoingVelocity_dirty = false;
    }
    return cache_outgoingVelocity;
  }

  radian Animation::GetOutgoingAngle() const {
    if (cache_angle_dirty || cache_outgoingVelocity_dirty) {
      DO_VALIDATION;
      if (GetOutgoingVelocity() >= 1.8) {
        DO_VALIDATION;
        // if (nodeAnimations.at(0)->animation.size() > 1) { DO_VALIDATION;

        // full player rotation - last move
        Vector3 lastMoveVector = (--nodeAnimations.at(0)->animation.d.end())->second.position -
                                 (--(--nodeAnimations.at(0)->animation.d.end()))->second.position;
        cache_angle = FixAngle(lastMoveVector.GetAngle2D(), true);

        // if angle is close to 180 degrees, we can't be sure if we want 180 or -180 deg. use body angle as hint.
        if (cache_angle < -0.95f * pi || cache_angle > 0.95f * pi) {
          DO_VALIDATION;
          real x, y, z;
          (--(nodeAnimations.at(1)->animation.d.end()))->second.orientation.GetAngles(x, y, z);
          if (signSide(cache_angle) != signSide(z)) {
            DO_VALIDATION;
            cache_angle = pi * 0.99f * signSide(z);
          } else {
            cache_angle = clamp(cache_angle, -0.99f * pi, 0.99f * pi); // also do this if the side is already correct: we want to be a little away from pi, else vectors based on this don't have a clear sidedness
          }
        }

      } else {
        if (nodeAnimations.at(1)->animation.d.size() > 0) {
          DO_VALIDATION;
          // body rotation
          real x, y, z;
          (--(nodeAnimations.at(1)->animation.d.end()))->second.orientation.GetAngles(x, y, z);
          cache_angle = z;

          // lying on the ground? (buggy)
          // float threshold = pi * 0.35;
          // if (fabs(x) > threshold || fabs(y) > threshold) { DO_VALIDATION;
          //   Vector3 quatDirection; quatDirection =
          //   (--(nodeAnimations.at(1)->animation.end()))->second.orientation;
          //   //quatDirection = -quatDirection;
          //   cache_angle =
          //   FixAngle(quatDirection.Get2D().GetNormalized().GetAngle2D());
          // }

          cache_angle = ModulateIntoRange(-pi, pi, cache_angle);

        } else {
          cache_angle = 0;
        }
      }

      cache_angle_dirty = false;
    }
    return cache_angle;
  }

  radian Animation::GetIncomingBodyAngle() const {
    if (cache_incomingBodyAngle_dirty) {
      DO_VALIDATION;
      if (nodeAnimations.at(1)->animation.d.size() > 0) {
        DO_VALIDATION;

        // body rotation
        real x, y, z;
        (nodeAnimations.at(1)->animation.d.begin())->second.orientation.GetAngles(x, y, z);
        cache_incomingBodyAngle = z;

        // lying on the ground? (buggy)
        // float threshold = pi * 0.35;
        // if (fabs(x) > threshold || fabs(y) > threshold) { DO_VALIDATION;
        //   Vector3 quatDirection; quatDirection =
        //   (nodeAnimations.at(1)->animation.begin())->second.orientation;
        //   //quatDirection = -quatDirection;
        //   cache_incomingBodyAngle =
        //   FixAngle(quatDirection.Get2D().GetNormalized().GetAngle2D());
        // }

        cache_incomingBodyAngle = ModulateIntoRange(-pi, pi, cache_incomingBodyAngle);
        //printf("angle: %f\n", cache_incomingBodyAngle);

      } else {
        cache_incomingBodyAngle = 0;
      }

      cache_incomingBodyAngle_dirty = false;
    }
    return cache_incomingBodyAngle;
  }

  radian Animation::GetOutgoingBodyAngle() const {
    if (cache_outgoingBodyAngle_dirty || cache_angle_dirty ||
        cache_outgoingVelocity_dirty) {
      DO_VALIDATION;
      if (GetOutgoingVelocity() >= 1.8) {
        DO_VALIDATION;
        if (nodeAnimations.at(1)->animation.d.size() > 0) {
          DO_VALIDATION;

          // body rotation
          real x, y, z;
          (--(nodeAnimations.at(1)->animation.d.end()))->second.orientation.GetAngles(x, y, z);
          cache_outgoingBodyAngle = z;

          /* impossible while moving, right?
                    // lying on the ground? (buggy)
                    float threshold = pi * 0.35;
                    if (fabs(x) > threshold || fabs(y) > threshold) {
             DO_VALIDATION; Vector3 quatDirection; quatDirection =
             (--(nodeAnimations.at(1)->animation.end()))->second.orientation;
                      //quatDirection = -quatDirection;
                      cache_outgoingBodyAngle =
             FixAngle(quatDirection.Get2D().GetNormalized().GetAngle2D());
                    }
          */
          cache_outgoingBodyAngle -= GetOutgoingAngle();

          cache_outgoingBodyAngle = ModulateIntoRange(-pi, pi, cache_outgoingBodyAngle);

        } else {
          cache_outgoingBodyAngle = 0;
        }

      } else {                       // new
        cache_outgoingBodyAngle = 0; // new
      }                              // new

      cache_outgoingBodyAngle_dirty = false;
    }
    return cache_outgoingBodyAngle;
  }

  e_Foot Animation::GetOutgoingFoot() const {
    std::string foot = GetVariable("steps");
    e_Foot curFoot = GetCurrentFoot();
    int steps = 1;
    if (foot != "") {
      DO_VALIDATION;
      steps = atoi(foot.c_str());
    }
    if (is_odd(steps)) {
      DO_VALIDATION;
      if (curFoot == e_Foot_Left) {
        DO_VALIDATION;
        return e_Foot_Right;
      } else {
        return e_Foot_Left;
      }
    } else {
      if (curFoot == e_Foot_Right) {
        DO_VALIDATION;
        return e_Foot_Right;
      } else {
        return e_Foot_Left;
      }
    }

    // default value to please the compiler
    return e_Foot_Right;
  }

  void Animation::Reset() {
    DO_VALIDATION;
    int animSize = nodeAnimations.size();
    for (int i = 0; i < animSize; i++) {
      DO_VALIDATION;
      delete nodeAnimations[i];
    }

    customData.reset();
    nodeAnimations.clear();
    extensions.clear();
    frameCount = 0;

    DirtyCache();
  }

  void Animation::LoadData(std::vector<std::vector<std::string> > &file) {
    DO_VALIDATION;

    for (unsigned int line = 0; line < file.size(); line++) {
      DO_VALIDATION;

      unsigned int key = 1;
      while (key < file.at(line).size()) {
        DO_VALIDATION;
        int frame = int(round(atoi(file.at(line).at(key).c_str()) * 1.0));
        Quaternion orientation(QUATERNION_IDENTITY);

        if (line != 0) {
          DO_VALIDATION;  // limbs, only rotations
          orientation = Quaternion(atof(file.at(line).at(key + 1).c_str()),
                                   atof(file.at(line).at(key + 2).c_str()),
                                   atof(file.at(line).at(key + 3).c_str()),
                                   atof(file.at(line).at(key + 4).c_str()));
          key += 5;
        }

        Vector3 position(0);

        if (line == 0) {
          DO_VALIDATION;  // player, only position
          position.coords[0] = atof(file.at(line).at(key + 1).c_str());
          position.coords[1] = atof(file.at(line).at(key + 2).c_str());
          position.coords[2] = atof(file.at(line).at(key + 3).c_str());

          key += 4;
        }

        SetKeyFrame(BodyPartFromString(file.at(line).at(0)), frame, orientation, position);
      }
    }
  }

  void Animation::Load(const std::string &filename) {
    DO_VALIDATION;
    name = filename;

    std::vector<std::string> file;
    file_to_vector(filename, file);

    std::vector < std::vector<std::string> > tokenizedFile;
    int lastLine = 0;
    for (unsigned int i = 0; i < file.size(); i++) {
      DO_VALIDATION;
      std::vector<std::string> tokenizedLine;
      tokenize(file[i], tokenizedLine, ",");
      if (tokenizedLine.at(0) == "extension" || tokenizedLine.at(0).substr(0, 1) == "<") break;
      tokenizedFile.push_back(tokenizedLine);
      lastLine = i + 1;
    }

    LoadData(tokenizedFile);

    // cache extension data
    std::vector < std::vector <std::string> > tokenizedLines;

    for (unsigned int i = lastLine; i < file.size(); i++) {
      DO_VALIDATION;
      std::vector<std::string> tokenizedLine;
      tokenize(file[i], tokenizedLine, ",");
      std::map < std::string, std::shared_ptr<AnimationExtension> >::iterator extensionIter;
      if (tokenizedLine.at(0) == "extension") {
        DO_VALIDATION;
        tokenizedLines.push_back(tokenizedLine);
      } else {
        break;
      }
      lastLine = i + 1;
    }

    // additional xml data
    std::string xmlData;
    for (unsigned int i = lastLine; i < file.size(); i++) {
      DO_VALIDATION;
      xmlData.append(file[i]);
    }
    XMLLoader xmlLoader;
    customData = std::shared_ptr<XMLTree>(new XMLTree(xmlLoader.Load(xmlData)));

    // load extension data
    for (unsigned int i = 0; i < tokenizedLines.size(); i++) {
      DO_VALIDATION;
      std::map < std::string, std::shared_ptr<AnimationExtension> >::iterator extensionIter;
      extensionIter = extensions.find(tokenizedLines[i].at(1));
      if (extensionIter != extensions.end()) (*extensionIter).second->Load(tokenizedLines[i]);
    }

    std::multimap<std::string, XMLTree>::iterator iter = customData->children.find("bumpdirection");
    if (iter != customData->children.end()) {
      DO_VALIDATION;
      const XMLTree &tree = iter->second;
      Vector3 bumpDirection = GetVectorFromString(tree.value);
      if (bumpDirection.GetLength() > 0) bumpDirection.Normalize();
      iter->second.value = real_to_str(bumpDirection.coords[0]) + "," + real_to_str(bumpDirection.coords[1]) + "," + real_to_str(bumpDirection.coords[2]);
    }

    iter = customData->children.find("balldirection");
    if (iter != customData->children.end()) {
      DO_VALIDATION;
      const XMLTree &tree = iter->second;
      Vector3 ballDirection = GetVectorFromString(tree.value);
      if (ballDirection.GetLength() > 0) ballDirection.Normalize();
      iter->second.value = real_to_str(ballDirection.coords[0]) + "," + real_to_str(ballDirection.coords[1]) + "," + real_to_str(ballDirection.coords[2]);
    }

    iter = customData->children.find("incomingballdirection");
    if (iter != customData->children.end()) {
      DO_VALIDATION;
      const XMLTree &tree = iter->second;
      Vector3 incomingBallDirection = GetVectorFromString(tree.value);
      if (incomingBallDirection.GetLength() > 0) incomingBallDirection.Normalize();
      iter->second.value = real_to_str(incomingBallDirection.coords[0]) + "," + real_to_str(incomingBallDirection.coords[1]) + "," + real_to_str(incomingBallDirection.coords[2]);
    }

    // create variable cache
    iter = customData->children.begin();
    while (iter != customData->children.end()) {
      DO_VALIDATION;
      variableCache.set((*iter).first, (*iter).second.value);
      iter++;
    }

    std::map<std::string, e_DefString> mapping;
    mapping[""] = e_DefString_Empty;
    mapping["outgoing_special_state"] = e_DefString_OutgoingSpecialState;
    mapping["incoming_special_state"] = e_DefString_IncomingSpecialState;
    mapping["specialvar1"] = e_DefString_SpecialVar1;
    mapping["specialvar2"] = e_DefString_SpecialVar2;
    mapping["type"] = e_DefString_Type;
    mapping["trap"] = e_DefString_Trap;
    mapping["deflect"] = e_DefString_Deflect;
    mapping["interfere"] = e_DefString_Interfere;
    mapping["trip"] = e_DefString_Trip;
    mapping["shortpass"] = e_DefString_ShortPass;
    mapping["longpass"] = e_DefString_LongPass;
    mapping["shot"] = e_DefString_Shot;
    mapping["sliding"] = e_DefString_Sliding;
    mapping["movement"] = e_DefString_Movement;
    mapping["special"] = e_DefString_Special;
    mapping["ballcontrol"] = e_DefString_BallControl;
    mapping["highpass"] = e_DefString_HighPass;
    mapping["catch"] = e_DefString_Catch;
    mapping["outgoing_retain_state"] = e_DefString_OutgoingRetainState;
    mapping["incoming_retain_state"] = e_DefString_IncomingRetainState;
    cache_AnimType = mapping[variableCache.get("type")];
    ConvertToStartFacingForwardIfIdle();
  }

  Vector3 Animation::Quicken(int from, int to) {
    DO_VALIDATION;
    const float ratio = float(to) / float(from);
    const int oldCount = frameCount;
    Vector3 shift;
    std::vector<KeyFrames> quick(nodeAnimations.size());
    for (unsigned int n = 0; n < nodeAnimations.size(); n++) {
      const KeyFrames &keys = nodeAnimations[n]->animation;
      Quaternion orientation;
      Vector3 position;
      GetInterpolatedValues(keys, from, orientation, position);
      const Vector3 atTouch = position.Get2D() * (ratio - 1.0f);
      if (n == 0) shift = atTouch;
      for (int frame = 0; frame < oldCount - from + to; frame++) {
        KeyFrame key;
        if (frame < to) {
          const float source = frame / ratio;
          const int before = int(source);
          Quaternion next;
          Vector3 nextPosition;
          GetInterpolatedValues(keys, before, key.orientation, key.position);
          GetInterpolatedValues(keys, before + 1, next, nextPosition);
          key.orientation.MakeSameNeighborhood(next);
          key.orientation = key.orientation.GetLerped(source - before, next).GetNormalized();
          key.position = key.position + (nextPosition - key.position) * (source - before);
          key.position.coords[0] *= ratio;
          key.position.coords[1] *= ratio;
        } else {
          GetInterpolatedValues(keys, frame - to + from, key.orientation, key.position);
          key.position = key.position + atTouch;
        }
        quick[n].d.push_back(std::pair<int, KeyFrame>(frame, key));
      }
    }
    for (unsigned int n = 0; n < nodeAnimations.size(); n++) nodeAnimations[n]->animation = quick[n];
    frameCount = oldCount - from + to;
    DirtyCache();
    return shift;
  }

  void Animation::Mirror() {
    DO_VALIDATION;
    name.append("_mirror");
    (currentFoot == e_Foot_Right) ? currentFoot = e_Foot_Left : currentFoot = e_Foot_Right;

    for (unsigned int i = 0; i < nodeAnimations.size(); i++) {
      DO_VALIDATION;

      if (BodyPartString(nodeAnimations[i]->nodeName).substr(0, 4) == "left") {
        DO_VALIDATION;
        // find counterpart
        std::string needle = BodyPartString(nodeAnimations[i]->nodeName);
        needle = needle.replace(0, 4, "right");

        for (unsigned int j = 0; j < nodeAnimations.size(); j++) {
          DO_VALIDATION;
          if (BodyPartString(nodeAnimations.at(j)->nodeName).compare(needle) ==
              0) {
            DO_VALIDATION;
            // swap
            KeyFrames tmp = nodeAnimations[i]->animation;
            nodeAnimations[i]->animation = nodeAnimations.at(j)->animation;
            nodeAnimations.at(j)->animation = tmp;
            break;
          }
        }
      }
    }

    for (unsigned int i = 0; i < nodeAnimations.size(); i++) {
      DO_VALIDATION;

      for (auto &keyIter : nodeAnimations[i]->animation.d) {
        DO_VALIDATION;
        if (i == 0) {
          DO_VALIDATION;
          keyIter.second.position.coords[0] = -keyIter.second.position.coords[0];
        } else {
          keyIter.second.orientation.elements[1] = -keyIter.second.orientation.elements[1];
          keyIter.second.orientation.elements[2] = -keyIter.second.orientation.elements[2];
        }
      }
    }

    // extensions!
    std::map < std::string, std::shared_ptr<AnimationExtension> >::iterator extensionIter = extensions.begin();
    while (extensionIter != extensions.end()) {
      DO_VALIDATION;
      extensionIter->second->Mirror();
      extensionIter++;
    }

    // variables
    variableCache.mirror();

    Vector3 newBallDirVec = GetVariable("balldirection") != "" ? GetVectorFromString(GetVariable("balldirection")) * Vector3(-1, 1, 1) : 0;
    Vector3 newIncomingBallDirVec = GetVariable("incomingballdirection") != "" ? GetVectorFromString(GetVariable("incomingballdirection")) * Vector3(-1, 1, 1) : 0;
    Vector3 newBumpDirVec = GetVariable("bumpdirection") != "" ? GetVectorFromString(GetVariable("bumpdirection")) * Vector3(-1, 1, 1) : 0;
    SetVariable("balldirection", GetStringFromVector(newBallDirVec));
    SetVariable("incomingballdirection", GetStringFromVector(newIncomingBallDirVec));
    SetVariable("bumpdirection", GetStringFromVector(newBumpDirVec));

    DirtyCache();
  }

  std::string Animation::GetName() const {
    return name;
  }

  void Animation::ProcessState(EnvState *state) {
    int size = nodeAnimations.size();
    state->process(size);
    assert(size == nodeAnimations.size());
    // nodeAnimations.resize(size);
    // for (auto& n : nodeAnimations) {
    // }
    state->process(frameCount);
    state->process(name);

    // std::map < std::string, std::shared_ptr<AnimationExtension> >
    // extensions;
    // std::shared_ptr<XMLTree> customData;
    // VariableCache variableCache;
    state->process(currentFoot);
    state->process(cache_translation_dirty);
    if (!cache_translation_dirty) {
      state->process(cache_translation);
    }
    state->process(cache_incomingMovement_dirty);
    if (!cache_incomingMovement_dirty) {
      state->process(cache_incomingMovement);
    }
    state->process(cache_incomingVelocity_dirty);
    if (!cache_incomingVelocity_dirty) {
      state->process(cache_incomingVelocity);
    }
    state->process(cache_outgoingDirection_dirty);
    if (!cache_outgoingDirection_dirty) {
      state->process(cache_outgoingDirection);
    }
    state->process(cache_outgoingMovement_dirty);
    if (!cache_outgoingMovement_dirty) {
      state->process(cache_outgoingMovement);
    }
    if (!cache_rangedOutgoingMovement_dirty) {
      state->process(cache_rangedOutgoingMovement);
    }
    state->process(cache_outgoingVelocity_dirty);
    if (!cache_outgoingVelocity_dirty) {
      state->process(cache_outgoingVelocity);
    }
    state->process(cache_angle_dirty);
    if (!cache_angle_dirty) {
      state->process(cache_angle);
    }
    state->process(cache_incomingBodyAngle_dirty);
    if (!cache_incomingBodyAngle_dirty) {
      state->process(cache_incomingBodyAngle);
    }
    state->process(cache_outgoingBodyAngle_dirty);
    if (!cache_outgoingBodyAngle_dirty) {
      state->process(cache_outgoingBodyAngle);
    }
    state->process(cache_incomingBodyDirection_dirty);
    if (!cache_incomingBodyDirection_dirty) {
      state->process(cache_incomingBodyDirection);
    }
    state->process(cache_outgoingBodyDirection_dirty);
    if (!cache_outgoingBodyDirection_dirty) {
      state->process(cache_outgoingBodyDirection);
    }
    state->process(cache_AnimType);
  }

  void Animation::AddExtension(
      const std::string &name,
      std::shared_ptr<AnimationExtension> extension) {
    DO_VALIDATION;
    extensions.insert(std::pair < std::string, std::shared_ptr<AnimationExtension> >(name, extension));
  }

  std::shared_ptr<AnimationExtension> Animation::GetExtension(
      const std::string &name) {
    DO_VALIDATION;
    return extensions.find(name)->second;
  }

  const std::string Animation::GetVariable(const char *name) const {
    return variableCache.get(name);
  }

  void Animation::SetVariable(const std::string &name,
                              const std::string &value) {
    DO_VALIDATION;
    std::multimap<std::string, XMLTree>::iterator iter = customData->children.find(name);
    if (iter != customData->children.end()) {
      DO_VALIDATION;
      XMLTree &tree = iter->second;
      tree.value = value;
    }

    // flat list for speed, i guess, i should start documenting stuff earlier
    variableCache.set(name, value);
  }
}
