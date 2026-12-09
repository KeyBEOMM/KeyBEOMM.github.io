---
title: Quadruped Robot on ESP32
order: 2
kind: Personal
period: 2026 – Present
status: In progress
role: "Solo: system design, firmware, kinematics, hardware"
summary: A small quadruped built from scratch, with the full locomotion stack running on a dual-core microcontroller.
stack: [C++, Eigen, ESP32, FreeRTOS, ESP-IDF, PlatformIO]
# image: /projects/quadruped.gif
---

## Overview

A from-scratch quadruped whose entire locomotion stack, from gait timing down to servo angles, runs on an ESP32. I designed the code so it can stay as the robot's hardware interface later, when a learned policy or a higher-level planner sits on top.

## Real-time architecture

The ESP32's two cores split communication from control, so network delays never stall the control loop.

- **Core 0, communication**: receives velocity and posture commands, parses them into a `RobotCommand`, and updates shared memory under a mutex.
- **Core 1, locomotion**: runs at a fixed 500 Hz – 1 kHz (`vTaskDelayUntil`), reads the latest command, and runs the kinematics pipeline.

## Locomotion pipeline

1. **Gait sequencer**: trot phase and per-leg swing/stance state, with cycle time scaled by commanded velocity
2. **Foot placement**: Raibert heuristic for the next footstep
3. **Trajectory generation**: 5th-order polynomial horizontal swing (zero velocity and acceleration at both ends), Bézier lift height, linear stance motion
4. **Body kinematics**: roll, pitch, yaw, and CoM height, mapped from the body-ground frame to each shoulder frame
5. **Inverse kinematics**: analytic solution per leg, then servo output

## Design decisions

- **State latching**: Swing start and target are captured once, on the stance-to-swing transition, instead of being recomputed every tick.
- **Precomputed step height**: Stride and step height are fixed for each swing, so the square root moved out of the 1 kHz loop.
- **Turning in place**: The cycle time now counts yaw rate as well as linear speed, so the legs keep moving when the robot turns on the spot.
- **Explicit frames**: Foot targets are named in the body-ground projection frame, not a "global" frame, which keeps the IK assumptions clear.

## Next

- IMU integration and walking tests on hardware
- URDF, then simulation in Isaac Lab
- SAC-based gait learning and sim-to-real transfer; current sensing for contact detection
