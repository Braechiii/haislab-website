// Team page: content + WordPress block markup generator.
// Names, roles and photos are taken from the current haislab.com/team page.
// The page shows everyone in a portrait grid, in the order below (order set by the lab, 24 Nov 2026),
// followed by the group photo and past members.
// To add someone: add an entry at the right place. Without a photo, use PLACEHOLDER (the site's grey avatar).

import { esc, heading, para, group, image, table } from './blocks.mjs';

const UP = 'https://haislab.com/wp-content/uploads/';
const PLACEHOLDER = `${UP}2026/02/adobestock_795951406-2.jpeg`;

export const TEAM_PHOTO = `${UP}2026/04/img_0499-edited.jpg`;

export const TEAM = [
  { name: 'Prof. Dr. Thiemo Wambsganss', role: 'Lead of HAIS Lab', email: 'thiemo.wambsganss@bfh.ch', photo: `${UP}2024/03/profil-bild-bfh.jpeg` },
  { name: 'Prof. Dr. Roman Rietsche', role: 'Co-lead of HAIS Lab', email: 'roman.rietsche@bfh.ch', photo: `${UP}2024/10/roman-rietsche.jpg` },
  { name: 'Dr. Sanja Tumbas', role: 'Project lead', details: 'Ph.D. in Information Systems', photo: `${UP}2026/02/scholar_profile_sanja_tumbas.png` },
  { name: 'Reto Jud', role: 'Head of the study programme', details: 'Bachelor Digital Business and AI, Bern University of Applied Sciences', photo: `${UP}2024/10/untitled-design-9.png` },
  { name: 'Dr. Chenyang Wang', role: 'Postdoctoral researcher', details: 'Ph.D. in Computer Science, EPFL (CHILI Lab)', photo: PLACEHOLDER },
  { name: 'Dr. Andreas Göldi', role: 'Postdoctoral researcher', details: 'Ph.D. in Information Systems, University of St.Gallen', photo: `${UP}2026/02/adobestock_795951406-3.jpeg` },
  { name: 'Léane Wettstein', role: 'Ph.D. student at HAIS Lab', details: 'M.Sc. Psychology', photo: `${UP}2026/02/wel2-2-edited.jpg` },
  { name: 'Katja Pott', role: 'Ph.D. student at HAIS Lab', details: 'M.Sc. Computer Science', photo: `${UP}2025/08/1667554210434.jpeg` },
  { name: 'Jeffrey Avila', role: 'Ph.D. student at HAIS Lab', details: 'M.Sc. in Digital Business Administration', photo: `${UP}2026/06/1756279303244.jpg` },
  { name: 'Martin Hänel', role: 'Research collaborator', details: 'Ph.D. student at WISE, University of Kassel', photo: `${UP}2024/03/csm_img_0703_-_kopie_88116faa1c.jpg` },
  { name: 'Dr. Florian Weber', role: 'Research collaborator', details: 'Postdoctoral researcher at WISE, University of Kassel', photo: `${UP}2024/04/untitled-design-5.png` },
  { name: 'Seyed Parsa Neshaei', role: 'Research collaborator', details: 'Ph.D. student at EPFL', photo: `${UP}2024/02/parsa-removebg-preview-2.png` },
  { name: 'Kevin Fred Mwaita', role: 'Visiting Ph.D. student at HAIS Lab', details: 'M.Sc. Computer Science & MBA', photo: `${UP}2024/10/920da134cbaf507db4a84e3aa818f010dc9fa6fdd3b6979fb706ff07c1fb6a2a.jpg` },
  { name: 'Momoka Furuhashi', role: 'Visiting Ph.D. student at HAIS Lab', details: 'M.Sc. Information Sciences', photo: `${UP}2026/08/img_0356.jpg` },
  { name: 'Jan Brechbühler', role: 'Student assistant', details: 'B.Sc. student at EPFL', photo: PLACEHOLDER },
];

export const PAST_MEMBERS = [
  'Livia Müller – UX research expert and research associate',
  'Jinqiao Lee – Data scientist and research associate',
  'Aidai Elbekova – Student assistant, University of Kassel, Germany',
  'Wenzhi Wang – Visiting Ph.D. student from Tohoku University, Japan',
  'Angelo Coronado Mogollon – Visiting Ph.D. student from Universidade Federal de Goiás, Brazil',
];

const person = (p) =>
  group(
    [
      image(`${p.photo}?w=480`, p.name, { className: 'hais-avatar', sizeSlug: 'medium' }),
      heading(3, esc(p.name)),
      para(esc(p.role), { className: 'hais-person-role' }),
      p.details && para(esc(p.details), { className: 'hais-person-details' }),
      p.email && para(`<a href="mailto:${p.email}">${esc(p.email)}</a>`, { className: 'hais-person-details' }),
    ]
      .filter(Boolean)
      .join('\n\n'),
    { className: 'hais-person', layout: 'default' },
  );

// "Name – role" -> two table cells (no dash in the copy).
const pastRow = (line) => {
  const [name, ...rest] = line.split(' – ');
  return [`<strong>${esc(name)}</strong>`, esc(rest.join(', '))];
};

/** Block markup for the Team page (page content only). */
export function teamPageBlocks() {
  return [
    para(
      'Our team is made up of researchers, educators, and students from diverse backgrounds, all united by a passion for using AI to improve education.',
      { className: 'hais-lead' },
    ),
    para('We collaborate with schools, universities, and educational organizations to test and evaluate our systems, and we are committed to sharing our findings and resources with the broader community.'),
    group(TEAM.map(person).join('\n\n'), {
      align: 'wide',
      className: 'hais-team-grid',
      layout: { type: 'grid', columnCount: 4 },
    }),
    // Caption: the event is printed on the banner in the photo (CHI '26, Barcelona).
    image(`${TEAM_PHOTO}?w=1600`, 'The HAIS Lab team at CHI 2026 in Barcelona', {
      className: 'hais-team-photo',
      align: 'wide',
      caption: 'The team at CHI 2026 in Barcelona.',
    }),
    heading(2, 'Past members', { align: 'wide' }),
    table({ head: ['Name', 'Role'], rows: PAST_MEMBERS.map(pastRow), className: 'hais-past-table', align: 'wide' }),
  ].join('\n\n');
}
