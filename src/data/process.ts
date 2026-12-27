export interface ProcessStep {
  number: string;
  title: string;
  description: string;
  deliverable: string;
}

export const developmentProcess: ProcessStep[] = [
  {
    number: '01',
    title: 'Discover',
    description: "Understand the client's business, goals and requirements.",
    deliverable: 'Requirements brief & scope clarity',
  },
  {
    number: '02',
    title: 'Strategize',
    description: 'Prepare the technical approach and project roadmap.',
    deliverable: 'Architecture plan & delivery milestones',
  },
  {
    number: '03',
    title: 'Design',
    description: 'Create intuitive and professional UI/UX.',
    deliverable: 'Wireframes, design tokens & interface screens',
  },
  {
    number: '04',
    title: 'Develop',
    description: 'Build reliable and scalable solutions.',
    deliverable: 'Clean frontend, API & database implementation',
  },
  {
    number: '05',
    title: 'Test',
    description: 'Perform functionality, performance and security testing.',
    deliverable: 'Cross-device QA & hardening checklist',
  },
  {
    number: '06',
    title: 'Launch & Support',
    description: 'Deploy the solution and provide agreed maintenance and support.',
    deliverable: 'Production release & ongoing care',
  },
];

