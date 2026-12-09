---
title: Vision Blackboard
order: 4
org: HYPER Club
kind: Team project
period: 2023, refactored 2025
role: Junior team member, later led the performance refactor
summary: Draw in the air. A stereo camera tracks your fingertip in 3D and renders its path in real time.
stack: [Python, C++, OpenCV, MediaPipe, pybind11]
# image: /projects/vision-blackboard.png
---

## Overview

A HYPER (robotics and vision club) project. It reconstructs hand motion in 3D from stereo video and draws the fingertip's path as a smooth curve.

## Pipeline

1. **Camera calibration** from intrinsic parameters, then **undistortion**
2. **Hand tracking**: 2D landmarks with MediaPipe Tasks Hand Landmarker
3. **Depth**: stereo **triangulation** to recover 3D points
4. **Smoothing**: spline interpolation of the 3D fingertip path
5. **3D visualization**

## Refactor (2025)

The original Python version was too slow for real-time use. I profiled it and then:

- Moved to the current **MediaPipe Tasks** API, since the legacy hand solution is no longer supported
- Rewrote landmark detection and triangulation (`cv::triangulatePoints`) as **C++ modules**, called from Python through **pybind11**, which cut data-copy overhead
