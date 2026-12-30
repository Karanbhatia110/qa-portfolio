/**
 * Portfolio Data — Single source of truth.
 * Everything here is sourced directly from KaranBhatia_QA_Resume.pdf.
 * No invented metrics, no phone number, no Class X/XII schooling.
 */

export const PROFILE = {
  name: 'Karan Bhatia',
  role: 'QA & Software Testing',
  tagline: 'Testing software until every flow holds up.',
  location: 'Zirakpur, Punjab',
  summary:
    'MCA student with a strong foundation in Software Testing, STLC, and SDLC. Experienced with manual testing, test case design, bug reporting, regression, smoke, sanity, and functional testing, along with foundational knowledge of Selenium and web locators.',
  focusLine:
    'Detail-oriented and committed to Quality Assurance and test automation.',
  email: 'karanbhatia9780@gmail.com',
  linkedin: 'https://www.linkedin.com/in/karanbhatia110/',
  github: 'https://github.com/Karanbhatia110',
  resumePath: '/KaranBhatia_QA_Resume.pdf',
  resumeFileName: 'KaranBhatia_QA_Resume.pdf',
};

/**
 * EXPERIENCE TOGGLE
 * -----------------
 * Keep `SHOW_EXPERIENCE` set to `false` until you're ready to publish
 * your current QA job on the live website.
 *
 * When you're ready:
 * 1. Set `SHOW_EXPERIENCE = true`
 * 2. Replace the example entry inside `EXPERIENCE_LIST` with your real details
 * 3. Commit & push — Render will automatically rebuild and redeploy.
 */
export const SHOW_EXPERIENCE = false;

export const EXPERIENCE_LIST = [
  {
    id: 'sunfocus-solutions',
    role: 'QA Quality Analyst',
    company: 'Sunfocus Solutions Private Limited',
    companyUrl: 'https://sunfocussolutions.com/',
    location: 'Mohali, Punjab',
    period: 'December 2026 – Present',
    isCurrent: true,
    summary:
      'Performing manual testing for web and mobile applications at Sunfocus Solutions — an IT and software development company delivering custom web, mobile, SaaS, and eCommerce solutions.',
    highlights: [
      'Executing manual and exploratory testing on real browsers and devices to verify core workflows, UI consistency, and usability edge cases.',
      'Preparing and running functional, smoke, regression, and negative checks to ensure new changes stay stable before release.',
      'Documenting structured bug reports with clear steps to reproduce, severity, and environment details, followed by re-testing and defect verification.',
    ],
    tools: [
      'Manual Testing',
      'Exploratory Testing',
      'Functional Testing',
      'Regression Testing',
      'Bug Reporting',
      'Web & Mobile QA',
    ],
  },
];

export const SKILL_GROUPS = [
  {
    id: 'testing',
    category: 'Testing Fundamentals',
    items: [
      'Manual Testing',
      'STLC',
      'SDLC',
      'Test Case Design',
      'Test Scenarios',
      'Bug Life Cycle',
    ],
  },
  {
    id: 'types',
    category: 'Testing Types',
    items: [
      'Functional Testing',
      'Regression Testing',
      'Smoke Testing',
      'Sanity Testing',
      'UI Testing',
      'Integration Testing',
      'Usability Testing',
    ],
  },
  {
    id: 'automation',
    category: 'Automation',
    items: ['Selenium', 'Web Locators'],
  },
  {
    id: 'database',
    category: 'Database',
    items: ['MySQL', 'SQL'],
  },
  {
    id: 'tools',
    category: 'Tools',
    items: ['MS Excel', 'Google Sheets'],
  },
  {
    id: 'defect',
    category: 'Defect Management',
    items: [
      'Defect Identification',
      'Bug Reporting',
      'Re-testing',
      'Defect Verification',
    ],
  },
];

export const PROJECT_FILTERS = [
  'All',
  'Functional',
  'Regression',
  'Integration',
  'Database',
  'Smoke',
];

export const PROJECTS = [
  {
    id: 'esadabahar',
    name: 'eSadabahar',
    subtitle: 'Online Marketplace Web Application',
    url: 'https://www.esadabahar.onrender.com/',
    displayUrl: 'esadabahar.onrender.com',
    motif: 'marketplace',
    filters: ['Functional', 'Regression', 'Database'],
    tags: ['Functional', 'UI Testing', 'Regression', 'SQL Validation'],
    summary:
      'Comprehensive manual QA and SQL database validation across core e-commerce journeys including login, product listings, cart, orders, and user modules.',
    modules: ['Login & User Modules', 'Product Listing', 'Cart & Checkout', 'Order Management'],
    highlights: [
      'Prepared and executed test scenarios and test cases for login, product listing, cart, order, and user modules.',
      'Performed functional testing, UI testing, and regression testing to ensure application stability.',
      'Conducted database validation using SQL for user data, orders, and inventory updates.',
      'Identified and documented defects, followed by re-testing and defect verification.',
    ],
    checklist: [
      { label: 'Login & user module scenarios', area: 'Functional' },
      { label: 'Product listing & cart workflows', area: 'UI & Flow' },
      { label: 'Orders & inventory records check', area: 'SQL' },
      { label: 'Bug logging, re-testing & verification', area: 'Defect' },
    ],
  },
  {
    id: 'aicc',
    name: 'AICC',
    subtitle: 'Event Ticketing Platform',
    url: 'https://aiccdeploy.onrender.com/',
    displayUrl: 'aiccdeploy.onrender.com',
    motif: 'ticketing',
    filters: ['Functional', 'Integration'],
    tags: ['End-to-End', 'Integration', 'Functional', 'Negative Testing'],
    summary:
      'End-to-end verification of the event booking workflow across frontend, backend, and payment gateway integration, including invalid-input and edge-case testing.',
    modules: ['Event Selection', 'Payment Initiation', 'Booking Confirmation', 'Input Edge Cases'],
    highlights: [
      'Tested the end-to-end ticket booking workflow, covering event selection, payment initiation, and booking confirmation.',
      'Performed integration and functional testing across the frontend, backend, and payment gateway to validate the complete booking flow.',
      'Executed negative testing for invalid inputs and edge cases, and re-tested resolved defects to ensure application reliability.',
    ],
    checklist: [
      { label: 'Event selection to confirmation flow', area: 'End-to-End' },
      { label: 'Frontend, backend & payment handoff', area: 'Integration' },
      { label: 'Invalid inputs & boundary edge cases', area: 'Negative' },
      { label: 'Resolved defect re-testing cycle', area: 'Verification' },
    ],
  },
  {
    id: 'zio-ai',
    name: 'Zio.AI',
    subtitle: 'Web Application',
    url: 'https://zio-ai.netlify.app/connect',
    displayUrl: 'zio-ai.netlify.app',
    motif: 'webapp',
    filters: ['Functional', 'Smoke', 'Regression'],
    tags: ['Smoke', 'Regression', 'Functional', 'UI Components'],
    summary:
      'Requirement-driven QA covering authentication, subscription workflows, and UI components, with smoke and regression cycles supporting feature deployments.',
    modules: ['Authentication', 'Subscription Workflows', 'UI Components', 'Release Cycles'],
    highlights: [
      'Validated application features against functional requirements and business rules, designing and executing test cases for authentication, subscription workflows, and UI components.',
      'Performed smoke and regression testing for new feature deployments, re-testing application functionality across multiple testing cycles to verify reliability and defect-free releases.',
    ],
    checklist: [
      { label: 'Requirements & business rule checks', area: 'Functional' },
      { label: 'Authentication & subscription flows', area: 'Test Cases' },
      { label: 'Smoke checks for new deployments', area: 'Smoke' },
      { label: 'Multi-cycle regression verification', area: 'Regression' },
    ],
  },
];

export const EDUCATION = [
  {
    id: 'mca',
    degree: 'Master of Computer Application (MCA)',
    institution: 'Chandigarh University, Punjab',
    period: '2026 – 2028',
    note: 'Expected',
  },
  {
    id: 'bca',
    degree: 'Bachelor of Computer Applications (BCA)',
    institution: 'Chitkara University, Patiala, Punjab',
    period: '2023 – 2026',
    note: '7.84 CGPA',
  },
];
