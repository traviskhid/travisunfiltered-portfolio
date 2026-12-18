export interface DisciplineItem {
  code: string;
  title: string;
  description: string;
  iconName: 'code' | 'compass-drafting' | 'video' | 'microphone-lines';
  bullets: string[];
  tags: string[];
}

export const DISCIPLINES: DisciplineItem[] = [
  {
    code: '01 / Engineering',
    title: 'Mobile & Web Engineering',
    description:
      'Full-lifecycle development of native iOS applications, cross-platform mobile apps, and responsive web platforms grounded in computer science fundamentals at Central University.',
    iconName: 'code',
    bullets: [
      'iOS & Android Apps (Swift, Flutter, React Native)',
      'Real-time Cloud Backends, Auth & Booking Systems',
      'Algorithmic Problem Solving in Python & C++',
    ],
    tags: ['Swift', 'Flutter', 'React Native', 'TypeScript', 'Firebase', 'Python', 'C++'],
  },
  {
    code: '02 / Brand & UI',
    title: 'UI/UX & Brand Identity',
    description:
      'Disciplined corporate brand architecture, flat 2D geometric vector logos, interactive product interfaces, and custom 3D visual assets built for immediate market credibility.',
    iconName: 'compass-drafting',
    bullets: [
      'Flat 2D Vector Logos & Corporate Brand Guidelines',
      'High-Conversion Mobile & Web UI Systems in Figma',
      'Commercial Print Layouts & Blender 3D Asset Modeling',
    ],
    tags: ['Figma', 'Adobe Photoshop 2025', 'Blender 3D', 'Canva'],
  },
  {
    code: '03 / Production',
    title: 'Mobile Videography & Photography',
    description:
      'Natural camera-shot realism paired with sharp editorial pacing in CapCut—producing commercial reels, executive portraits, event recaps, and campus street media.',
    iconName: 'video',
    bullets: [
      'Commercial Brand Reels & Product Videography',
      'Studio Portraits, Commercial & Event Photography',
      'Precision CapCut Editorial Pacing, Audio & Color',
    ],
    tags: ['CapCut Editorial', 'Commercial Shoots', 'Studio Lighting'],
  },
  {
    code: '04 / Entertainment & Media',
    title: 'Entertainment Blogging & Culture',
    description:
      'Producing high-engagement entertainment commentary, pop-culture breakdowns, celebrity news, and campus street interviews through TravisUnfiltered.',
    iconName: 'microphone-lines',
    bullets: [
      'Entertainment News, Celebrity Updates & Pop-Culture Commentary',
      'Campus Street Interviews, Lifestyle & Viral Storytelling',
      'Brand Sponsorships, Event Coverage & Digital Campaigns',
    ],
    tags: ['TravisUnfiltered', '@travisunfiltered2', 'Entertainment Media'],
  },
];

export const HERO_CREDENTIALS = [
  { label: '01 / Engineering', value: 'Swift, Flutter & React Native' },
  { label: '02 / Brand & UI', value: 'Figma, Photoshop & Blender' },
  { label: '03 / Production', value: '4K Mobile Video & Studio' },
  { label: '04 / Media & Studio', value: 'TravisUnfiltered Media' },
];

export const ENGAGEMENT_STEPS = [
  {
    step: '1',
    title: 'Discovery & Technical Scoping',
    description:
      'Clear milestones, deliverables, and transparent timelines before production begins.',
  },
  {
    step: '2',
    title: 'Iterative Design & Engineering',
    description:
      'Interactive Figma prototypes, clean typed codebases, or raw-to-graded video drafts.',
  },
  {
    step: '3',
    title: 'Deployment & Brand Handover',
    description:
      'Production app hosting, organized source files, vector kits, and post-launch support.',
  },
];

export const SOCIAL_CHANNELS = [
  {
    id: 'tiktok',
    title: 'TikTok — TravisUnfiltered',
    handle: '@travisunfiltered2',
    url: 'https://www.tiktok.com/@travisunfiltered2',
    platform: 'tiktok' as const,
    darkBg: true,
  },
  {
    id: 'telegram',
    title: 'Telegram — TravisUnfiltered Community',
    handle: '@trzonage • @traviskhid',
    url: 'https://t.me/trzonage',
    platform: 'telegram' as const,
    darkBg: false,
  },
  {
    id: 'snapchat',
    title: 'Snapchat — Daily Behind-The-Scenes',
    handle: '@traviskhiid',
    url: 'https://www.snapchat.com/add/traviskhiid',
    platform: 'snapchat' as const,
    darkBg: false,
  },
];
