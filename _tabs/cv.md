---
title: CV
icon: fas fa-id-card
order: 1
---

<!-- TODO(GI-BEOM): [ ]로 표시된 항목을 채운 뒤 배포하세요. 확실하지 않은 줄은 지우세요. -->

**Gibeom Kim (김기범)** · Undergraduate, Robotics & Software  
[kgbkelvin@naver.com](mailto:kgbkelvin@naver.com) · [GitHub](https://github.com/KeyBEOMM) · [Velog](https://velog.io/@kgbkelvin)
<!-- · [CV PDF](/assets/cv/Gibeom_Kim_CV.pdf) -->

I build robots end to end, from embedded firmware and real-time control to learning-based manipulation.
My current focus is **legged locomotion** and **Vision-Language-Action (VLA) models for precise manipulation**.

## Research Interests

- Legged locomotion: gait planning, kinematics, sim-to-real reinforcement learning
- Robot learning for manipulation: VLA models, imitation learning, data generation
- Real-time embedded systems for robot control (RTOS, dual-core scheduling)

## Education

**[University Name]**, B.S. in [Major] · [Future Automotive & Robotics Track] <span style="float:right">[2022.03 – Present]</span>
- GPA: [x.xx / 4.5]
- Relevant coursework: Reinforcement Learning, Deep Learning, Robotics (Dynamics, Mobile Robots), [Embedded Systems], [Control Engineering]

## Research Experience

**[Lab Name], [Institution]**, Undergraduate Researcher <span style="float:right">[YYYY.MM – Present]</span>
- Researching a visually steerable VLA model that executes human- or VLM-specified spatial goals for precise bimanual tool use (cutting).
- Built a teleoperation data pipeline with shared autonomy: a controller holds the base (waist and head) steady during fine phases while the operator handles precision manipulation, which stabilizes observations and normalizes the data distribution.
- Working on synthetic data generation and upsampling, plus evaluation of steerability and goal accuracy.

<!-- KIST 경력이 확정되면 여기에 추가:
**Korea Institute of Science and Technology (KIST)**, Research Intern <span style="float:right">[YYYY.MM – YYYY.MM]</span>
- ...
-->

## Projects

See the [Projects](/projects/) page for details.

- **Quadruped Robot (ESP32)**: Full locomotion stack on a dual-core FreeRTOS controller: gait sequencer, Raibert-heuristic foot placement, swing/stance trajectories, body kinematics, analytic IK. *(in progress)*
- **ILLO, Multi-pet Smart Feeder**: Hardware design, PCB and firmware for an RFID-based feeder that tells pets apart, with load-cell portion control. *[Award: Excellence Prize, (competition name)]*
- **Vision Blackboard**: Stereo-camera 3D hand tracking with calibration, triangulation and spline-based trajectory drawing; moved the bottlenecks to C++ (pybind11).
- **Traffic Sign Classification**: CNN layers (convolution, pooling) written from scratch in NumPy following CS231n, trained as a traffic-sign classifier.

## Honors & Awards

- [Excellence Prize (우수상)], [Competition / Course name], [YYYY]: ILLO smart pet feeder

## Activities

- **HYPER** (robotics & vision club), [Member], [YYYY – YYYY]

## Skills

- **Languages**: C++, Python, C
- **Robotics & ML**: Eigen, OpenCV, MediaPipe, NumPy, PyTorch[?], ROS 2[?], MuJoCo[?]
- **Embedded**: ESP32, FreeRTOS, ESP-IDF, PlatformIO, Arduino
- **Hardware**: Circuit design and PCB (EasyEDA), 3D printing, [Fusion 360]
- **Tools**: Git, Linux, pybind11
