export interface SamplePair {
  id: string;
  label: string;
  role: string;
  jobDescription: string;
  resumeText: string;
}

export const SAMPLE_PAIRS: SamplePair[] = [
  {
    id: 'frontend',
    label: 'Senior Frontend Engineer',
    role: 'Senior Frontend Engineer (React / TypeScript)',
    jobDescription: `Senior Frontend Engineer — FinTech Platform

About the Role
We are looking for a Senior Frontend Engineer to architect and scale our customer-facing web applications. You will collaborate closely with Product, Design, and Backend teams to deliver fast, accessible, and reliable experiences.

Requirements
- 5+ years of production experience with React, TypeScript, and modern JavaScript (ES6+)
- Deep expertise with Next.js, REST APIs, and state management (Redux or Zustand)
- Strong focus on Web Performance Optimization, Core Web Vitals, and Web Accessibility (WCAG)
- Experience building and maintaining reusable Design Systems with Tailwind CSS
- Automated testing experience using Jest, Vitest, or Playwright for E2E testing
- Familiarity with CI/CD pipelines, Git, and cross-functional collaboration

Preferred
- Experience with GraphQL and Docker
- Background in B2B SaaS or high-throughput financial dashboards`,
    resumeText: `ALEX RIVERA
alex.rivera@email.com | linkedin.com/in/alexrivera | San Francisco, CA

SUMMARY
Frontend Developer with 5 years of experience building responsive web applications and internal dashboards.

EXPERIENCE
Frontend Engineer, CloudPulse Inc. (2022 – Present)
• Responsible for building customer dashboard features using React and JavaScript.
• Worked on migrating legacy UI components to a newer component library.
• Helped with improving page load times across the main web app.
• Collaborated with backend engineers to integrate REST APIs.

Web Developer, BrightCart (2020 – 2022)
• Built e-commerce product pages using HTML5, CSS3, and React.
• Participated in sprint planning and code reviews with a 6-person agile team.
• Fixed cross-browser layout bugs and improved mobile responsiveness.

SKILLS
React, JavaScript, HTML5, CSS3, Redux, Git, Agile

EDUCATION
B.S. in Computer Science, University of California, Davis`,
  },
  {
    id: 'pm',
    label: 'Product Manager',
    role: 'Product Manager, Growth & Experimentation',
    jobDescription: `Product Manager — Growth & Experimentation

What You'll Do
- Own the end-to-end Product Strategy and Product Roadmap for user onboarding and activation
- Partner with Engineering, Design, and Data Science in a cross-functional Agile / Scrum environment
- Design and analyze A/B Testing experiments to improve funnel conversion and retention KPIs
- Conduct User Research and customer discovery interviews to uncover friction points
- Write clear PRDs in Jira and track OKRs across B2B SaaS self-serve tiers

Requirements
- 3+ years in Product Management for a B2B SaaS product
- Hands-on proficiency with SQL, funnel analysis, and cohort analysis
- Strong stakeholder management and written communication skills
- Experience with Figma for reviewing wireframes and prototypes`,
    resumeText: `JORDAN LEE
jordan.lee@email.com | New York, NY

EXPERIENCE
Associate Product Manager, MetricFlow (2023 – Present)
• Responsible for managing the onboarding backlog and working with engineering on weekly releases.
• Helped with user interviews to understand why new signups dropped off.
• Tracked product metrics and presented updates to leadership.
• Used Jira to write user stories and coordinate sprint planning.

Business Analyst, Northstar Ops (2021 – 2023)
• Built weekly reporting dashboards in Tableau and SQL for operations teams.
• Assisted with quarterly planning and cross-functional team syncs.

SKILLS
Product Management, SQL, Tableau, Jira, Agile, Communication

EDUCATION
B.A. in Economics, New York University`,
  },
];
