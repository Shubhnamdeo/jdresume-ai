export type KeywordCategory = 'hard_skill' | 'domain' | 'soft_skill';

export interface KeywordItem {
  term: string;
  category: KeywordCategory;
  importance: 'required' | 'preferred';
  jdCount: number;
  resumeCount: number;
  matched: boolean;
  provenInExperience?: boolean;
}

export interface RewriteSuggestion {
  id: string;
  section: 'Experience Bullet' | 'Summary' | 'Skills Section';
  priority: 'high' | 'medium';
  before: string;
  after: string;
  reason: string;
  keywordsAdded: string[];
}

export interface SectionCheck {
  name: string;
  passed: boolean;
  detail: string;
}

export interface ResumeSkillItem {
  term: string;
  matchesJd: boolean;
  count: number;
}

export interface ExperienceMatch {
  jdRequiredYears: number | null;
  jdMaxYears: number | null;
  jdLabel: string;
  jdSnippet: string | null;
  resumeYears: number | null;
  resumeLabel: string;
  resumeSource: string;
  status: 'meets' | 'close' | 'below' | 'unspecified';
}

export interface EducationCertMatch {
  jdDegree: string | null;
  resumeDegree: string | null;
  degreeStatus: 'meets' | 'below' | 'unspecified';
  jdCerts: string[];
  matchedCerts: string[];
  missingCerts: string[];
}

export interface ActionableSuggestions {
  tailoredSummary: string;
  skillsWithoutExperienceProof: string[];
  recommendations: string[];
}

export interface AtsAnalysisResult {
  overallScore: number;
  grade: 'Strong Match' | 'Good Match' | 'Needs Tailoring' | 'Low Match';
  subScores: {
    keywordMatch: number;
    impactMetrics: number;
    atsFormatting: number;
    roleAlignment: number;
    contextSimilarity: number;
  };
  summary: string;
  experienceMatch: ExperienceMatch;
  educationCertMatch: EducationCertMatch;
  suggestions: ActionableSuggestions;
  matchedKeywords: KeywordItem[];
  missingKeywords: KeywordItem[];
  resumeSkills: ResumeSkillItem[];
  rewrites: RewriteSuggestion[];
  sectionChecks: SectionCheck[];
  stats: {
    jdWordCount: number;
    resumeWordCount: number;
    quantifiedBullets: number;
    totalBullets: number;
    requiredMatchRate: number;
  };
}

interface SkillDef {
  canonical: string;
  category: KeywordCategory;
  aliases: string[];
}

const SKILL_DICTIONARY: SkillDef[] = [
  // Frontend & Web
  { canonical: 'React', category: 'hard_skill', aliases: ['react', 'reactjs', 'react.js'] },
  { canonical: 'TypeScript', category: 'hard_skill', aliases: ['typescript', 'ts'] },
  { canonical: 'JavaScript', category: 'hard_skill', aliases: ['javascript', 'js', 'es6', 'ecmascript'] },
  { canonical: 'Next.js', category: 'hard_skill', aliases: ['next.js', 'nextjs'] },
  { canonical: 'HTML5', category: 'hard_skill', aliases: ['html', 'html5'] },
  { canonical: 'CSS3', category: 'hard_skill', aliases: ['css', 'css3', 'scss', 'sass'] },
  { canonical: 'Tailwind CSS', category: 'hard_skill', aliases: ['tailwind', 'tailwindcss', 'tailwind css'] },
  { canonical: 'Redux', category: 'hard_skill', aliases: ['redux', 'redux toolkit', 'zustand'] },
  { canonical: 'Vue.js', category: 'hard_skill', aliases: ['vue', 'vue.js', 'vuejs'] },
  { canonical: 'Angular', category: 'hard_skill', aliases: ['angular', 'angularjs'] },
  { canonical: 'GraphQL', category: 'hard_skill', aliases: ['graphql', 'apollo'] },
  { canonical: 'REST APIs', category: 'hard_skill', aliases: ['rest', 'rest api', 'rest apis', 'restful'] },
  { canonical: 'Webpack', category: 'hard_skill', aliases: ['webpack', 'vite', 'rollup'] },

  // Backend & Systems
  { canonical: 'Node.js', category: 'hard_skill', aliases: ['node.js', 'nodejs', 'node'] },
  { canonical: 'Python', category: 'hard_skill', aliases: ['python', 'py'] },
  { canonical: 'Java', category: 'hard_skill', aliases: ['java', 'spring boot', 'spring'] },
  { canonical: 'Go', category: 'hard_skill', aliases: ['golang', 'go'] },
  { canonical: 'C#', category: 'hard_skill', aliases: ['c#', '.net', 'asp.net'] },
  { canonical: 'PostgreSQL', category: 'hard_skill', aliases: ['postgresql', 'postgres'] },
  { canonical: 'MySQL', category: 'hard_skill', aliases: ['mysql'] },
  { canonical: 'MongoDB', category: 'hard_skill', aliases: ['mongodb', 'mongo'] },
  { canonical: 'SQL', category: 'hard_skill', aliases: ['sql'] },
  { canonical: 'Redis', category: 'hard_skill', aliases: ['redis'] },
  { canonical: 'Kafka', category: 'hard_skill', aliases: ['kafka', 'apache kafka'] },
  { canonical: 'Microservices', category: 'domain', aliases: ['microservices', 'microservice'] },

  // Cloud & DevOps
  { canonical: 'AWS', category: 'hard_skill', aliases: ['aws', 'amazon web services', 'ec2', 's3', 'lambda'] },
  { canonical: 'GCP', category: 'hard_skill', aliases: ['gcp', 'google cloud', 'google cloud platform'] },
  { canonical: 'Azure', category: 'hard_skill', aliases: ['azure', 'microsoft azure'] },
  { canonical: 'Docker', category: 'hard_skill', aliases: ['docker', 'containers'] },
  { canonical: 'Kubernetes', category: 'hard_skill', aliases: ['kubernetes', 'k8s'] },
  { canonical: 'CI/CD', category: 'hard_skill', aliases: ['ci/cd', 'ci cd', 'github actions', 'jenkins', 'gitlab ci'] },
  { canonical: 'Terraform', category: 'hard_skill', aliases: ['terraform', 'iac', 'infrastructure as code'] },
  { canonical: 'Git', category: 'hard_skill', aliases: ['git', 'github', 'gitlab'] },

  // Testing & Quality
  { canonical: 'Unit Testing', category: 'hard_skill', aliases: ['unit testing', 'jest', 'vitest', 'pytest', 'junit'] },
  { canonical: 'E2E Testing', category: 'hard_skill', aliases: ['playwright', 'cypress', 'selenium', 'e2e testing', 'end-to-end testing'] },
  { canonical: 'Web Accessibility', category: 'domain', aliases: ['web accessibility', 'wcag', 'a11y', 'aria', 'section 508'] },
  { canonical: 'Performance Optimization', category: 'domain', aliases: ['performance optimization', 'core web vitals', 'web performance', 'latency'] },

  // Data, AI & Analytics
  { canonical: 'Machine Learning', category: 'hard_skill', aliases: ['machine learning', 'ml'] },
  { canonical: 'LLMs', category: 'hard_skill', aliases: ['llm', 'llms', 'large language models', 'generative ai', 'genai'] },
  { canonical: 'PyTorch', category: 'hard_skill', aliases: ['pytorch'] },
  { canonical: 'TensorFlow', category: 'hard_skill', aliases: ['tensorflow'] },
  { canonical: 'Pandas', category: 'hard_skill', aliases: ['pandas', 'numpy'] },
  { canonical: 'Tableau', category: 'hard_skill', aliases: ['tableau'] },
  { canonical: 'Power BI', category: 'hard_skill', aliases: ['power bi', 'powerbi'] },
  { canonical: 'dbt', category: 'hard_skill', aliases: ['dbt'] },
  { canonical: 'Snowflake', category: 'hard_skill', aliases: ['snowflake'] },
  { canonical: 'Data Pipelines', category: 'domain', aliases: ['data pipelines', 'etl', 'elt', 'airflow'] },
  { canonical: 'A/B Testing', category: 'domain', aliases: ['a/b testing', 'ab testing', 'experimentation'] },

  // Product, Design & Business
  { canonical: 'Product Strategy', category: 'domain', aliases: ['product strategy', 'product roadmap', 'roadmapping'] },
  { canonical: 'Product Management', category: 'domain', aliases: ['product management', 'product manager'] },
  { canonical: 'User Research', category: 'domain', aliases: ['user research', 'customer discovery', 'usability testing'] },
  { canonical: 'Figma', category: 'hard_skill', aliases: ['figma', 'sketch', 'design systems'] },
  { canonical: 'Design Systems', category: 'domain', aliases: ['design system', 'design systems', 'component library'] },
  { canonical: 'Agile / Scrum', category: 'domain', aliases: ['agile', 'scrum', 'kanban', 'sprint planning'] },
  { canonical: 'Jira', category: 'hard_skill', aliases: ['jira', 'linear'] },
  { canonical: 'SQL Analytics', category: 'domain', aliases: ['cohort analysis', 'funnel analysis', 'kpi', 'kpis', 'okr', 'okrs'] },
  { canonical: 'B2B SaaS', category: 'domain', aliases: ['b2b', 'saas', 'enterprise'] },
  { canonical: 'System Design', category: 'domain', aliases: ['system design', 'distributed systems', 'architecture'] },

  // Systems, QA, Embedded & Defense Engineering
  { canonical: 'Systems Engineering', category: 'domain', aliases: ['systems engineering', 'system engineering', 'systems integration'] },
  { canonical: 'Test Engineering', category: 'domain', aliases: ['test engineering', 'test engineer', 'test and evaluation', 't&e'] },
  { canonical: 'Verification & Validation', category: 'domain', aliases: ['verification and validation', 'verification & validation', 'v&v'] },
  { canonical: 'Requirements Management', category: 'domain', aliases: ['requirements management', 'requirements analysis', 'ibm doors', 'doors'] },
  { canonical: 'MBSE / SysML', category: 'hard_skill', aliases: ['mbse', 'sysml', 'model-based systems engineering', 'cameo'] },
  { canonical: 'MATLAB / Simulink', category: 'hard_skill', aliases: ['matlab', 'simulink'] },
  { canonical: 'LabVIEW', category: 'hard_skill', aliases: ['labview'] },
  { canonical: 'C++', category: 'hard_skill', aliases: ['c++', 'cpp'] },
  { canonical: 'Embedded Systems', category: 'domain', aliases: ['embedded systems', 'embedded software', 'firmware', 'rtos'] },
  { canonical: 'Linux', category: 'hard_skill', aliases: ['linux', 'ubuntu', 'rhel', 'bash', 'shell scripting'] },
  { canonical: 'PowerShell', category: 'hard_skill', aliases: ['powershell'] },
  { canonical: 'Automated Testing', category: 'domain', aliases: ['automated testing', 'test automation', 'regression testing', 'integration testing'] },
  { canonical: 'Test Plans & Procedures', category: 'domain', aliases: ['test plans', 'test plan', 'test procedures', 'test scripts', 'test cases'] },
  { canonical: 'Hardware-in-the-Loop', category: 'domain', aliases: ['hardware-in-the-loop', 'hil', 'sil'] },
  { canonical: 'Root Cause Analysis', category: 'domain', aliases: ['root cause analysis', 'failure analysis', 'fmea', 'troubleshooting'] },
  { canonical: 'Risk Management', category: 'domain', aliases: ['risk management', 'configuration management'] },
  { canonical: 'Cybersecurity / RMF', category: 'domain', aliases: ['cybersecurity', 'rmf', 'nist', 'stig', 'ato', 'information assurance'] },
  { canonical: 'Networking / TCP/IP', category: 'hard_skill', aliases: ['tcp/ip', 'wireshark', 'networking', 'ethernet'] },
  { canonical: 'FPGA / VHDL', category: 'hard_skill', aliases: ['fpga', 'vhdl', 'verilog'] },
  { canonical: 'CAD / SolidWorks', category: 'hard_skill', aliases: ['solidworks', 'autocad', 'cad'] },
  { canonical: 'Azure DevOps', category: 'hard_skill', aliases: ['azure devops', 'confluence', 'gitlab'] },
  { canonical: 'DevSecOps', category: 'domain', aliases: ['devsecops', 'devops'] },

  // Soft Skills & Leadership
  { canonical: 'Cross-functional Collaboration', category: 'soft_skill', aliases: ['cross-functional', 'cross functional', 'stakeholder management', 'stakeholders'] },
  { canonical: 'Mentorship', category: 'soft_skill', aliases: ['mentorship', 'mentoring', 'coaching'] },
  { canonical: 'Technical Leadership', category: 'soft_skill', aliases: ['technical leadership', 'tech lead', 'ownership', 'end-to-end ownership'] },
  { canonical: 'Communication', category: 'soft_skill', aliases: ['written communication', 'verbal communication', 'presentation'] },
];

const STOP_WORDS = new Set([
  'about', 'above', 'across', 'active', 'after', 'against', 'all', 'along', 'already', 'also',
  'although', 'always', 'among', 'analysis', 'analyst', 'and', 'another', 'any', 'apply',
  'are', 'around', 'available', 'based', 'because', 'been', 'before', 'being', 'below',
  'benefits', 'between', 'both', 'build', 'building', 'business', 'but', 'can', 'candidate',
  'candidates', 'clearance', 'company', 'compliance', 'contract', 'contractor', 'core', 'corp',
  'could', 'cover', 'create', 'creating', 'culture', 'customer', 'customers', 'daily', 'data',
  'day', 'days', 'defense', 'degree', 'deliver', 'delivering', 'department', 'description',
  'design', 'develop', 'developing', 'development', 'did', 'different', 'disability', 'diverse',
  'documentation', 'dod', 'does', 'drive', 'driving', 'each', 'employer', 'engineer',
  'engineering', 'engineers', 'ensure', 'environment', 'equal', 'especially', 'every',
  'excellent', 'experience', 'experienced', 'fast', 'federal', 'field', 'first', 'follow',
  'following', 'for', 'from', 'full', 'future', 'get', 'good', 'government', 'great', 'grow',
  'growth', 'had', 'has', 'have', 'having', 'help', 'helping', 'her', 'high', 'highly', 'him',
  'his', 'how', 'hybrid', 'ideal', 'impact', 'inc', 'including', 'industry', 'integration',
  'into', 'its', 'job', 'join', 'just', 'key', 'knowledge', 'large', 'lead', 'leading', 'learn',
  'let', 'letter', 'level', 'like', 'llc', 'location', 'looking', 'ltd', 'make', 'making',
  'manage', 'managing', 'many', 'may', 'military', 'mission', 'modern', 'more', 'most', 'must',
  'need', 'needed', 'needs', 'new', 'next', 'nice', 'not', 'now', 'old', 'one', 'onsite',
  'operations', 'opportunity', 'organization', 'other', 'our', 'out', 'over', 'own', 'part',
  'passion', 'passionate', 'people', 'plus', 'policy', 'position', 'preferred', 'problem',
  'problems', 'procedures', 'process', 'product', 'products', 'program', 'programs', 'project',
  'projects', 'proven', 'provide', 'put', 'qinetiq', 'qualified', 'quality', 'related',
  'relevant', 'remote', 'report', 'reporting', 'reports', 'require', 'required',
  'requirements', 'responsibilities', 'responsibility', 'resume', 'role', 'roles', 'salary',
  'same', 'say', 'scale', 'secret', 'security', 'see', 'seeking', 'self', 'senior', 'services',
  'share', 'she', 'should', 'similar', 'skills', 'software', 'solutions', 'some', 'someone',
  'standards', 'strong', 'such', 'support', 'supporting', 'system', 'systems', 'take', 'team',
  'teams', 'technical', 'technology', 'test', 'testing', 'tests', 'than', 'that', 'the',
  'their', 'them', 'then', 'there', 'these', 'they', 'this', 'those', 'through', 'time',
  'too', 'tools', 'training', 'two', 'understand', 'understanding', 'use', 'used', 'using',
  'validation', 'various', 'verification', 'very', 'veteran', 'want', 'was', 'way', 'well',
  'what', 'when', 'where', 'which', 'while', 'who', 'will', 'with', 'within', 'without',
  'work', 'working', 'world', 'would', 'year', 'years', 'you', 'your',
]);

const WEAK_STARTERS = [
  /^responsible for\b/i,
  /^worked on\b/i,
  /^helped (with|to)\b/i,
  /^assisted (with|in)\b/i,
  /^tasked with\b/i,
  /^participated in\b/i,
  /^handled\b/i,
  /^did\b/i,
  /^was involved in\b/i,
];

const STRONG_ACTION_VERBS = [
  'Architected', 'Engineered', 'Spearheaded', 'Accelerated', 'Delivered',
  'Optimized', 'Launched', 'Automated', 'Reduced', 'Scaled', 'Designed', 'Led',
];

function escapeRegex(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function countOccurrences(text: string, alias: string): number {
  const escaped = escapeRegex(alias);
  // Use word boundaries when alias starts/ends with alphanumeric
  const startBoundary = /^[a-z0-9]/i.test(alias) ? '\\b' : '';
  const endBoundary = /[a-z0-9]$/i.test(alias) ? '\\b' : '';
  const regex = new RegExp(`${startBoundary}${escaped}${endBoundary}`, 'gi');
  return text.match(regex)?.length ?? 0;
}

function isPreferredContext(jdText: string, alias: string): boolean {
  const lowerJd = jdText.toLowerCase();
  const idx = lowerJd.indexOf(alias.toLowerCase());
  if (idx === -1) return false;
  const preferredMarker = lowerJd.search(/\b(preferred|nice to have|bonus|plus|desirable)\b/);
  return preferredMarker !== -1 && idx > preferredMarker;
}

/**
 * Extracts high-signal technical/tool keywords from JD not already covered by the dictionary.
 * Only picks tokens with tech formatting (symbols, CamelCase, or alphanumeric codes) to avoid prose noise.
 */
function extractDynamicKeywords(
  jdText: string,
  alreadyCoveredTerms: Set<string>,
): { term: string; count: number }[] {
  const cleaned = jdText
    .replace(/[^a-zA-Z0-9+#./\s-]/g, ' ')
    .replace(/\s+/g, ' ');
  const tokens = cleaned.split(' ').filter(Boolean);
  const counts = new Map<string, { display: string; count: number }>();

  for (const raw of tokens) {
    const token = raw.replace(/^[-./]+|[-./]+$/g, '');
    const lower = token.toLowerCase();
    if (
      token.length < 2 ||
      STOP_WORDS.has(lower) ||
      !/[a-zA-Z]/.test(token) ||
      /^\d+[+.]?$/.test(token) ||
      alreadyCoveredTerms.has(lower)
    ) {
      continue;
    }

    // Only accept tokens that look like real tools/tech (CamelCase, contains +/#/. with letters, or alphanumeric code like S3/EC2)
    const isTechPattern =
      (/[+#]/.test(token) && /[a-zA-Z]/.test(token)) ||
      /[a-z][A-Z]/.test(token) ||
      (/\./.test(token) && /[a-zA-Z]{2,}/.test(token)) ||
      (/^[A-Za-z]{2,}\d+$/.test(token));

    if (!isTechPattern) continue;

    const existing = counts.get(lower);
    counts.set(lower, {
      display: existing?.display ?? token,
      count: (existing?.count ?? 0) + 1,
    });
  }

  return Array.from(counts.values())
    .filter((entry) => entry.count >= 2)
    .sort((a, b) => b.count - a.count)
    .slice(0, 5)
    .map((entry) => ({
      term: entry.display,
      count: entry.count,
    }));
}

function extractResumeBullets(resumeText: string): string[] {
  const lines = resumeText
    .split('\n')
    .map((l) => l.trim())
    .filter(Boolean);

  const bullets: string[] = [];
  for (const line of lines) {
    const cleaned = line.replace(/^[•\-*▪◦‣–—]\s*/, '').trim();
    const wordCount = cleaned.split(/\s+/).length;
    // Likely an experience/project bullet if it's 6-45 words and not a header/email
    if (
      wordCount >= 6 &&
      wordCount <= 45 &&
      !/@/.test(cleaned) &&
      !/^(experience|education|skills|summary|projects|certifications)\b/i.test(cleaned)
    ) {
      bullets.push(cleaned);
    }
  }
  return bullets;
}

function hasQuantifiedMetric(text: string): boolean {
  return /(\d+%|\$\d+|\d+x\b|\b\d{2,}\+?\s*(users|customers|requests|ms|hours|days|engineers|team|clients|k|m)\b)/i.test(
    text,
  );
}

function evaluateSections(resumeText: string): SectionCheck[] {
  const lower = resumeText.toLowerCase();
  const wordCount = resumeText.split(/\s+/).filter(Boolean).length;

  const hasContact =
    /[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}/i.test(resumeText) ||
    /linkedin\.com|github\.com|\(\d{3}\)|\d{3}[-.\s]\d{3}[-.\s]\d{4}/.test(lower);

  const hasExperience = /\b(experience|employment|work history|career)\b/.test(lower);
  const hasSkills = /\b(skills|technologies|tech stack|competencies|tools)\b/.test(lower);
  const hasEducation = /\b(education|university|bachelor|master|b\.s\.|m\.s\.|b\.a\.|phd)\b/.test(lower);
  const goodLength = wordCount >= 250 && wordCount <= 1100;

  return [
    {
      name: 'Contact & Links',
      passed: hasContact,
      detail: hasContact
        ? 'Email, phone, or profile link detected.'
        : 'Add a clear email address, phone number, or LinkedIn URL at the top.',
    },
    {
      name: 'Experience Section',
      passed: hasExperience,
      detail: hasExperience
        ? 'Standard "Experience" heading found.'
        : 'Use a standard "Work Experience" or "Experience" heading so ATS parsers index your roles.',
    },
    {
      name: 'Skills Section',
      passed: hasSkills,
      detail: hasSkills
        ? 'Dedicated "Skills" section detected.'
        : 'Add a dedicated "Skills" section to group core technical & domain keywords cleanly.',
    },
    {
      name: 'Education Section',
      passed: hasEducation,
      detail: hasEducation
        ? 'Education credentials detected.'
        : 'Include an "Education" section (degree, institution, or relevant certifications).',
    },
    {
      name: 'Resume Length',
      passed: goodLength,
      detail: goodLength
        ? `${wordCount} words — ideal length for ATS & 6-second recruiter scan.`
        : wordCount < 250
          ? `${wordCount} words — too brief. Expand experience bullets with scope and metrics.`
          : `${wordCount} words — quite dense. Trim older or less relevant details to stay focused.`,
    },
  ];
}

function buildRewriteSuggestions(
  resumeText: string,
  bullets: string[],
  missingKeywords: KeywordItem[],
): RewriteSuggestion[] {
  const suggestions: RewriteSuggestion[] = [];
  const topMissing = missingKeywords.slice(0, 8).map((k) => k.term);
  let missingCursor = 0;

  const pickMissing = (count: number): string[] => {
    const picked: string[] = [];
    for (let i = 0; i < count && missingCursor < topMissing.length; i++) {
      picked.push(topMissing[missingCursor++]);
    }
    return picked;
  };

  // 1. Prioritize bullets with weak starters or missing metrics
  const scoredBullets = bullets
    .map((bullet, idx) => {
      const hasWeakStarter = WEAK_STARTERS.some((re) => re.test(bullet));
      const hasMetric = hasQuantifiedMetric(bullet);
      const priorityScore = (hasWeakStarter ? 3 : 0) + (!hasMetric ? 2 : 0) - idx * 0.05;
      return { bullet, hasWeakStarter, hasMetric, priorityScore };
    })
    .sort((a, b) => b.priorityScore - a.priorityScore)
    .slice(0, 3);

  scoredBullets.forEach((item, idx) => {
    let rewritten = item.bullet;
    const reasons: string[] = [];

    // Replace weak passive starter and normalize gerunds ("building" -> "built" / clean phrase)
    let matchedWeak = false;
    for (const re of WEAK_STARTERS) {
      if (re.test(rewritten)) {
        const verb = STRONG_ACTION_VERBS[idx % STRONG_ACTION_VERBS.length];
        rewritten = rewritten
          .replace(re, '')
          .trim()
          .replace(/^(building|migrating|improving|managing|creating|developing|implementing|maintaining)\b/i, (m) => {
            const lower = m.toLowerCase();
            if (lower === 'building') return 'and delivered';
            if (lower === 'migrating') return 'migration of';
            if (lower === 'improving') return 'improvements to';
            if (lower === 'managing') return 'and scaled';
            if (lower === 'creating') return 'and launched';
            if (lower === 'developing') return 'and shipped';
            if (lower === 'implementing') return 'implementation of';
            if (lower === 'maintaining') return 'and maintained';
            return m;
          });
        rewritten = `${verb} ${rewritten}`.replace(/\s{2,}/g, ' ').replace(/\b(Architected|Engineered|Spearheaded|Accelerated|Delivered|Optimized|Launched|Automated|Reduced|Scaled|Designed|Led)\s+and\s+/i, '$1 ');
        matchedWeak = true;
        reasons.push('Replaces passive phrasing with a strong action verb');
        break;
      }
    }

    if (!matchedWeak) {
      // Ensure strong opening capitalization
      rewritten = rewritten.charAt(0).toUpperCase() + rewritten.slice(1);
    }

    // Weave in 1-2 missing keywords naturally without repeating "using"
    const toInject = pickMissing(2);
    if (toInject.length > 0) {
      const cleanEnd = rewritten.replace(/[.]+$/, '');
      const connector = /\busing\b/i.test(cleanEnd) ? 'incorporating' : 'using';
      rewritten = `${cleanEnd} ${connector} ${toInject.join(' and ')}`;
      reasons.push(`Integrates missing JD keyword${toInject.length > 1 ? 's' : ''} (${toInject.join(', ')})`);
    }

    // Add measurable impact prompt if missing
    if (!item.hasMetric) {
      const cleanEnd = rewritten.replace(/[.]+$/, '');
      rewritten = `${cleanEnd}, driving a [X%] improvement in [key metric].`;
      reasons.push('Adds a quantifiable outcome placeholder so recruiters see measurable impact');
    } else if (!rewritten.endsWith('.')) {
      rewritten += '.';
    }

    suggestions.push({
      id: `bullet-${idx}`,
      section: 'Experience Bullet',
      priority: item.hasWeakStarter || !item.hasMetric ? 'high' : 'medium',
      before: item.bullet,
      after: rewritten,
      reason: reasons.join('. ') + '.',
      keywordsAdded: toInject,
    });
  });

  // 2. Suggest a Skills section addition if there are remaining missing hard skills
  const missingHardSkills = missingKeywords
    .filter((k) => k.category === 'hard_skill')
    .slice(0, 6)
    .map((k) => k.term);

  if (missingHardSkills.length > 0) {
    const hasSkillsHeader = /\b(skills|technologies|tech stack)\b/i.test(resumeText);
    const skillsLine =
      resumeText
        .split('\n')
        .find((l) => /^(technical\s+)?skills\s*[:\-]/i.test(l.trim())) ??
      (hasSkillsHeader ? 'Skills: [Your existing skills]' : 'No dedicated Skills line found');

    suggestions.push({
      id: 'skills-block',
      section: 'Skills Section',
      priority: 'high',
      before: skillsLine,
      after: `Core Skills: ${missingHardSkills.join(' • ')} (add only those you can speak to in an interview)`,
      reason:
        'ATS parsers weight exact keyword matches in a dedicated Skills section heavily during initial screening.',
      keywordsAdded: missingHardSkills,
    });
  }

  return suggestions;
}

function extractExperienceMatch(jdText: string, resumeText: string): ExperienceMatch {
  // 1. Extract required years from JD
  const jdPatterns = [
    /(?:minimum(?:\s+of)?|at\s+least)?\s*(\d{1,2})\s*(?:\+|(?:\s*(?:to|-|–)\s*(\d{1,2})))?\s*\+?\s*years?(?:\s+of)?(?:\s+[a-z/+&-]+){0,4}\s*(?:experience|exp\b)/gi,
    /(\d{1,2})\+\s*years?\b/gi,
  ];

  let jdRequiredYears: number | null = null;
  let jdMaxYears: number | null = null;
  let jdHasPlus = false;
  let jdSnippet: string | null = null;

  for (const pattern of jdPatterns) {
    let match: RegExpExecArray | null;
    while ((match = pattern.exec(jdText)) !== null) {
      const minVal = parseInt(match[1], 10);
      const maxVal = match[2] ? parseInt(match[2], 10) : null;
      if (minVal > 25) continue; // Ignore non-experience numbers
      if (jdRequiredYears === null || minVal > jdRequiredYears) {
        jdRequiredYears = minVal;
        jdMaxYears = maxVal && maxVal >= minVal ? maxVal : null;
        jdHasPlus = match[0].includes('+');
        const lineStart = jdText.lastIndexOf('\n', match.index) + 1;
        const lineEnd = jdText.indexOf('\n', match.index);
        jdSnippet = jdText
          .slice(lineStart, lineEnd === -1 ? jdText.length : lineEnd)
          .replace(/^[•\-*▪◦‣–—]\s*/, '')
          .trim()
          .slice(0, 140);
      }
    }
  }

  const jdLabel =
    jdRequiredYears === null
      ? 'Not specified'
      : jdMaxYears !== null
        ? `${jdRequiredYears}–${jdMaxYears} years`
        : `${jdRequiredYears}${jdHasPlus ? '+' : ''} year${jdRequiredYears === 1 && !jdHasPlus ? '' : 's'}`;

  // 2. Extract years from Resume (explicit mention + work history date ranges)
  let explicitYears: number | null = null;
  const explicitMatch =
    /(\d{1,2})\s*\+?\s*years?(?:\s+of)?(?:\s+[a-z/+&-]+){0,3}\s*(?:experience|exp\b)/i.exec(
      resumeText,
    );
  if (explicitMatch) {
    const val = parseInt(explicitMatch[1], 10);
    if (val <= 40) explicitYears = val;
  }

  // Parse date ranges like "2020 – Present", "Jan 2021 - Dec 2024", "05/2019 - 08/2023"
  const currentYear = new Date().getFullYear();
  const currentMonth = new Date().getMonth() + 1;
  const MONTH_MAP: Record<string, number> = {
    jan: 1, january: 1, feb: 2, february: 2, mar: 3, march: 3, apr: 4, april: 4,
    may: 5, jun: 6, june: 6, jul: 7, july: 7, aug: 8, august: 8,
    sep: 9, sept: 9, september: 9, oct: 10, october: 10, nov: 11, november: 11, dec: 12, december: 12,
  };

  // Ignore education section when summing work date ranges
  const eduIdx = resumeText.search(/\b(education|academic background)\b/i);
  const workText = eduIdx > 80 ? resumeText.slice(0, eduIdx) : resumeText;

  const dateRangeRe =
    /(?:(jan(?:uary)?|feb(?:ruary)?|mar(?:ch)?|apr(?:il)?|may|jun(?:e)?|jul(?:y)?|aug(?:ust)?|sep(?:t|tember)?|oct(?:ober)?|nov(?:ember)?|dec(?:ember)?)\s+|(\d{1,2})\/)?(19\d{2}|20\d{2})\s*(?:-|–|—|to)\s*(?:(present|current|now|till\s*date)|(?:(jan(?:uary)?|feb(?:ruary)?|mar(?:ch)?|apr(?:il)?|may|jun(?:e)?|jul(?:y)?|aug(?:ust)?|sep(?:t|tember)?|oct(?:ober)?|nov(?:ember)?|dec(?:ember)?)\s+|(\d{1,2})\/)?(19\d{2}|20\d{2}))/gi;

  const intervals: [number, number][] = [];
  let dateMatch: RegExpExecArray | null;
  while ((dateMatch = dateRangeRe.exec(workText)) !== null) {
    const startMonth = dateMatch[1]
      ? MONTH_MAP[dateMatch[1].toLowerCase()] ?? 1
      : dateMatch[2]
        ? Math.min(12, Math.max(1, parseInt(dateMatch[2], 10)))
        : 1;
    const startYear = parseInt(dateMatch[3], 10);

    let endYear = currentYear;
    let endMonth = currentMonth;
    if (!dateMatch[4]) {
      endYear = parseInt(dateMatch[7], 10);
      endMonth = dateMatch[5]
        ? MONTH_MAP[dateMatch[5].toLowerCase()] ?? 12
        : dateMatch[6]
          ? Math.min(12, Math.max(1, parseInt(dateMatch[6], 10)))
          : 12;
    }

    const startTotal = startYear * 12 + startMonth;
    const endTotal = endYear * 12 + endMonth;
    if (endTotal >= startTotal && startYear >= 1980 && endYear <= currentYear + 1) {
      intervals.push([startTotal, endTotal]);
    }
  }

  let dateYears: number | null = null;
  if (intervals.length > 0) {
    intervals.sort((a, b) => a[0] - b[0]);
    const merged: [number, number][] = [intervals[0]];
    for (let i = 1; i < intervals.length; i++) {
      const prev = merged[merged.length - 1];
      const curr = intervals[i];
      if (curr[0] <= prev[1]) {
        prev[1] = Math.max(prev[1], curr[1]);
      } else {
        merged.push(curr);
      }
    }
    const totalMonths = merged.reduce((sum, [s, e]) => sum + Math.max(1, e - s + 1), 0);
    dateYears = Math.round((totalMonths / 12) * 10) / 10;
  }

  let resumeYears: number | null = null;
  let resumeSource = 'Not detected on resume';
  if (dateYears !== null && explicitYears !== null) {
    resumeYears = Math.max(dateYears, explicitYears);
    resumeSource =
      explicitYears >= dateYears
        ? `Stated on resume & verified across ${intervals.length} role${intervals.length > 1 ? 's' : ''}`
        : `Calculated from ${intervals.length} work date range${intervals.length > 1 ? 's' : ''}`;
  } else if (dateYears !== null) {
    resumeYears = dateYears;
    resumeSource = `Calculated from ${intervals.length} work date range${intervals.length > 1 ? 's' : ''}`;
  } else if (explicitYears !== null) {
    resumeYears = explicitYears;
    resumeSource = 'Explicitly stated on resume';
  }

  const resumeLabel =
    resumeYears === null
      ? 'Not detected'
      : `${Number.isInteger(resumeYears) ? resumeYears : resumeYears.toFixed(1)} year${resumeYears === 1 ? '' : 's'}`;

  let status: ExperienceMatch['status'] = 'unspecified';
  if (jdRequiredYears !== null && resumeYears !== null) {
    if (resumeYears >= jdRequiredYears) {
      status = 'meets';
    } else if (resumeYears >= jdRequiredYears - 1) {
      status = 'close';
    } else {
      status = 'below';
    }
  }

  return {
    jdRequiredYears,
    jdMaxYears,
    jdLabel,
    jdSnippet,
    resumeYears,
    resumeLabel,
    resumeSource,
    status,
  };
}

/**
 * Strips trailing HR/EEO/Benefits boilerplate sections so they do not dilute keyword or context matching.
 */
function stripJdBoilerplate(jdText: string): string {
  const boilerplateHeading =
    /\n\s*(?:equal opportunity employer|eeo statement|benefits(?:\s+and\s+perks)?|what we offer|why join us|compensation(?:\s+and\s+benefits)?|reasonable accommodation|about the company)\b/i;
  const match = boilerplateHeading.exec(jdText);
  if (match && match.index > jdText.length * 0.35) {
    return jdText.slice(0, match.index).trim();
  }
  return jdText;
}

/**
 * Separates Experience text from Skills-only text so keywords proven in Experience receive full weight.
 */
function splitResumeSections(resumeText: string): { experienceText: string; skillsOnlyText: string } {
  const skillsMatch = /\n\s*(?:technical\s+|core\s+|key\s+)?skills\b/i.exec(resumeText);
  const expMatch = /\n\s*(?:work\s+|professional\s+)?experience\b/i.exec(resumeText);

  if (skillsMatch && expMatch) {
    if (expMatch.index < skillsMatch.index) {
      return {
        experienceText: resumeText.slice(expMatch.index, skillsMatch.index),
        skillsOnlyText: resumeText.slice(skillsMatch.index),
      };
    }
    return {
      experienceText: resumeText.slice(expMatch.index),
      skillsOnlyText: resumeText.slice(skillsMatch.index, expMatch.index),
    };
  }
  return { experienceText: resumeText, skillsOnlyText: '' };
}

/**
 * Computes client-side unigram + bigram cosine similarity (0-100) between JD and resume.
 */
function computeContextSimilarity(jdCore: string, resumeText: string): number {
  const tokenize = (text: string): string[] =>
    text
      .toLowerCase()
      .replace(/[^a-z0-9+#.\s-]/g, ' ')
      .split(/\s+/)
      .filter((w) => w.length >= 3 && !STOP_WORDS.has(w));

  const jdTokens = tokenize(jdCore);
  const resTokens = tokenize(resumeText);
  if (jdTokens.length === 0 || resTokens.length === 0) return 0;

  const buildTf = (tokens: string[]) => {
    const map = new Map<string, number>();
    for (let i = 0; i < tokens.length; i++) {
      map.set(tokens[i], (map.get(tokens[i]) ?? 0) + 1);
      if (i + 1 < tokens.length) {
        const bigram = `${tokens[i]}_${tokens[i + 1]}`;
        map.set(bigram, (map.get(bigram) ?? 0) + 1.5);
      }
    }
    return map;
  };

  const tfA = buildTf(jdTokens);
  const tfB = buildTf(resTokens);

  let dot = 0;
  let normA = 0;
  let normB = 0;
  tfA.forEach((v, k) => {
    normA += v * v;
    const vb = tfB.get(k);
    if (vb) dot += v * vb;
  });
  tfB.forEach((v) => {
    normB += v * v;
  });

  if (normA === 0 || normB === 0) return 0;
  const cosine = dot / (Math.sqrt(normA) * Math.sqrt(normB));
  // Scale typical resume-to-JD cosine (0.05–0.45) to a readable 0–100 score
  return Math.min(100, Math.round(cosine * 220));
}

function extractEducationAndCerts(jdCore: string, resumeText: string): EducationCertMatch {
  const DEGREE_LEVELS: { rank: number; label: string; re: RegExp }[] = [
    { rank: 4, label: 'Ph.D. / Doctorate', re: /\b(ph\.?d\.?|doctorate)\b/i },
    { rank: 3, label: "Master's Degree", re: /\b(master'?s|m\.s\.|m\.a\.|mba|m\.eng)\b/i },
    { rank: 2, label: "Bachelor's Degree", re: /\b(bachelor'?s|b\.s\.|b\.a\.|b\.eng|b\.tech|undergraduate degree)\b/i },
    { rank: 1, label: "Associate's Degree", re: /\b(associate'?s|a\.s\.|a\.a\.)\b/i },
  ];

  const findHighestDegree = (text: string) => {
    // Prefer lowest required degree in JD if phrased as "Bachelor's or Master's", highest on resume
    const matches = DEGREE_LEVELS.filter((d) => d.re.test(text));
    return matches;
  };

  const jdMatches = findHighestDegree(jdCore);
  const resMatches = findHighestDegree(resumeText);

  const jdDegreeObj = jdMatches.length > 0 ? jdMatches[jdMatches.length - 1] : null; // minimum acceptable
  const resDegreeObj = resMatches.length > 0 ? resMatches[0] : null; // highest earned

  let degreeStatus: EducationCertMatch['degreeStatus'] = 'unspecified';
  if (jdDegreeObj && resDegreeObj) {
    degreeStatus = resDegreeObj.rank >= jdDegreeObj.rank ? 'meets' : 'below';
  } else if (jdDegreeObj && !resDegreeObj) {
    degreeStatus = 'below';
  }

  const CERT_CATALOG: { label: string; re: RegExp }[] = [
    { label: 'Security+', re: /\bsecurity\+|comptia\s+security\+/i },
    { label: 'CISSP', re: /\bcissp\b/i },
    { label: 'PMP', re: /\bpmp\b/i },
    { label: 'AWS Certified', re: /\baws\s+certified\b/i },
    { label: 'ISTQB', re: /\bistqb\b/i },
    { label: 'Six Sigma', re: /\bsix\s+sigma\b/i },
    { label: 'CISM', re: /\bcism\b/i },
    { label: 'ITIL', re: /\bitil\b/i },
    { label: 'Secret Clearance', re: /\b(active\s+)?(top\s+)?secret\s+clearance|ts\/sci\b/i },
    { label: 'CPA', re: /\bcpa\b/i },
  ];

  const jdCerts = CERT_CATALOG.filter((c) => c.re.test(jdCore)).map((c) => c.label);
  const matchedCerts = jdCerts.filter((label) => {
    const def = CERT_CATALOG.find((c) => c.label === label);
    return def ? def.re.test(resumeText) : false;
  });
  const missingCerts = jdCerts.filter((c) => !matchedCerts.includes(c));

  return {
    jdDegree: jdDegreeObj?.label ?? null,
    resumeDegree: resDegreeObj?.label ?? null,
    degreeStatus,
    jdCerts,
    matchedCerts,
    missingCerts,
  };
}

function buildActionableSuggestions(
  jdCore: string,
  matchedKeywords: KeywordItem[],
  missingKeywords: KeywordItem[],
  experienceMatch: ExperienceMatch,
  educationCertMatch: EducationCertMatch,
): ActionableSuggestions {
  const firstLine = jdCore.split('\n').find((l) => l.trim().length > 4)?.trim() ?? 'Target Role';
  const cleanTitle = firstLine.split(/[—–|]/)[0].trim().slice(0, 60);

  const topMatched = matchedKeywords.slice(0, 3).map((k) => k.term);
  const topMissing = missingKeywords.slice(0, 3).map((k) => k.term);
  const yearsPhrase =
    experienceMatch.resumeYears !== null
      ? `${experienceMatch.resumeLabel} of experience`
      : 'proven hands-on experience';

  const tailoredSummary = `Results-driven ${cleanTitle} candidate with ${yearsPhrase}${
    topMatched.length > 0 ? ` across ${topMatched.join(', ')}` : ''
  }. Seeking to deliver measurable impact by applying expertise in ${
    topMissing.length > 0 ? topMissing.join(', ') : 'cross-functional execution and quality delivery'
  } to drive reliability and team velocity.`;

  const skillsWithoutExperienceProof = matchedKeywords
    .filter((k) => k.provenInExperience === false)
    .slice(0, 6)
    .map((k) => k.term);

  const recommendations: string[] = [];
  if (missingKeywords.length > 0) {
    recommendations.push(
      `Add missing high-priority JD skills where applicable: ${missingKeywords
        .slice(0, 4)
        .map((k) => k.term)
        .join(', ')}.`,
    );
  }
  if (skillsWithoutExperienceProof.length > 0) {
    recommendations.push(
      `Back up Skills-only keywords (${skillsWithoutExperienceProof.slice(0, 3).join(', ')}) with concrete Experience bullets showing how you applied them.`,
    );
  }
  if (experienceMatch.status === 'below') {
    recommendations.push(
      `The JD asks for ${experienceMatch.jdLabel} while your resume shows ${experienceMatch.resumeLabel}. Highlight relevant projects, internships, or leadership scope to bridge the gap.`,
    );
  }
  if (educationCertMatch.missingCerts.length > 0) {
    recommendations.push(
      `Mention required credentials/clearances if you hold them: ${educationCertMatch.missingCerts.join(', ')}.`,
    );
  }

  return {
    tailoredSummary,
    skillsWithoutExperienceProof,
    recommendations,
  };
}

export function analyzeAtsMatch(jdText: string, resumeText: string): AtsAnalysisResult {
  const cleanJd = stripJdBoilerplate(jdText.trim());
  const cleanResume = resumeText.trim();
  const { experienceText } = splitResumeSections(cleanResume);

  const matchedKeywords: KeywordItem[] = [];
  const missingKeywords: KeywordItem[] = [];
  const coveredAliases = new Set<string>();

  // 1. Dictionary matching with Experience-proof tracking
  for (const skill of SKILL_DICTIONARY) {
    let jdCount = 0;
    for (const alias of skill.aliases) {
      jdCount += countOccurrences(cleanJd, alias);
    }
    if (jdCount === 0) continue;

    skill.aliases.forEach((a) => coveredAliases.add(a.toLowerCase()));
    coveredAliases.add(skill.canonical.toLowerCase());

    let resumeCount = 0;
    let expCount = 0;
    for (const alias of skill.aliases) {
      resumeCount += countOccurrences(cleanResume, alias);
      expCount += countOccurrences(experienceText, alias);
    }

    const importance: 'required' | 'preferred' = skill.aliases.every((a) =>
      isPreferredContext(cleanJd, a),
    )
      ? 'preferred'
      : 'required';

    const item: KeywordItem = {
      term: skill.canonical,
      category: skill.category,
      importance,
      jdCount,
      resumeCount,
      matched: resumeCount > 0,
      provenInExperience: resumeCount > 0 ? expCount > 0 : false,
    };

    if (item.matched) {
      matchedKeywords.push(item);
    } else {
      missingKeywords.push(item);
    }
  }

  // 2. Dynamic JD keyword extraction
  const dynamicTerms = extractDynamicKeywords(cleanJd, coveredAliases);
  for (const dyn of dynamicTerms) {
    const resumeCount = countOccurrences(cleanResume, dyn.term);
    const expCount = countOccurrences(experienceText, dyn.term);
    const item: KeywordItem = {
      term: dyn.term,
      category: 'domain',
      importance: isPreferredContext(cleanJd, dyn.term) ? 'preferred' : 'required',
      jdCount: dyn.count,
      resumeCount,
      matched: resumeCount > 0,
      provenInExperience: resumeCount > 0 ? expCount > 0 : false,
    };
    if (item.matched) {
      matchedKeywords.push(item);
    } else {
      missingKeywords.push(item);
    }
  }

  // Sort keywords: required first, then by frequency in JD
  const sortKeywords = (a: KeywordItem, b: KeywordItem) => {
    if (a.importance !== b.importance) return a.importance === 'required' ? -1 : 1;
    return b.jdCount - a.jdCount;
  };
  matchedKeywords.sort(sortKeywords);
  missingKeywords.sort(sortKeywords);

  // 3. Section-Weighted Keyword Score (0-100)
  // Keywords proven in Experience get 1.0x credit; Skills-only keywords get 0.7x credit.
  const allKeywords = [...matchedKeywords, ...missingKeywords];
  const weightOf = (k: KeywordItem) =>
    (k.category === 'hard_skill' ? 2.0 : k.category === 'domain' ? 1.4 : 1.0) *
    (k.importance === 'required' ? 1.5 : 0.8);

  const totalWeight = allKeywords.reduce((sum, k) => sum + weightOf(k), 0);
  const matchedWeight = matchedKeywords.reduce(
    (sum, k) => sum + weightOf(k) * (k.provenInExperience ? 1.0 : 0.7),
    0,
  );
  const keywordMatch =
    totalWeight > 0 ? Math.round((matchedWeight / totalWeight) * 100) : 50;

  // 4. Impact & Quantification Score
  const bullets = extractResumeBullets(cleanResume);
  const quantifiedBullets = bullets.filter(hasQuantifiedMetric).length;
  const metricRatio = bullets.length > 0 ? quantifiedBullets / bullets.length : 0;
  const impactMetrics = Math.min(100, Math.round(metricRatio * 140 + (bullets.length >= 4 ? 20 : 0)));

  // 5. ATS Formatting & Section Score
  const sectionChecks = evaluateSections(cleanResume);
  const passedChecks = sectionChecks.filter((c) => c.passed).length;
  const atsFormatting = Math.round((passedChecks / sectionChecks.length) * 100);

  // 6. Context Similarity (TF-IDF Bigram Cosine) & Role/Seniority Alignment
  const contextSimilarity = computeContextSimilarity(cleanJd, cleanResume);
  const experienceMatch = extractExperienceMatch(cleanJd, cleanResume);
  const educationCertMatch = extractEducationAndCerts(cleanJd, cleanResume);

  const seniorityTerms = ['senior', 'staff', 'principal', 'lead', 'manager', 'director', 'junior', 'intern'];
  const jdSeniority = seniorityTerms.filter((t) => new RegExp(`\\b${t}\\b`, 'i').test(cleanJd));
  const resumeHasSeniority =
    jdSeniority.length === 0 ||
    jdSeniority.some((t) => new RegExp(`\\b${t}\\b`, 'i').test(cleanResume));

  const titleLine = cleanJd.split('\n')[0] ?? '';
  const titleWords = titleLine
    .toLowerCase()
    .replace(/[^a-z\s]/g, ' ')
    .split(/\s+/)
    .filter((w) => w.length >= 3 && !STOP_WORDS.has(w));
  const titleHits = titleWords.filter((w) => new RegExp(`\\b${w}\\b`, 'i').test(cleanResume)).length;
  const titleScore = titleWords.length > 0 ? Math.round((titleHits / titleWords.length) * 100) : 80;

  const yearsBonus =
    experienceMatch.status === 'meets' ? 95 : experienceMatch.status === 'close' ? 75 : experienceMatch.status === 'below' ? 45 : 80;

  const roleAlignment = Math.round(
    (resumeHasSeniority ? 90 : 60) * 0.3 +
      titleScore * 0.35 +
      yearsBonus * 0.2 +
      contextSimilarity * 0.15,
  );

  // Overall weighted ATS score (includes Keyword Match + Context Similarity + Impact + Formatting + Role Alignment)
  const overallScore = Math.max(
    5,
    Math.min(
      99,
      Math.round(
        keywordMatch * 0.45 +
          contextSimilarity * 0.15 +
          impactMetrics * 0.15 +
          atsFormatting * 0.12 +
          roleAlignment * 0.13,
      ),
    ),
  );

  const grade: AtsAnalysisResult['grade'] =
    overallScore >= 80
      ? 'Strong Match'
      : overallScore >= 65
        ? 'Good Match'
        : overallScore >= 45
          ? 'Needs Tailoring'
          : 'Low Match';

  const requiredKeywords = allKeywords.filter((k) => k.importance === 'required');
  const matchedRequired = requiredKeywords.filter((k) => k.matched).length;
  const requiredMatchRate =
    requiredKeywords.length > 0
      ? Math.round((matchedRequired / requiredKeywords.length) * 100)
      : 100;

  const summary =
    overallScore >= 80
      ? `Your resume is a strong match (${overallScore}/100) with ${matchedKeywords.length} of ${allKeywords.length} key terms covered. Polish the suggested bullets to lock in top-tier ATS ranking.`
      : overallScore >= 65
        ? `Solid foundation (${overallScore}/100), but you are missing ${missingKeywords.length} JD keywords. Applying the rewrites below will noticeably boost your ATS rank.`
        : `Your resume currently scores ${overallScore}/100 and is missing ${missingKeywords.length} important terms from this job description. Use the missing keywords and exact bullet rewrites below to tailor it in minutes.`;

  const rewrites = buildRewriteSuggestions(cleanResume, bullets, missingKeywords);

  // 7. Extract ALL skills the candidate has on their resume (matched to JD + additional resume skills)
  const matchedTermSet = new Set(matchedKeywords.map((k) => k.term.toLowerCase()));
  const resumeSkillMap = new Map<string, ResumeSkillItem>();

  for (const skill of SKILL_DICTIONARY) {
    let count = 0;
    for (const alias of skill.aliases) {
      count += countOccurrences(cleanResume, alias);
    }
    if (count > 0) {
      resumeSkillMap.set(skill.canonical.toLowerCase(), {
        term: skill.canonical,
        matchesJd: matchedTermSet.has(skill.canonical.toLowerCase()),
        count,
      });
    }
  }

  // Also parse items from any explicit "Skills:" / "Technical Skills:" line on the resume
  const resumeLines = cleanResume.split('\n');
  for (let i = 0; i < resumeLines.length; i++) {
    const line = resumeLines[i].trim();
    const isInlineSkills = /^(technical\s+|core\s+|key\s+)?skills\s*[:\-]\s*(.+)$/i.exec(line);
    const isSkillsHeader = /^(technical\s+|core\s+|key\s+)?skills$/i.test(line);
    const rawItemsLine = isInlineSkills
      ? isInlineSkills[2]
      : isSkillsHeader && resumeLines[i + 1]
        ? resumeLines[i + 1]
        : null;

    if (rawItemsLine) {
      const parts = rawItemsLine
        .split(/[,•|;]+/)
        .map((p) => p.replace(/^[\s\-*]+|[\s.]+$/g, '').trim())
        .filter((p) => p.length >= 2 && p.length <= 36 && /[a-zA-Z]/.test(p) && !STOP_WORDS.has(p.toLowerCase()));
      for (const part of parts) {
        const key = part.toLowerCase();
        if (!resumeSkillMap.has(key)) {
          resumeSkillMap.set(key, {
            term: part,
            matchesJd: matchedTermSet.has(key),
            count: 1,
          });
        }
      }
    }
  }

  const resumeSkills = Array.from(resumeSkillMap.values()).sort((a, b) => {
    if (a.matchesJd !== b.matchesJd) return a.matchesJd ? -1 : 1;
    return b.count - a.count;
  });

  const suggestions = buildActionableSuggestions(
    cleanJd,
    matchedKeywords,
    missingKeywords,
    experienceMatch,
    educationCertMatch,
  );

  return {
    overallScore,
    grade,
    subScores: {
      keywordMatch,
      impactMetrics,
      atsFormatting,
      roleAlignment,
      contextSimilarity,
    },
    summary,
    experienceMatch,
    educationCertMatch,
    suggestions,
    matchedKeywords,
    missingKeywords,
    resumeSkills,
    rewrites,
    sectionChecks,
    stats: {
      jdWordCount: cleanJd.split(/\s+/).filter(Boolean).length,
      resumeWordCount: cleanResume.split(/\s+/).filter(Boolean).length,
      quantifiedBullets,
      totalBullets: bullets.length,
      requiredMatchRate,
    },
  };
}
