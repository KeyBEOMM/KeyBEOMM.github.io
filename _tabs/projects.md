---
title: Projects
icon: fas fa-robot
order: 2
---

<!-- 이미지/GIF는 assets/img/projects/ 에 넣고 각 프로젝트의 주석 처리된 이미지 줄을 풀면 됩니다. -->

## Quadruped Robot on ESP32 <small>· 2026 – Present · Personal</small>

<!-- ![Quadruped walking](/assets/img/projects/quadruped.gif){: w="640" } -->

A small quadruped built from scratch, with the full locomotion pipeline running on an ESP32.

- **Real-time architecture**: The dual-core FreeRTOS design keeps communication (Core 0) separate from a fixed-rate locomotion loop (Core 1, 500 Hz – 1 kHz), and the two share commands through a mutex. Network latency never stalls control.
- **Locomotion pipeline**
    1. *Gait sequencer*: trot phase and per-leg swing/stance state, with the cycle time scaled by commanded velocity (including yaw rate)
    2. *Foot placement*: Raibert heuristic
    3. *Trajectory generation*: 5th-order polynomial horizontal swing with zero start/end velocity and acceleration, Bézier lift height, and linear stance motion
    4. *Body kinematics*: roll/pitch/yaw and CoM height applied from the body-ground frame to each shoulder frame
    5. *Analytic inverse kinematics*, then servo output
- **Design fixes**: Swing start and target are latched on the stance-to-swing transition, so per-tick recomputation is gone.
- **Next**: URDF, MuJoCo/Isaac simulation, and SAC-based gait learning with sim-to-real transfer.

`C++` `Eigen` `ESP32` `FreeRTOS` `ESP-IDF` `PlatformIO` `Kinematics`

---

## Visually Steerable VLA for Precision Bimanual Manipulation <small>· KIST ANSUR Lab · 2026.06 – Present</small>

<!-- ![Bimanual cutting demo](/assets/img/projects/vla_cutting.gif){: w="640" } -->

A Vision-Language-Action model that carries out visual cutting goals, set by a person or a VLM, as real bimanual cutting. The model can be steered to a new position or thickness, and it hits the goal precisely.

- Teleoperation data collection with **shared autonomy**: the controller stabilizes the base (waist and head) while the operator does the fine manipulation
- Phase annotation and prompt storage in the data pipeline; synthetic data generation and upsampling
- Evaluation design: error between the goal point and the actual cut point, steerability across different cue positions, and thickness consistency

`VLA` `Imitation Learning` `Teleoperation` `Bimanual Manipulation`

<!-- 공개 가능한 범위(결과 영상, 본인 역할)만 남기세요. -->

---

## ILLO: Multi-pet Smart Feeder <small>· 2025 · Team · Excellence Prize</small>

<!-- ![ILLO](/assets/img/projects/illo.png){: w="640" } -->

An automatic feeder for homes with several pets. It identifies each animal by RFID, so no pet can eat another's food, and portions food by weight.

- **My role**: internal mechanism hardware design, circuit testing, PCB design, and firmware
- RFID per-pet identification, load-cell portion control and leftover tracking, remote feeding through an app
- ESP32 firmware in C++ (Arduino framework)

`ESP32` `C++` `PCB (EasyEDA)` `RFID` `Load cell` `IoT`

---

## Vision Blackboard <small>· 2023 → refactored 2025 · HYPER Club</small>

<!-- ![Vision Blackboard](/assets/img/projects/vision_blackboard.png){: w="640" } -->

Tracks hand motion in 3D with a stereo camera and draws the fingertip path as a smooth spline in real time.

- Camera calibration and undistortion; stereo triangulation for depth
- MediaPipe Hand Landmarker for 2D landmarks, then 3D reconstruction and spline interpolation
- **Refactor**: profiled the Python version, which was too slow for real time, and moved landmark detection and triangulation into C++ modules (pybind11)

`Python` `C++` `OpenCV` `MediaPipe` `pybind11` `Stereo Vision`

---

## Traffic Sign Classification <small>· Course project</small>

<!-- ![Traffic sign classifier](/assets/img/projects/traffic_sign.gif){: w="640" } -->

CNN building blocks written from scratch in NumPy (convolution, pooling, backprop) following CS231n, then used to train a traffic-sign classifier.

`Python` `NumPy` `CNN` `CS231n`
