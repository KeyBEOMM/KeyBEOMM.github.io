// Everything shown at the top of the home page lives here.
// Edit this file to change your intro, interests, skills, links, or news.

export const profile = {
  name: 'Gibeom Kim',
  nameLocal: '김기범',
  role: 'Undergraduate Researcher, KIST ANSUR Lab',
  school: 'B.S. Software Convergence, Kyung Hee University',
  photo: '', // e.g. '/profile.jpg' after putting the photo in public/
  intro: [
    'I build robots end to end, from embedded firmware and real-time control to learning-based manipulation.',
    'At KIST I work on Vision-Language-Action models for precise bimanual manipulation. On my own, I am building a quadruped robot from scratch.',
  ],
  links: [
    { name: 'Email', url: 'mailto:kgbkelvin@naver.com', label: 'kgbkelvin@naver.com' },
    { name: 'GitHub', url: 'https://github.com/KeyBEOMM' },
    { name: 'LinkedIn', url: 'https://www.linkedin.com/in/gibeom-kim-631254429/' },
    { name: 'Blog', url: '/blog/' },
  ],
};

export const interests = [
  { title: 'Robot learning for manipulation', detail: 'VLA models, imitation learning, teleoperation data' },
  { title: 'Legged locomotion', detail: 'Gait planning, kinematics, sim-to-real reinforcement learning' },
  { title: 'Real-time robot systems', detail: 'Embedded control, RTOS, hardware integration' },
];

export const skills = [
  { group: 'Languages', items: ['Python', 'C++'] },
  { group: 'Robot Learning & ML', items: ['PyTorch', 'Hugging Face (Transformers, Diffusers, LeRobot)'] },
  { group: 'Simulation', items: ['NVIDIA Isaac Sim', 'Isaac Lab'] },
  { group: 'Hardware', items: ['Unitree G1', 'Manus Gloves', 'VIVE Tracker'] },
  { group: 'Tools', items: ['Git', 'Linux', 'SLURM'] },
];

export const news = [
  { date: '2026.06', text: 'Joined the ANSUR Lab at KIST as an undergraduate researcher.' },
  { date: '2025.10', text: 'ILLO, our multi-pet smart feeder, won the Excellence Prize at the Artful Software Competition.' },
];
