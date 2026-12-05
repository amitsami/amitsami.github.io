// Single source of truth for SEO / structured data / llms.txt.
// Edit this file (instead of a CMS) to change what search engines and AI crawlers see.

// TODO: change this to your real domain once the site is deployed (no trailing slash).
export const SITE_URL = 'https://amitsami.github.io';

export const globalInfo = {
    siteTitle: 'Amit Hasan Sami | Interactive 3D Portfolio',
    siteDescription:
        'Interactive 3D portfolio of Amit Hasan Sami, a student working on Explainable AI, network intrusion detection and cloud security. Explore projects, skills and contact links.',
    aboutMe:
        'I am Amit Hasan Sami, a student currently working on Explainable AI-based Network Intrusion Detection and Autonomous Cybersecurity for Multi-Cloud Environments. I enjoy turning complex cybersecurity problems into practical and explainable solutions.',
    githubUrl: 'https://github.com/amitsami',
    linkedinUrl: 'https://www.linkedin.com/in/amit-hasan-sami-5128bb2a1',
    facebookUrl: 'https://www.facebook.com/amithsami110',
    instagramUrl: 'https://www.instagram.com/_ahsami1_',
    xUrl: 'https://x.com/amitsami110',
};

export const SKILLS = [
    'Explainable AI (XAI)', 'Network Intrusion Detection', 'Autonomous Cybersecurity',
    'Machine Learning', 'Deep Learning', 'Cloud Computing', 'Cloud Security', 'AI/ML',
    'Cybersecurity', 'Research', 'C', 'C++', 'C#', 'Python', 'Swift', 'Java', 'HTML5', 'Git', 'GitHub',
];

export const projects = [
    {
        title: 'ENG PDF TOOLKIT',
        url: 'https://github.com/amitsami/eng-pdf-toolkit',
        description: 'Python Flask PDF toolkit: merge, split, compress, convert, OCR, edit, sign and protect PDFs.',
        techStack: ['Python', 'Flask', 'JavaScript'],
    },
    {
        title: 'ARENAHUB',
        url: 'https://github.com/amitsami/arenahub',
        description: 'Local-first, customizable gaming tournament command center: squads, brackets, match review, disputes, leaderboards and backups.',
        techStack: ['HTML'],
    },
    {
        title: 'ENGTEMPMAIL',
        url: 'https://github.com/amitsami/engTempmail',
        description: 'A responsive Mint temporary-email website with rich inboxes and subtle interactions.',
        techStack: ['HTML'],
    },
    {
        title: 'STUDENTDESK AIUB',
        url: 'https://github.com/amitsami/studentdesk-aiub',
        description: 'Fast, modern app-style UI for the AIUB Student Portal (phone + PC).',
        techStack: ['CSS'],
    },
    {
        title: 'TELECLOUD DRIVE',
        url: 'https://github.com/amitsami/TeleCloud-Drive',
        description: 'Free unlimited cloud drive powered by your Telegram account.',
        techStack: ['JavaScript'],
    },
    {
        title: 'ZUNEVIO',
        url: 'https://github.com/amitsami/zunevio-releases',
        description: 'Zunéviu for Android: official downloads, changelogs and legal notices.',
        techStack: ['Android'],
    },
];

// n/a for now. Add items here later if you get awards or publish content.
export const studio = [];
export const awards = [];

export const faqList = [
    {
        question: 'Who is Amit Hasan Sami?',
        answer: 'Amit Hasan Sami is a student working on Explainable AI-based Network Intrusion Detection and Autonomous Cybersecurity for Multi-Cloud Environments.',
    },
    {
        question: 'What technologies and skills does Amit Hasan Sami work with?',
        answer: SKILLS.join(', ') + '.',
    },
    {
        question: 'What projects has Amit Hasan Sami built?',
        answer: 'Projects include ENG PDF Toolkit (a Python Flask PDF toolkit), ArenaHub (a gaming tournament command center), engTempmail, StudentDesk AIUB, TeleCloud Drive and Zunevio. All of them are on GitHub at github.com/amitsami.',
    },
    {
        question: 'Is Amit Hasan Sami open to collaboration?',
        answer: 'Yes. He is looking to collaborate on Cybersecurity, AI/ML, XAI, Cloud Security and open-source projects. The best way to reach him is through GitHub or LinkedIn.',
    },
];
