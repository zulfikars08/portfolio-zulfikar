export type SkillCategory = { title: string; items: string[] };

const web = ['TypeScript', 'JavaScript', 'Next.js', 'React', 'Vue 3', 'Angular', 'Laravel', 'Livewire', 'Flutter', 'Dart'];
const backend = ['Node.js', 'PHP', 'Go', 'NestJS', 'Fastify', 'PostgreSQL', 'MySQL', 'Redis', 'BullMQ', 'REST API', 'Prisma'];
const tools = ['ERPNext', 'Git', 'GitHub', 'GitLab CI', 'Docker', 'Nginx', 'AWS Cognito', 'AWS S3', 'Postman', 'Jira'];
const practices = ['Testing', 'CI/CD', 'Authentication', 'RBAC', 'API Integration', 'Database Modeling', 'Input Validation'];

export const skills: Record<'en' | 'id', SkillCategory[]> = {
  en: [
    { title: 'Web Frameworks', items: web },
    { title: 'Backend & Database', items: backend },
    { title: 'Tools', items: tools },
    { title: 'How I Work', items: practices },
  ],
  id: [
    { title: 'Framework Web', items: web },
    { title: 'Backend & Database', items: backend },
    { title: 'Alat', items: tools },
    { title: 'Cara Saya Bekerja', items: practices },
  ],
};
