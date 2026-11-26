// Research projects: content + WordPress block markup generator.
// Sources (checked 23 Nov 2026): haislab.com news posts, belearn.swiss project pages,
// bfh.ch project page, snf.ch Spark 2025 announcement, romanrietsche.github.io.
// The generated block markup can be pasted 1:1 into the WordPress Code Editor.

import { LIVE, esc, heading, para, eyebrow, group, buttons } from './blocks.mjs';

const BELEARN = 'https://belearn.swiss/en/research-practice/projects/';
const SNF_NEWS = `${LIVE}/2026/09/28/new-snf-projects-proposal-accepted/`;

export const CURRENT = [
  {
    funder: 'SNSF',
    funderLong: 'Swiss National Science Foundation',
    projects: [
      {
        title: 'Understanding Learners’ Reliance Behaviors on AI and its Effects on Metacognitive Skill Development',
        url: SNF_NEWS,
        meta: 'Granted 2026 · Thiemo Wambsganss, Léane Wettstein, Chenyang Wang',
        text: 'How do learners calibrate their reliance on AI, and how does this affect the development of their metacognitive skills? Advised by experts from TU Graz, KAIST, Cornell University, the University of Kassel and the University of Cambridge.',
      },
      {
        title: 'When to Persist, When to Rework: AI-Supported Goal Reworking During Action Crises',
        url: SNF_NEWS,
        meta: 'Granted 2026 · Roman Rietsche, Andreas Göldi',
        text: 'How AI can support people in goal setting, and help them decide whether to persist with a goal or rework it during an action crisis. Advised by experts from the University of Pennsylvania, LMU Munich and PH Bern.',
      },
    ],
  },
  {
    funder: 'Horizon Europe',
    funderLong: 'European Commission',
    projects: [
      {
        title: 'THRIVE',
        url: `${LIVE}/2026/10/02/start-of-the-european-horizon-project-thrive/`,
        meta: 'Since September 2026 · 4 years · coordinated by BFH (Sanja Tumbas, Thiemo Wambsganss, Roman Rietsche, Nikolaus Obwegeser)',
        text: 'How adolescents across Europe interact with digital technologies, how this affects their well-being, and how the practice of reflection can help them in everyday life.',
      },
    ],
  },
  {
    funder: 'SNSF Spark',
    funderLong: 'Swiss National Science Foundation',
    projects: [
      {
        title: 'AI Support for Learning Processes',
        url: 'https://www.snf.ch/en/GNGPIzQcxMWJcMns/news/spark-2025-112-projects-approved',
        meta: 'Spark 2025 · Thiemo Wambsganss',
        text: 'Whether and how dialogue-based tutoring can support students in developing their reflective writing skills.',
      },
    ],
  },
  {
    funder: 'BeLEARN',
    funderLong: 'Swiss hub for educational research and technology',
    projects: [
      {
        title: 'ArgueMate',
        url: `${BELEARN}arguemate/`,
        meta: 'Jan 2025 – Dec 2026 · Pierre Dillenbourg (EPFL), Chenyang Wang, Thiemo Wambsganss, Léane Wettstein',
        text: 'An AI-powered debate partner that engages students in argumentative discourse to strengthen their critical thinking.',
      },
      {
        title: 'AI-Based Feedback and Psychological Ownership',
        url: `${BELEARN}ai-based-feedback-and-psychological-ownership/`,
        meta: 'Jan – Dec 2026 · Thiemo Wambsganss, Léane Wettstein, with the University of Bern',
        text: 'How AI-supported feedback can help students without undermining their motivation, responsibility and autonomy.',
      },
      {
        title: 'AI Facilitator for Classroom Argumentation',
        url: `${BELEARN}ai-facilitator-for-classroom-argumentation/`,
        meta: 'Starting January 2027 · Chenyang Wang, Kenneth Holstein, Thiemo Wambsganss',
        text: 'A voice-based AI facilitator that supports small-group argumentation and gives teachers actionable insights.',
      },
      {
        title: 'FairGrade: Auditing AI Grading Bias',
        url: `${BELEARN}fairgrade-auditing-ai-grading-bias/`,
        meta: 'Starting January 2027 · Thiemo Wambsganss, Patrick Jermann (EPFL), Jeffrey Avila',
        text: 'How handwriting, submission language and language fluency affect AI-assigned grades, compared with human graders.',
      },
      {
        title: 'AI Oral Exam Coach',
        url: `${BELEARN}ai-oral-exam-coach/`,
        meta: 'Starting January 2027 · Roman Rietsche, Andreas Göldi, Jeffrey Avila, Chenyang Wang',
        text: 'A voice-based AI coach that helps university students practise for oral exams with their course materials.',
      },
    ],
  },
];

export const PAST = [
  {
    funder: 'Innosuisse',
    funderLong: 'Swiss Innovation Agency',
    projects: [
      {
        title: 'Reflective Writing for Personal Development: Leveraging AI for Scalable Learning',
        url: 'https://www.bfh.ch/en/research/research-projects/2024-748-836-569/',
        meta: 'Aug 2024 – Jan 2026 · Roman Rietsche, Thiemo Wambsganss, with the start-up Rflect',
        text: 'An AI-powered conversational reflection guide and journey dashboard that scale personalised feedback on reflective writing to thousands of learners.',
      },
    ],
  },
  {
    funder: 'BFH HDT',
    funderLong: 'Humane Digital Transformation, Bern University of Applied Sciences',
    projects: [
      {
        title: 'DigiBot',
        url: 'https://romanrietsche.github.io/project/digit_bot/',
        meta: 'Roman Rietsche',
        text: 'An AI chatbot that personalises standardised self-assessments of digital competences to each person’s profile.',
      },
      {
        title: 'Information Sharing in the Metaverse',
        url: 'https://romanrietsche.github.io/project/hdt_metaverse/',
        meta: 'Roman Rietsche',
        text: 'Lab experiments on how bystanders and immersion (laptop vs. VR headset) affect what people disclose about themselves in virtual environments.',
      },
    ],
  },
  {
    funder: 'BeLEARN',
    funderLong: 'Swiss hub for educational research and technology',
    projects: [
      {
        title: 'AI-Based Feedback for Reflective Writing',
        url: `${BELEARN}ai-based-feedback-for-reflective-writing/`,
        meta: 'Apr – Sep 2026 · Thiemo Wambsganss, Katja Pott, with Rflect',
        text: 'Adaptive AI feedback that helps students in Swiss upper secondary education improve their reflective writing.',
      },
      {
        title: 'Conversational AI-Driven Coach',
        url: `${BELEARN}conversational-ai-driven-coach/`,
        meta: '2025 · Roman Rietsche, Andreas Göldi, with HSG and the University of Pennsylvania',
        text: 'A GPT-based Socratic tutor piloted in a University of Bern statistics course, comparing two tutoring strategies.',
      },
      {
        title: 'Deepfake Literacy in Education',
        url: `${BELEARN}deepfake-literacy-in-education/`,
        meta: 'Jan – Nov 2025 · Thiemo Wambsganss, Livia Müller, with PHSG',
        text: 'Laid the groundwork for deepfake literacy education, based on research and educators’ insights.',
      },
      {
        title: 'Enhancing Creativity in VET with AI',
        url: `${BELEARN}enhancing-creativity-in-vet-with-ai/`,
        meta: '2024 – 2025 · Thiemo Wambsganss, Livia Müller, with KTH and EPFL',
        text: 'How generative AI can strengthen creative confidence, idea diversity and design quality in vocational education.',
      },
      {
        title: 'Conversational Agents in Reflective Writing',
        url: `${BELEARN}conversational-agents-in-reflective-writing/`,
        meta: '2024 · Thiemo Wambsganss, with EPFL',
        text: 'A conversational agent and journey dashboard that support personalised reflective writing in university courses.',
      },
      {
        title: 'AI Engine for Digital Competences Assessment',
        url: `${BELEARN}ai-engine-for-digital-competences-assessment/`,
        meta: '2024 · Roman Rietsche, Nikolaus Obwegeser, with PHBern',
        text: 'Used large language models to add context to situational judgement tests that assess digital competences.',
      },
      {
        title: 'Serious Game for Entrepreneurial Skills Training',
        url: `${BELEARN}serious-game-for-entrepreneurial-skills-training/`,
        meta: 'Jun 2022 – Apr 2025 · led by Susan Müller, with Thiemo Wambsganss, EPFL and PH Schwyz',
        text: 'A modular, scenario-based serious game that introduces apprentices to entrepreneurship.',
      },
      {
        title: 'CADR – Conversational Agent for Digital Responsibility',
        url: `${BELEARN}cadr-conversational-agent-for-digital-responsibility/`,
        meta: '2023 · led by Nikolaus Obwegeser, with Thiemo Wambsganss and the University of Twente',
        text: 'Built an international consortium and a research agenda on digital responsibility in education.',
      },
    ],
  },
];

// ---------- Block markup ----------
// "Research projects" on the Research page: a pill toggle (Ongoing / Past) over a grid of project cards.
// The toggle links to #ongoing / #past and the stylesheet shows one panel at a time: pure CSS, so it
// also works in WordPress without a plugin. Each card: funder chip and dates, title, description,
// people, and a link to the project page.
const projectCard = (g, p) => {
  const [when, ...who] = p.meta.split(' · ');
  return group(
    [
      para(`<span class="hais-chip">${esc(g.funder)}</span> ${esc(when)}`, { className: 'hais-card-meta' }),
      heading(3, `<a href="${p.url}">${esc(p.title)}</a>`),
      para(esc(p.text)),
      who.length && para(esc(who.join(' · ')), { className: 'hais-card-people' }),
    ]
      .filter(Boolean)
      .join('\n\n'),
    { className: 'hais-card hais-project', layout: 'default' },
  );
};

const count = (groups) => groups.reduce((n, g) => n + g.projects.length, 0);

const panel = (anchor, title, groups) =>
  group(
    [
      heading(3, title, { className: 'screen-reader-text' }),
      group(groups.flatMap((g) => g.projects.map((p) => projectCard(g, p))).join('\n\n'), {
        className: 'hais-card-grid',
        layout: { type: 'grid', columnCount: 3 },
      }),
    ].join('\n\n'),
    { anchor, align: 'wide', className: 'hais-tab-panel', layout: 'default' },
  );

/** "Research projects" section of the Research page (replaces "Research project [under construction]"). */
export function researchProjectsBlocks() {
  return group(
    [
      eyebrow('What we work on'),
      heading(2, 'Research projects'),
      para(
        'Our projects investigate how AI can support people in learning, reflecting and thinking critically. They are funded by the SNSF, the European Commission (Horizon Europe), Innosuisse, BeLEARN and BFH, and run with partners from research, education and industry.',
        { className: 'hais-lead' },
      ),
      buttons(
        [
          { label: `Ongoing ${count(CURRENT)}`, href: '#ongoing' },
          { label: `Past ${count(PAST)}`, href: '#past' },
        ],
        { className: 'hais-tabs' },
      ),
      panel('ongoing', 'Ongoing projects', CURRENT),
      panel('past', 'Past projects', PAST),
    ].join('\n\n'),
    { align: 'wide', className: 'hais-research-projects', layout: 'default' },
  );
}
