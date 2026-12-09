---
title: CV
icon: fas fa-id-card
order: 1
---

<!-- TODO(GI-BEOM): [ ]로 표시된 항목을 채운 뒤 배포하세요. 확실하지 않은 줄은 지우세요. -->

**Gibeom Kim (김기범)** · Undergraduate, Robotics & Software  
[kgbkelvin@naver.com](mailto:kgbkelvin@naver.com) · [LinkedIn](https://www.linkedin.com/in/gibeom-kim-631254429/) · [GitHub](https://github.com/KeyBEOMM) · [Velog](https://velog.io/@kgbkelvin)
<!-- · [CV PDF](/assets/cv/Gibeom_Kim_CV.pdf) -->

I build robots end to end, from embedded firmware and real-time control to learning-based manipulation.
My current focus is **legged locomotion** and **Vision-Language-Action (VLA) models for precise manipulation**.

## Research Interests

- Legged locomotion: gait planning, kinematics, sim-to-real reinforcement learning
- Robot learning for manipulation: VLA models, imitation learning, data generation
- Real-time embedded systems for robot control (RTOS, dual-core scheduling)

## Education

**Kyung Hee University**, B.S. in Software Convergence · Future Automotive & Robotics Track <span style="float:right">2022.03 – 2028.02 (expected)</span>
- GPA: 3.92 / 4.3

## Research Experience

**[ANSUR Lab](https://ansurlab.github.io/), Korea Institute of Science and Technology (KIST)**, Undergraduate Researcher <span style="float:right">2026.06 – Present</span>  
*Advanced Manipulation System & Humanoid Robotics Lab · Advisor: Dr. Sungwook Yang*
- Researching a visually steerable VLA model that executes human- or VLM-specified spatial goals for precise bimanual tool use (cutting).
- Built a teleoperation data pipeline with shared autonomy: a controller holds the base (waist and head) steady during fine phases while the operator handles precision manipulation, which stabilizes observations and normalizes the data distribution.
- Working on synthetic data generation and upsampling, plus evaluation of steerability and goal accuracy.

## Projects

See the [Projects](/projects/) page for details.

- **Quadruped Robot (ESP32)**: Full locomotion stack on a dual-core FreeRTOS controller: gait sequencer, Raibert-heuristic foot placement, swing/stance trajectories, body kinematics, analytic IK. *(in progress)*
- **ILLO, Multi-pet Smart Feeder**: Hardware design, PCB and firmware for an RFID-based feeder that tells pets apart, with load-cell portion control. *Excellence Prize*
- **Vision Blackboard**: Stereo-camera 3D hand tracking with calibration, triangulation and spline-based trajectory drawing; moved the bottlenecks to C++ (pybind11).
- **Traffic Sign Classification**: CNN layers (convolution, pooling) written from scratch in NumPy following CS231n, trained as a traffic-sign classifier.

## Honors & Awards

- Excellence Prize (우수상), [Competition name], 2025: ILLO smart pet feeder

## Activities

- **HYPER** (robotics & vision club), [Member], [YYYY – YYYY]

## Skills

- **Languages**: Python, C++, C
- **Robot Learning & Simulation**: NVIDIA Isaac Lab, Isaac Sim
- **Robotics & Vision**: Eigen, OpenCV, MediaPipe, NumPy, pybind11
- **Embedded**: ESP32, FreeRTOS, ESP-IDF, PlatformIO, Arduino
- **Hardware**: Circuit design and PCB (EasyEDA), 3D printing
- **Tools**: Git, Linux
