export const company = {
  name: 'SprentAI',
  legalName: 'SprentAI Inc.',
  tagline: 'Software development and AI training, engineered as one system.',
  email: 'hello@sprentai.com',
  phone: '+62 (831) 3737 0436',
  phoneHref: 'tel:+10000000000',
  hours: '9:00–18:00',
  address: 'Your office address',
}

// After each account is created, paste the full profile URL into href.
// Leave href empty until then. Only these URL letters need to change.
export const socialLinks = [
  { id: 'linkedin', name: 'LinkedIn', href: 'https://www.linkedin.com/company/sprentai/' },
  { id: 'x', name: 'X', href: 'https://x.com/sprentai' },
  { id: 'facebook', name: 'Facebook', href: 'https://www.facebook.com/sprentai' },
  { id: 'instagram', name: 'Instagram', href: 'https://www.instagram.com/sprentai' },
  { id: 'youtube', name: 'YouTube', href: 'https://www.youtube.com/channel/UC_x9-67Wrd5PyxJ-o7_Wj9w' },
]

export const navPrimary = [
  { to: '/technology', key: 'nav.technology' },
  { to: '/domains', key: 'nav.domains' },
  { to: '/cases', key: 'nav.cases' },
  { to: '/services', key: 'nav.services' },
  { to: '/movies', key: 'nav.movies' },
  { to: '/news', key: 'nav.news' },
  { to: '/column', key: 'nav.column' },
  { to: '/company', key: 'nav.company' },
  { to: '/faq', key: 'nav.faq' },
]

export const newsItems = [
  {
    slug: 'winter-hours-2026',
    date: '2026.12.08',
    category: 'Company',
    title: 'Year-end operating hours',
    body: 'SprentAI will operate on a reduced schedule from December 29 to January 3. Project delivery windows remain confirmed with each client team.',
  },
  {
    slug: 'eval-lab-open',
    date: '2026.10.30',
    category: 'Media / Event',
    title: 'SprentAI Evaluation Lab opens for private model reviews',
    body: 'Clients can now book a closed evaluation sprint covering preference ranking, safety review, and task-level scoring before a production launch.',
  },
  {
    slug: 'site-launch',
    date: '2026.07.16',
    category: 'Company',
    title: 'Corporate website renewed',
    body: 'We rebuilt the SprentAI website to explain our software practice and AI training operations in one place.',
  },
  {
    slug: 'pilot-program',
    date: '2026.06.22',
    category: 'Service',
    title: 'Free pilot program for new training projects',
    body: 'New clients can start with a scoped labeling or evaluation pilot before committing to a full production workflow.',
  },
]

export const columnItems = [
  {
    slug: 'what-is-ai-training',
    date: '2026.11.03',
    tags: ['AI training', 'Operations'],
    title: 'What AI training operations actually include: workflow, quality, and launch criteria',
    excerpt: 'A practical map of collection, annotation, review, evaluation, and the handoff into model training.',
  },
  {
    slug: 'rlhf-quality',
    date: '2025.07.20',
    tags: ['RLHF', 'Quality'],
    title: 'Why preference data is hard: disagreement, rater drift, and how to measure both',
    excerpt: 'Human preference is useful only when the rubric, calibration, and audit loop are designed together.',
  },
  {
    slug: 'eval-before-scale',
    date: '2025.07.20',
    tags: ['Evaluation', 'LLM'],
    title: 'Evaluate before you scale: a scoring design for language and agent systems',
    excerpt: 'How to turn product requirements into repeatable test sets, gold labels, and release gates.',
  },
  {
    slug: 'multimodal-annotation',
    date: '2025.06.18',
    tags: ['Multimodal', 'Annotation'],
    title: 'Multimodal labeling without broken context: image, audio, and document workflow',
    excerpt: 'Cross-modal tasks fail when each asset is labeled in isolation. Here is a tighter operating model.',
  },
  {
    slug: 'roi-ai-ops',
    date: '2025.06.18',
    tags: ['Cost', 'Planning'],
    title: 'How to estimate AI training cost: people, review depth, and software overhead',
    excerpt: 'A simple model for comparing in-house labeling, vendor operations, and a hybrid delivery team.',
  },
  {
    slug: 'tooling-quality',
    date: '2025.05.25',
    tags: ['Software', 'Tools'],
    title: 'The labeling tool changes the label: interface design for consistent training data',
    excerpt: 'Why custom review software often improves quality more than adding extra annotators.',
  },
]

export const services = [
  {
    slug: 'training-ops',
    title: 'AI Training Operations',
    summary: 'Managed labeling, ranking, transcription, and review teams with calibrated guidelines.',
  },
  {
    slug: 'evaluation',
    title: 'Model Evaluation',
    summary: 'Task benches, red-team reviews, and release scoring for language, vision, and agent systems.',
  },
  {
    slug: 'software',
    title: 'Custom Software',
    summary: 'Internal tools, annotation consoles, data pipelines, and production applications.',
  },
  {
    slug: 'platforms',
    title: 'Training Platforms',
    summary: 'Workflow software that connects datasets, reviewers, audits, and model feedback loops.',
  },
]

// Update only these profile fields after photos and accounts are ready.
// photo: replace the SVG path with a real portrait file.
// socials.href: paste the full profile URL. Leave empty until then.
export const teamMembers = [
  {
    id: 'member-01',
    photo: '/team/member-01.svg',
    name: 'Team member 01',
    role: 'Training operations',
    bio: 'Leads labeling, review, and calibration so every dataset follows one quality definition.',
    socials: [
      { id: 'linkedin', name: 'LinkedIn', href: '' },
      { id: 'x', name: 'X', href: '' },
      { id: 'facebook', name: 'Facebook', href: '' },
    ],
  },
  {
    id: 'member-02',
    photo: '/team/Kacper-Warchol.svg',
    name: 'Kacper Warchol',
    role: 'Fullstack AI Education Engineer',
    bio: 'Builds the learning platforms and practice tools that teach AI guidelines, review, and evaluation to new teams.',
    socials: [
      { id: 'linkedin', name: 'LinkedIn', href: 'https://www.linkedin.com/in/kacper-warchol-461918458/' },
      { id: 'x', name: 'X', href: 'https://x.com/KacperWarchol' },
      { id: 'facebook', name: 'Facebook', href: 'https://www.facebook.com/kacper.warchol' },
    ],
  },
  {
    id: 'member-03',
    photo: '/team/Igor-blazhievskyi.svg',
    name: 'Igor Blazhievskyi',
    role: 'Senior Software Engineer',
    bio: 'Architects the services and data pipelines that keep labeling, review, and evaluation connected in production.',
    socials: [
      { id: 'linkedin', name: 'LinkedIn', href: 'https://www.linkedin.com/in/igor-blazhievskiy-854584383/' },
      { id: 'x', name: 'X', href: 'https://x.com/igorblazhievskyi' },
      { id: 'facebook', name: 'Facebook', href: 'https://www.facebook.com/igor.blazhievskyi' },
    ],
  },
  {
    id: 'member-04',
    photo: '/team/Ihsan-faridi.svg',
    name: 'Ihsan Faridi',
    role: 'AI-Powered Fullstack Developer',
    bio: 'Develops the AI-powered tools and platforms that enable AI training operations and model evaluation.',
    socials: [
      { id: 'linkedin', name: 'LinkedIn', href: 'https://www.linkedin.com/in/ihsan-faridi/' },
      { id: 'x', name: 'X', href: 'https://x.com/ihsanfaridi' },
      { id: 'facebook', name: 'Facebook', href: 'https://www.facebook.com/ihsan.faridi' },
    ],
  },
  {
    id: 'member-05',
    photo: '/team/ryan-salazar.svg',
    name: 'Ryan Salazar',
    role: 'Senior Fullstack Engineer',
    bio: 'Builds annotation consoles, review queues, and production tools around the training workflow.',
    socials: [
      { id: 'linkedin', name: 'LinkedIn', href: 'https://www.linkedin.com/in/ryan-salazar-5363531a/' },
      { id: 'x', name: 'X', href: 'https://x.com/ryansalazar' },
      { id: 'facebook', name: 'Facebook', href: 'https://www.facebook.com/ryan.salazar.549' },
    ],
  },
]

export const domains = [
  {
    slug: 'language',
    label: 'Language / LLM',
    title: 'Language and LLM data',
    text: 'Instruction data, preference ranking, safety review, and multilingual evaluation.',
  },
  {
    slug: 'vision',
    label: 'Vision',
    title: 'Computer vision',
    text: 'Detection, segmentation, OCR, and visual QA for products that cannot miss defects.',
  },
  {
    slug: 'speech',
    label: 'Speech / Audio',
    title: 'Speech and audio',
    text: 'Transcription, speaker turns, intent tags, and listening tests for voice products.',
  },
  {
    slug: 'code',
    label: 'Code / Agents',
    title: 'Code and agents',
    text: 'Unit-test grounded coding tasks, tool-use traces, and agent success criteria.',
  },
]
