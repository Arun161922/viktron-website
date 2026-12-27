/**
 * LEADERSHIP TEAM (About page, hanging ID cards)
 * ----------------------------------------------
 * PLACEHOLDER entries: the real names were not supplied. Replace each `name`
 * with the person's real name. To print a portrait on the card, drop the image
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
    name: 'Co-Founder Name',
    role: 'Co-Founder',
    department: 'Leadership',
    focus: 'Leads operations, project delivery and the day-to-day relationship with clients.',
  },
  {
    id: 'VK-003',
    name: 'Developer Head Name',
    role: 'Head of Development',
    department: 'Engineering',
    focus: 'Owns architecture, code quality, security practices and the engineering team.',
  },
];
