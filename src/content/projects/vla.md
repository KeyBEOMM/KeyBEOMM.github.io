---
title: Visually Steerable VLA for Precision Bimanual Manipulation
order: 1
# 논문 제출 전 연구라서 공개 범위를 확인하세요. 세부 방법론과 벤치마크 이름은 일부러 넣지 않았어요.
org: KIST ANSUR Lab
kind: Research
period: 2026.06 – Present
status: In progress
role: "Undergraduate researcher: data collection pipeline, synthetic data, evaluation design"
summary: Turning visual cutting goals, set by a person or a VLM, into precise bimanual cutting that can be steered to a new position or thickness.
stack: [PyTorch, VLA, Imitation Learning, Unitree G1, Manus Gloves, VIVE Tracker]
# image: /projects/vla.gif
# links:
#   - name: Video
#     url: https://...
---

## Overview

The goal is a Vision-Language-Action (VLA) model that carries out a visual cutting goal, set by a person or a VLM, as real bimanual cutting. Two questions drive the work: does the cut move when the goal moves (**steerability**), and how close does the cut land to the goal (**accuracy**)?

Cutting makes this hard:

- **Irreversible state change**: every cut changes the object, and one failure ruins the whole task.
- **Millimeter alignment**: hand, tool, and object have to line up precisely with the goal.
- **Repeated look-alike scenes**: the policy has to tell nearly identical moments apart and still choose the right action.

## What I worked on

- **Shared-autonomy teleoperation**: The controller holds the base (waist and head) in a stable pose during fine phases, and the operator handles only the precision manipulation. Splitting the roles this way steadies the observations and normalizes the data distribution.
- **Data pipeline**: Phase annotation, with prompts stored alongside each demonstration.
- **Synthetic data**: Generation and upsampling to widen the range of goals the model sees.

## Evaluation design

- **Accuracy**: error between the goal point and the actual cut point
- **Steerability**: the same start pose given different cue positions
- **Consistency**: number of cuts and evenness of thickness for thin and thick goals
