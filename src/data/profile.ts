// Everything at the top of the home page lives here.

export const profile = {
  name: 'Gibeom Kim',
  nameLocal: '김기범',
  tagline: 'Robot learning · Humanoid · Dexterous manipulation · Tool manipulation · Embedded control',
  photo: '', // e.g. '/profile.jpg' after putting the photo in public/
  links: [
    { name: 'Email', url: 'mailto:kgbkelvin@naver.com' },
    { name: 'GitHub', url: 'https://github.com/KeyBEOMM' },
    { name: 'LinkedIn', url: 'https://www.linkedin.com/in/gibeom-kim-631254429/' },
    { name: 'Blog', url: '/blog/' },
  ],
};

export const careers = [
  { org: 'KIST, ANSUR Lab', role: 'Undergraduate Researcher', period: '2026.06 – Present', url: 'https://ansurlab.github.io/' },
  { org: 'Kyung Hee University', role: 'B.S. Software Convergence', period: '2022.03 – 2028.02' },
];

export const skills = [
  { group: 'Languages', items: ['Python', 'C++'] },
  { group: 'Robot Learning & ML', items: ['PyTorch', 'Hugging Face (Transformers, Diffusers, LeRobot)'] },
  { group: 'Simulation', items: ['NVIDIA Isaac Sim', 'Isaac Lab'] },
  { group: 'Hardware', items: ['Unitree G1', 'Manus Gloves', 'VIVE Tracker'] },
  { group: 'Tools', items: ['Git', 'Linux', 'SLURM'] },
];
