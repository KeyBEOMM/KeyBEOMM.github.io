---
title: Projects
icon: fas fa-robot
order: 2
---

<!--
  각 프로젝트는 같은 구조의 카드예요.
  GIF/사진이 생기면: assets/img/projects/ 에 넣고, 해당 카드의 <div class="pj-media ..."> 안의 <i> 아이콘을
  <img src="/assets/img/projects/파일명.gif" alt="..."> 로 바꾸면 됩니다.
  링크가 생기면: Stack 아래에 <dt>Links</dt><dd><a href="...">GitHub</a> · <a href="...">Video</a></dd> 를 추가하세요.
-->

<style>
.pj{display:grid;grid-template-columns:132px minmax(0,1fr);gap:20px;padding:22px;margin:0 0 22px;border:1px solid var(--card-border-color,rgba(0,0,0,.1));border-radius:12px;background:var(--card-bg,transparent)}
.pj-media{border-radius:10px;height:132px;align-self:start;display:flex;align-items:center;justify-content:center;font-size:40px;overflow:hidden}
.pj-media img{width:100%;height:100%;object-fit:cover;display:block}
.pj-media.c1{background:rgba(29,158,117,.12);color:#1d9e75}.pj-media.c2{background:rgba(127,119,221,.14);color:#7f77dd}
.pj-media.c3{background:rgba(216,90,48,.12);color:#d85a30}.pj-media.c4{background:rgba(55,138,221,.12);color:#378add}.pj-media.c5{background:rgba(136,135,128,.14);color:#888780}
.pj h2{margin:0 0 2px!important;font-size:1.3rem;line-height:1.35}
.pj-meta{font-size:.9rem;color:var(--text-muted-color,#6c757d);margin:0 0 14px}
.pj-meta .pj-badge{display:inline-block;font-size:.78rem;padding:1px 8px;border-radius:6px;margin-left:6px;background:rgba(55,138,221,.12);color:#2f78c4;font-weight:600}
.pj-f{display:grid;grid-template-columns:64px minmax(0,1fr);gap:6px 14px;margin:0;font-size:.97rem;line-height:1.6}
.pj-f dt{color:var(--text-muted-color,#6c757d);font-weight:400;font-size:.88rem;padding-top:2px}
.pj-f dd{margin:0}
.pj-f ul{margin:0;padding-left:18px}.pj-f li{margin:0 0 3px}
.pj-stack{display:flex;flex-wrap:wrap;gap:6px}
.pj-stack span{font-size:.82rem;padding:1px 9px;border-radius:6px;border:1px solid var(--card-border-color,rgba(0,0,0,.12));white-space:nowrap}
.pj details{margin-top:14px;font-size:.95rem}
.pj summary{cursor:pointer;color:var(--link-color,#0056b2);font-size:.9rem}
.pj details ol,.pj details ul{margin:8px 0 0;padding-left:20px}
.pj-links{margin-top:12px;font-size:.9rem}
@media (max-width:576px){.pj{grid-template-columns:minmax(0,1fr);padding:16px}.pj-media{height:auto;min-height:64px;font-size:28px}.pj-media img{height:auto}.pj-f{grid-template-columns:minmax(0,1fr);gap:2px}.pj-f dd{margin-bottom:8px}}
</style>

<div class="pj" id="vla">
  <div class="pj-media c1"><i class="fas fa-hands"></i></div>
  <div>
    <h2>Visually Steerable VLA for Precision Bimanual Manipulation</h2>
    <p class="pj-meta">KIST ANSUR Lab · 2026.06 – Present · Research<span class="pj-badge">In progress</span></p>
    <dl class="pj-f">
      <dt>Goal</dt>
      <dd>Turn visual cutting goals, set by a person or a VLM, into precise real-world bimanual cutting that can be steered to a new position or thickness.</dd>
      <dt>Role</dt>
      <dd>Undergraduate researcher: data collection pipeline, synthetic data, evaluation design</dd>
      <dt>Key</dt>
      <dd><ul>
        <li>Shared-autonomy teleoperation: the controller holds the base (waist and head) steady while the operator does the fine manipulation</li>
        <li>Phase annotation and prompt storage built into the data pipeline</li>
        <li>Synthetic data generation and upsampling to widen the goal distribution</li>
      </ul></dd>
      <dt>Stack</dt>
      <dd class="pj-stack"><span>PyTorch</span><span>VLA</span><span>Imitation Learning</span><span>Unitree G1</span><span>Manus Gloves</span><span>VIVE Tracker</span></dd>
    </dl>
    <details>
      <summary>Evaluation design</summary>
      <ul>
        <li>Accuracy: error between the goal point and the actual cut point</li>
        <li>Steerability: the same start pose with different cue positions</li>
        <li>Thickness consistency across thin and thick cutting goals</li>
      </ul>
    </details>
  </div>
</div>

<div class="pj" id="quadruped">
  <div class="pj-media c2"><i class="fas fa-dog"></i></div>
  <div>
    <h2>Quadruped Robot on ESP32</h2>
    <p class="pj-meta">2026 – Present · Personal<span class="pj-badge">In progress</span></p>
    <dl class="pj-f">
      <dt>Goal</dt>
      <dd>A small quadruped built from scratch, with the full locomotion stack running on a low-cost microcontroller.</dd>
      <dt>Role</dt>
      <dd>Solo: system design, firmware, kinematics, hardware</dd>
      <dt>Key</dt>
      <dd><ul>
        <li>Dual-core FreeRTOS split: communication on Core 0, a fixed-rate locomotion loop (500 Hz – 1 kHz) on Core 1, sharing commands through a mutex</li>
        <li>Trot gait sequencer, Raibert-heuristic foot placement, 5th-order polynomial and Bézier swing trajectories</li>
        <li>Body kinematics and analytic inverse kinematics down to servo output</li>
      </ul></dd>
      <dt>Next</dt>
      <dd>URDF, simulation in Isaac Lab, and SAC-based gait learning with sim-to-real transfer</dd>
      <dt>Stack</dt>
      <dd class="pj-stack"><span>C++</span><span>Eigen</span><span>ESP32</span><span>FreeRTOS</span><span>ESP-IDF</span><span>PlatformIO</span></dd>
    </dl>
    <details>
      <summary>Locomotion pipeline</summary>
      <ol>
        <li>Gait sequencer: trot phase and per-leg swing/stance state, with cycle time scaled by commanded velocity, yaw rate included</li>
        <li>Foot placement: Raibert heuristic</li>
        <li>Trajectory generation: zero start/end velocity and acceleration for swing, Bézier lift height, linear stance motion</li>
        <li>Body kinematics: roll, pitch, yaw and CoM height from the body-ground frame to each shoulder frame</li>
        <li>Analytic IK, then servo output. Swing start and target are latched once per step, so nothing is recomputed every tick</li>
      </ol>
    </details>
  </div>
</div>

<div class="pj" id="illo">
  <div class="pj-media c3"><i class="fas fa-paw"></i></div>
  <div>
    <h2>ILLO: Multi-pet Smart Feeder</h2>
    <p class="pj-meta">2025 · Team</p>
    <dl class="pj-f">
      <dt>Goal</dt>
      <dd>An automatic feeder for homes with several pets, so no animal can eat another's food.</dd>
      <dt>Role</dt>
      <dd>Internal mechanism design, circuit testing, PCB design, firmware</dd>
      <dt>Key</dt>
      <dd><ul>
        <li>RFID tags identify each pet</li>
        <li>Load cell measures each portion and the leftovers, to track eating habits</li>
        <li>Remote feeding from an app</li>
      </ul></dd>
      <dt>Result</dt>
      <dd>Excellence Prize, Artful Software Competition (예술적인소프트웨어), 2025.10</dd>
      <dt>Stack</dt>
      <dd class="pj-stack"><span>ESP32</span><span>C++</span><span>PCB (EasyEDA)</span><span>RFID</span><span>Load cell</span></dd>
    </dl>
  </div>
</div>

<div class="pj" id="vision-blackboard">
  <div class="pj-media c4"><i class="fas fa-hand-pointer"></i></div>
  <div>
    <h2>Vision Blackboard</h2>
    <p class="pj-meta">2023, refactored 2025 · HYPER Club</p>
    <dl class="pj-f">
      <dt>Goal</dt>
      <dd>Draw in the air: track a fingertip in 3D with a stereo camera and render its path in real time.</dd>
      <dt>Role</dt>
      <dd>Junior team member, later led the performance refactor</dd>
      <dt>Key</dt>
      <dd><ul>
        <li>Stereo calibration, undistortion, and triangulation for depth</li>
        <li>MediaPipe hand landmarks to 3D points, smoothed with spline interpolation</li>
        <li>Moved the bottlenecks from Python to C++ modules with pybind11</li>
      </ul></dd>
      <dt>Stack</dt>
      <dd class="pj-stack"><span>Python</span><span>C++</span><span>OpenCV</span><span>MediaPipe</span><span>pybind11</span></dd>
    </dl>
  </div>
</div>

<div class="pj" id="traffic-sign">
  <div class="pj-media c5"><i class="fas fa-traffic-light"></i></div>
  <div>
    <h2>Traffic Sign Classification</h2>
    <p class="pj-meta">Course project · Individual</p>
    <dl class="pj-f">
      <dt>Goal</dt>
      <dd>Understand CNNs by building one without a deep learning framework.</dd>
      <dt>Key</dt>
      <dd><ul>
        <li>Convolution, pooling, and backprop written from scratch in NumPy, following CS231n</li>
        <li>Trained and evaluated as a traffic-sign classifier</li>
      </ul></dd>
      <dt>Stack</dt>
      <dd class="pj-stack"><span>Python</span><span>NumPy</span><span>CNN</span></dd>
    </dl>
  </div>
</div>
