/**
 * LEADERSHIP TEAM (About page, hanging ID cards)
 * ----------------------------------------------
 * The founder and developer head are still PLACEHOLDER entries: replace their
 * `name` with the person's real name. To print a portrait on the card, drop the image
 * into /public/team/ and set `photo`, e.g. photo: '/team/founder.jpg'.
 * Without a photo the card shows a neutral silhouette.
 */
export interface TeamMember {
  /** Badge number printed on the card. */
  id: string;
  name: string;
  role: string;
  department: string;
  /** One line describing what the role covers. */
  focus: string;
  /** Optional portrait path under /public. */
  photo?: string;
}

export const teamMembers: TeamMember[] = [
  {
    id: 'VK-001',
    name: 'Founder Name',
    role: 'Founder',
    department: 'Leadership',
    focus: 'Sets company direction, client partnerships and the quality bar for every engagement.',
  },
  {
    id: 'VK-002',
    name: 'Arun Kumaran B',
    role: 'Co-Founder',
    department: 'Leadership',
    focus: 'Leads operations, project delivery and the day-to-day relationship with clients.',
    // Head-and-shoulders crop with the studio backdrop recoloured to the site's lime
    photo: '/team/arun-kumaran-b.webp',
  },
  {
    id: 'VK-003',
    name: 'Developer Head Name',
    role: 'Head of Development',
    department: 'Engineering',
    focus: 'Owns architecture, code quality, security practices and the engineering team.',
  },
];
