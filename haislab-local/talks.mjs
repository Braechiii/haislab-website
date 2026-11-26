// Talks & events: content + WordPress block markup generators.
// Sources: haislab.com news posts and the Collaborations page (reading group), checked 23 Nov 2026.
// Guest talks 2026 (dates, speakers, affiliations, topics): list provided by the lab, 24 Nov 2026.
// No time or room was given for these, so none is shown. `title` is left out where no talk title
// was given; the speaker's name is then used as the heading.
//
// TO ADD AN UPCOMING TALK: add an entry to TALKS with a full date ('YYYY-MM-DD') and a time, e.g.
//   { date: '2027-01-18', time: '16:00', kind: 'Research talk', title: '…', speaker: '…',
//     affiliation: '…', where: 'BFH, Brückenstrasse 73, Bern', url: 'https://…' },
// then run `node snapshot.mjs`. Upcoming talks appear on the homepage ("Coming up") and on the
// Collaborations page; past ones move to "Past talks" automatically.

import { LIVE, esc, heading, para, eyebrow, column, columns, group, buttons } from './blocks.mjs';

export const TALKS_URL = `${LIVE}/about/#talks`;

export const READING_GROUP = {
  kind: 'Reading group',
  title: 'Reading Group: AI for Education',
  time: '15:30',
  where: 'Every first Monday of the month, online (Microsoft Teams), open to everyone',
  url: 'https://t.ly/ZXIwd',
  text: 'A 10-minute paper presentation followed by a 20-minute discussion on papers from HCI, NLP, Information Systems and educational technology.',
};

export const TALKS = [
  {
    date: '2026-11-02',
    kind: 'Research talk',
    speaker: 'Jennifer Reddig',
    affiliation: 'PhD student, Georgia Institute of Technology',
    text: 'How her team supported student adoption of, and engagement with, an optional, supplemental intelligent tutoring system.',
  },
  {
    date: '2026-09-09',
    kind: 'Research talk',
    title: 'When technology transforms knowledge, how do we design for human learning?',
    speaker: 'Julia Chatain',
    affiliation: 'Assistant Professor in Learning Technologies and Distance Education, UniDistance Suisse',
    where: 'BFH, Brückenstrasse 73, Bern',
    text: 'How technologies such as virtual reality and generative AI transform knowledge, and how to design learning technologies for mathematics education.',
    url: `${LIVE}/2026/08/13/research-talk-when-technology-transforms-knowledge-how-do-we-design-for-human-learning-julia-chatain/`,
  },
  {
    date: '2026-09-07',
    kind: 'Research talk',
    speaker: 'Troels Peter Mourits Jensen',
    affiliation: 'PhD student, Technical University of Denmark (DTU)',
    text: 'Work in progress on using constitutional AI to align LLM tutors with pedagogical values and promote deep conceptual understanding.',
  },
  {
    date: '2026-07-06',
    kind: 'Research talk',
    speaker: 'Mahdi Bahadornia',
    affiliation: 'PhD student, University of Bern',
    text: 'Responsible AI and AI agents: fairness in AI-driven, voice-based recommender agents (SNSF project).',
  },
  {
    date: '2026-06-01',
    kind: 'Research talk',
    speaker: 'Chirag Singal',
    affiliation: 'PhD student',
    text: 'Interdisciplinary research across psychology, education and web development.',
  },
  {
    date: '2026-05-04',
    kind: 'Research talk',
    speaker: 'Eunhye Grace Kim',
    affiliation: 'Master’s student, KIXLAB, KAIST',
    text: 'How AI-driven interfaces can stay aligned with users as their needs evolve, with information architecture as a shared language between users and AI.',
  },
];

// ---------- dates ----------
const startOfDay = (d) => new Date(d.getFullYear(), d.getMonth(), d.getDate());
const parse = (s) => {
  const [y, m, d] = s.split('-').map(Number);
  return new Date(y, m - 1, d || 1);
};
const fmtShort = new Intl.DateTimeFormat('en-GB', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });
const fmtMonth = new Intl.DateTimeFormat('en-GB', { month: 'long', year: 'numeric' });

function readingGroupSessions(today, n) {
  const out = [];
  for (let m = today.getMonth(); out.length < n; m++) {
    const d = new Date(today.getFullYear(), m, 1);
    while (d.getDay() !== 1) d.setDate(d.getDate() + 1); // first Monday
    if (d >= today) out.push({ ...READING_GROUP, when: d, dated: true });
  }
  return out;
}

function split(today) {
  const t = startOfDay(today);
  const talks = TALKS.map((x) => ({ ...x, when: parse(x.date), dated: x.date.length === 10 }));
  const upcoming = [...talks.filter((x) => x.dated && x.when >= t), ...readingGroupSessions(t, 1)].sort(
    (a, b) => a.when - b.when,
  );
  const past = talks.filter((x) => !(x.dated && x.when >= t)).sort((a, b) => b.when - a.when);
  return { upcoming, past };
}

// ---------- cards ----------
const fmtDay = new Intl.DateTimeFormat('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
const isGroup = (x) => x.kind === READING_GROUP.kind;
const dateLine = (x, long) => {
  if (!x.dated) return fmtMonth.format(x.when);
  const day = (long ? fmtDay : fmtShort).format(x.when);
  return x.time ? `${day}, ${x.time} CET` : day;
};
const link = (x, text) => (x.url ? `<a href="${x.url}">${esc(text)}</a>` : esc(text));

// One talk as a card: date, speaker (or session), affiliation, talk title and summary.
const talkCard = (x, { highlight } = {}) =>
  group(
    [
      para(esc(dateLine(x, highlight)), { className: 'hais-talk-date' }),
      heading(3, esc(isGroup(x) ? x.title : x.speaker)),
      para(esc(isGroup(x) ? x.where : x.affiliation || ''), { className: 'hais-talk-who' }),
      !isGroup(x) && x.title && para(link(x, x.title), { className: 'hais-talk-title' }),
      x.text && para(esc(x.text), { className: 'hais-talk-text' }),
      highlight && x.url && buttons([{ label: isGroup(x) ? 'Join on Teams' : 'Read more', href: x.url }]),
    ]
      .filter(Boolean)
      .join('\n\n'),
    { className: highlight ? 'hais-talk-card' : 'hais-talk', layout: 'default' },
  );

/** "Coming up" band for the homepage: the next talk, or the next reading group session. */
export function nextTalkBlocks(today = new Date()) {
  const next = split(today).upcoming[0];
  const isTalk = !isGroup(next);
  return group(
    columns(
      [
        column(
          [
            eyebrow('Talks & events'),
            heading(2, isTalk ? 'Next talk' : 'Coming up'),
            para('Research talks by guests of the lab and our monthly reading group on AI for education.'),
            para(`<a href="${TALKS_URL}">All upcoming and past talks</a>`, { className: 'hais-more-link' }),
          ].join('\n\n'),
          { width: '40%' },
        ),
        column(talkCard(next, { highlight: true }), { width: '60%' }),
      ],
      { className: 'hais-next-talk' },
    ),
    { align: 'full', className: 'hais-band-soft' },
  );
}

/** Talks on the Collaborations page (anchor #talks): what is coming up, then the past talks as cards. */
export function talksSectionBlocks(today = new Date()) {
  const { upcoming, past } = split(today);
  return group(
    [
      eyebrow('Talks & events', { wide: true }),
      heading(2, 'Talks at the lab', { align: 'wide' }),
      para('Research talks by guests of the lab and our monthly reading group on AI for education.', {
        className: 'alignwide hais-lead',
      }),
      group(
        [
          ...upcoming.map((x) => talkCard(x, { highlight: true })),
          !upcoming.some((x) => !isGroup(x)) && para('New guest talks will be announced here.', { className: 'hais-note' }),
        ]
          .filter(Boolean)
          .join('\n\n'),
        { align: 'wide', className: 'hais-talks-upcoming', layout: 'default' },
      ),
      heading(3, 'Past talks', { align: 'wide', className: 'hais-subhead' }),
      group(past.map((x) => talkCard(x)).join('\n\n'), {
        align: 'wide',
        className: 'hais-talk-grid',
        layout: { type: 'grid', columnCount: 3 },
      }),
    ].join('\n\n'),
    { anchor: 'talks', align: 'full', className: 'hais-band-soft' },
  );
}
