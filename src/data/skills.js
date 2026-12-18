/**
 * Skills shown in the Skills section.
 * Rule: only list what is used in a project on this site, so every chip can be shown in an interview.
 * tone: 'default' | 'accent' (highlighted) | 'muted' (greyed)
 * A card can use `groups` instead of `skills` to show several labelled rows.
 */
export const skillCategories = [
  {
    id: 'frontend',
    title: 'Frontend',
    tone: 'default',
    skills: ['Vue.js', 'Pinia', 'React.js', 'Redux Toolkit', 'JavaScript', 'Tailwind CSS', 'HTML', 'CSS'],
  },
  {
    id: 'backend',
    title: 'Backend',
    tone: 'default',
    skills: ['Laravel', 'PHP', 'REST API', 'Eloquent ORM', 'Sanctum (auth)', 'RBAC', 'Queues & jobs', 'PHPUnit'],
  },
  {
    id: 'database',
    title: 'Database',
    tone: 'default',
    skills: ['PostgreSQL', 'MySQL', 'Firebase Firestore'],
  },
  {
    id: 'integrations',
    title: 'Payments & real-time',
    tone: 'default',
    skills: ['KHQR (Bakong)', 'Laravel Reverb', 'Telegram Bot API'],
  },
  {
    id: 'deploy',
    title: 'Deployment & tools',
    tone: 'default',
    skills: ['Render', 'Vercel', 'Neon', 'TiDB Cloud', 'Docker (basic)', 'Git', 'GitHub', 'Postman'],
  },
  {
    // One card, two rows: what I am learning, and what I only know the basics of
    id: 'learning',
    title: 'Learning & basics',
    groups: [
      { label: 'Learning now', tone: 'accent', skills: ['TypeScript', 'Spring Boot'] },
      { label: 'Basics (studied, no project yet)', tone: 'muted', skills: ['Java', 'Python'] },
    ],
  },
]
