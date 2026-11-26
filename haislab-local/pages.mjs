// Page content for Research, Teaching and Collaborations: each page is rebuilt from the content the live
// site already has (haislab.com, downloaded 26 Nov 2026) plus the changes made in this repo (see README).
// Each function returns WordPress block markup for the page's Code editor. The homepage keeps the
// official page and is only edited (edits.mjs).

import { LIVE, esc, heading, para, eyebrow, column, columns, group, image, buttons, list } from './blocks.mjs';
import { researchProjectsBlocks } from './projects.mjs';
import { talksSectionBlocks } from './talks.mjs';

const UP = `${LIVE}/wp-content/uploads/`;

// The award paragraphs for the Prompt Engineering course.
// Source: BFH news "Auszeichnung für exzellente Hochschullehre: Drei innovative Projekte gewinnen
// Lehrpreis", 3 July 2026, https://www.bfh.ch/de/aktuell/news/2026/lehrpreis-burgergemeinde-bern-2026/
export const PROMPT_ENGINEERING_BLOCKS = [
  para(
    'Students learn to use generative AI not just as users, but in a reflective, responsible and innovation-oriented way. The course follows a blended-learning approach in which on-site and online phases are closely aligned. Working in teams, students build their own prototypes based on prompt engineering for concrete problems from their everyday lives.',
  ),
  para(
    'A key feature is the use of AI feedback loops: <em>Rflect</em>, a tool developed by the lecturers, gives students feedback on their work, which is deliberately combined with peer and lecturer feedback to encourage critical reflection on AI output. Prompt engineering is taught as a strategic, creative and responsible practice.',
  ),
].join('\n\n');

// ------------------------------------------------------------------ Research (/publications-2/)
export function researchBlocks() {
  return [
    researchProjectsBlocks(),
    group(
      [
        eyebrow('Focus'),
        heading(2, 'Research focus'),
        // Caption: the three areas named in the diagram itself.
        image(`${UP}2024/04/screenshot-2024-04-04-at-16.18.52.png?w=1600`, 'Research focus diagram', {
          className: 'hais-figure',
          caption: 'Modelling of human skills with NLP and ML; ethical design with bias and trust; human-centred information systems.',
        }),
      ].join('\n\n'),
      { align: 'wide', className: 'hais-section', layout: 'default' },
    ),
    group(
      columns(
        [
          column(
            [
              eyebrow('Publications'),
              heading(2, 'Where we publish'),
              para(`Explore our collection of papers acknowledged in various conferences and journals <a href="${LIVE}/publications/">here</a>.`, {
                className: 'hais-lead',
              }),
              para('We publish our work in different domains such as Human-Computer Interaction, Information Systems, and AI Research.'),
              buttons([{ label: 'All publications', href: `${LIVE}/publications/` }]),
            ].join('\n\n'),
            { width: '45%' },
          ),
          column(
            image(`${UP}2024/03/screenshot_2024-03-26_at_18.29.53-removebg-preview.png`, 'Conference logos: ACL, EMNLP, AFNLP and CHI, 2020 to 2024', {
              className: 'hais-figure hais-figure-white',
            }),
            { width: '55%' },
          ),
        ],
        { className: 'hais-split' },
      ),
      { align: 'full', className: 'hais-band-soft' },
    ),
    group(
      [
        eyebrow('Our approach'),
        heading(2, 'Human-Centered Prompt Engineering'),
        para(
          `Our approach to prompt engineering is based on Design Thinking and User-Centered Design. For more details, you can read our article on Human-Centered Prompt Engineering <a href="${LIVE}/human-centered-prompt-engineering/">here.</a>`,
          { className: 'hais-lead' },
        ),
        image(`${UP}2025/10/prompt-engineering-prozess-tabelle_en.png?w=1600`, 'Process of Human-Centered Prompt Engineering, six steps', {
          className: 'hais-figure hais-figure-white',
        }),
      ].join('\n\n'),
      { align: 'wide', className: 'hais-section', layout: 'default' },
    ),
  ].join('\n\n');
}

// ------------------------------------------------------------------ Teaching (/teaching/)
// Live-site typos kept as found (to be fixed on the live site first): foundamentals, the the, pricniples,
// Langauge, sinter term.
const COURSES = [
  {
    title: 'Prompt Engineering: Innovation through Generative AI',
    anchor: 'lecture-on-ai-for-business', // id kept from the old page (deep links)
    tags: ['Bachelor and master level', 'Winter term', '2 SWS'],
    place: 'Bern University of Applied Sciences',
    text: 'We teach the foundamentals of Large Language Models, as well as the the pricniples to apply efficient prompting for new Business Innovations.',
    award:
      'For this lecture, Prof. Dr. Thiemo Wambsganss and Prof. Dr. Roman Rietsche have received the <a href="https://www.bfh.ch/de/aktuell/news/2026/lehrpreis-burgergemeinde-bern-2026/">Excellence Teaching Award from the Burgergemeinde Bern</a>.',
    extra: PROMPT_ENGINEERING_BLOCKS,
  },
  {
    title: 'Business Process Intelligence – Management, Discovery and Mining',
    anchor: 'lecture-on-business-process-intelligence-management-discovery-and-mining',
    tags: ['Master level', 'Winter term', '2 SWS'],
    place: 'University of Zurich and University of Kassel',
    text: 'We teach the principles of business process intelligence such as the user-centered design of processes, methods, and algorithms for process mining as well as the foundations of Natural Langauge Processing for business process outsourcing.',
  },
  {
    title: 'Foundations of Design and Data Science for Research',
    anchor: 'block-seminar-on-foundations-of-design-and-data-science-for-research',
    tags: ['PhD level', 'Block seminar', '2 SWS'],
    place: 'University of Osnabrück, sinter term 2022, head teaching assistant',
    text: 'We teach the foundations of design science research as well as data science for information systems researcher.',
  },
];

// Teaching as a bento grid: tiles of different sizes, the flagship course largest. Facts as plain text
// lines (level, term, hours), no playful chips.
const facts = (c) => para(esc(c.tags.join(' · ')), { className: 'hais-facts' });

export function teachingBlocks() {
  const [pe, bpi, fds] = COURSES;
  const tile = (inner, cls) => group(inner.join('\n\n'), { className: `hais-tile ${cls}`, layout: 'default' });
  const bento = group(
    [
      tile(
        [
          facts(pe),
          heading(3, esc(pe.title), { anchor: pe.anchor }),
          para(esc(pe.place), { className: 'hais-card-meta' }),
          para(esc(pe.text), { className: 'hais-lead' }),
          pe.extra,
        ],
        'hais-tile-lead',
      ),
      tile([para('Award', { className: 'hais-tile-kicker' }), para(pe.award, { className: 'hais-award' })], 'hais-tile-award'),
      tile(
        [
          para('Teaching at', { className: 'hais-tile-kicker' }),
          para('Bern University of Applied Sciences<br>University of Zurich<br>University of Kassel<br>University of Osnabrück', {
            className: 'hais-tile-list',
          }),
        ],
        'hais-tile-places',
      ),
      tile([facts(bpi), heading(3, esc(bpi.title), { anchor: bpi.anchor }), para(esc(bpi.place), { className: 'hais-card-meta' }), para(esc(bpi.text))], 'hais-tile-half'),
      tile([facts(fds), heading(3, esc(fds.title), { anchor: fds.anchor }), para(esc(fds.place), { className: 'hais-card-meta' }), para(esc(fds.text))], 'hais-tile-half'),
    ].join('\n\n'),
    { align: 'wide', className: 'hais-bento', layout: 'default' },
  );
  return [
    para(
      'We teach and train students and organizations with workshops and lectures in Information Systems, Computer Science, and Business Administration at the bachelor, master, and post-graduation levels.',
      { className: 'hais-lead' },
    ),
    heading(2, 'Courses', { align: 'wide' }),
    bento,
    group(
      columns(
        [
          column(heading(2, 'Let’s make something together', { anchor: 'let-s-make-something-together' }), { width: '60%' }),
          column(buttons([{ label: 'Get in touch', href: `${LIVE}/contact/` }]), { width: '40%' }),
        ],
        { className: 'hais-cta' },
      ),
      { align: 'full', className: 'hais-band-accent' },
    ),
  ].join('\n\n');
}

// ------------------------------------------------------------------ Collaborations (/about/)
// Partners: only institutions named in projects.mjs (sources there) and team.mjs (research collaborators).
const PARTNERS = [
  {
    group: 'Universities and research institutes',
    items: [
      ['EPFL', 'ArgueMate, FairGrade, Enhancing Creativity in VET with AI, Conversational Agents in Reflective Writing, Serious Game for Entrepreneurial Skills Training'],
      ['University of Kassel (WISE)', 'Research collaborators; adviser on the SNSF project on reliance on AI'],
      ['University of Pennsylvania', 'Conversational AI-Driven Coach; adviser on the SNSF project on goal reworking'],
      ['University of St.Gallen (HSG)', 'Conversational AI-Driven Coach'],
      ['University of Bern', 'AI-Based Feedback and Psychological Ownership'],
      ['KTH', 'Enhancing Creativity in VET with AI'],
      ['University of Twente', 'CADR: Conversational Agent for Digital Responsibility'],
      ['KAIST, TU Graz, Cornell University, University of Cambridge', 'Advisers on the SNSF project on reliance on AI'],
      ['LMU Munich', 'Adviser on the SNSF project on goal reworking'],
    ],
  },
  {
    group: 'Universities of teacher education',
    items: [
      ['PH Bern', 'AI Engine for Digital Competences Assessment; adviser on the SNSF project on goal reworking'],
      ['PH St.Gallen (PHSG)', 'Deepfake Literacy in Education'],
      ['PH Schwyz', 'Serious Game for Entrepreneurial Skills Training'],
    ],
  },
  {
    group: 'Industry',
    items: [['Rflect (start-up)', 'Reflective Writing for Personal Development (Innosuisse); AI-Based Feedback for Reflective Writing (BeLEARN)']],
  },
  {
    group: 'Funding',
    items: [
      ['Swiss National Science Foundation (SNSF)', 'Two projects granted in 2026; SNSF Spark 2025'],
      ['European Commission (Horizon Europe)', 'THRIVE, coordinated by BFH, since September 2026'],
      ['Innosuisse', 'Reflective Writing for Personal Development'],
      ['BeLEARN', 'Most of our ongoing and past projects (see Research)'],
      ['BFH Humane Digital Transformation', 'DigiBot; Information Sharing in the Metaverse'],
    ],
  },
];

export function collaborationsBlocks() {
  const offer = ({ img, alt, label, title, items, button, href }) =>
    group(
      [
        image(img, alt, { className: 'hais-card-image' }),
        para(esc(label), { className: 'hais-card-meta' }),
        heading(3, esc(title)),
        list(items.map(esc)),
        buttons([{ label: button, href }]),
      ].join('\n\n'),
      { className: 'hais-card hais-offer', layout: 'default' },
    );
  const partnerGroup = (g) =>
    group(
      [
        heading(3, esc(g.group), { className: 'hais-subhead' }),
        group(
          g.items
            .map(([name, what]) =>
              group([para(`<strong>${esc(name)}</strong>`), para(esc(what), { className: 'hais-card-meta' })].join('\n\n'), {
                className: 'hais-partner',
                layout: 'default',
              }),
            )
            .join('\n\n'),
          { className: 'hais-partner-grid', layout: { type: 'grid', columnCount: 3 } },
        ),
      ].join('\n\n'),
      { className: 'hais-partner-group', layout: 'default' },
    );
  return [
    para(
      'Welcome to our Partnerships and Collaboration page, where innovation thrives through synergistic endeavors. At HAIS Lab, we believe in the power of collaboration to drive progress and amplify impact. Explore opportunities for mutually beneficial partnerships, joint research initiatives, and collaborative projects that pave the way for groundbreaking advancements in Human-Centered AI-based Systems.',
      { className: 'hais-lead' },
    ),
    para('Join us in shaping the future of technology and enhancing human experiences through innovative partnerships.'),
    image(`${UP}2024/03/img_2658.jpeg?w=2400`, 'A meadow at the edge of a forest', { className: 'hais-banner', align: 'wide' }),
    eyebrow('Work with us', { wide: true }),
    heading(2, 'Two ways to start', { align: 'wide' }),
    group(
      [
        offer({
          img: `${UP}2024/04/dallc2b7e-2024-04-02-12.38.37-create-an-illustration-for-a-genai-workshop-without-text.-the-scene-should-depict-a-presenter-in-front-of-a-group-of-8-10-young-professionals.-they-ar.webp`,
          alt: 'Illustration of a GenAI workshop',
          label: 'For teams and organisations',
          title: 'GenAI Workshop',
          items: [
            'An insightful session on the mechanics of GenAI, with a focus on ChatGPT',
            'Engaging hands-on demos and case studies showcasing diverse use cases',
            'Interactive Idea Generation workshop, fostering collaborative brainstorming for GenAI implementations across various industries',
          ],
          button: 'Schedule a workshop',
          href: `${LIVE}/contact/`,
        }),
        offer({
          img: `${UP}2024/03/1709546429930.jpeg`,
          alt: 'Illustration of a reading group',
          label: 'First Monday of the month, 15:30 CET, online',
          title: 'Scientific Reading Group',
          items: [
            'We discuss papers in Human-Computer Interaction, NLP, Information Systems, and Educational Technology.',
            'All are welcome to participate or simply listen in.',
            'Join us every first Monday of a month at 3:30 pm (CET) for a structured yet dynamic session—a 10-minute paper presentation followed by a 20-minute discussion.',
          ],
          button: 'Join the meeting',
          href: 'https://t.ly/ZXIwd',
        }),
      ].join('\n\n'),
      { align: 'wide', className: 'hais-card-grid hais-card-grid-2', layout: { type: 'grid', columnCount: 2 } },
    ),
    eyebrow('Partners', { wide: true }),
    heading(2, 'Who we work with', { align: 'wide' }),
    para('Universities, schools of teacher education, companies and funders we work with in our research projects.', {
      className: 'alignwide hais-lead',
    }),
    group(PARTNERS.map(partnerGroup).join('\n\n'), { align: 'wide', className: 'hais-partners', layout: 'default' }),
    talksSectionBlocks(),
  ].join('\n\n');
}
