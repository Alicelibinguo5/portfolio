// Work projects shown on /projects and rendered at /work/[slug].
// Keep everything here public-safe: no internal system names, team names, or
// confidential numbers. Facts below come from the resume; deepen each one
// with the design decisions you made and what you would do differently.

export type CaseStudy = {
  slug: string
  company: string
  role: string
  period: string
  // Short name (1-3 words) shown as the heading.
  title: string
  // Descriptive one-liner shown under the heading on the case-study page.
  subtitle?: string
  tagline: string
  // One short sentence for project cards on /projects. Falls back to tagline.
  cardSummary?: string
  metrics: { value: string; label: string }[]
  problem: string
  approach: string[]
  results: string[]
  stack: string[]
  liveUrl?: string
  liveLabel?: string
  // Side projects are linked from Featured apps, not listed under Production projects.
  sideProject?: boolean
  // Screenshot of the live site shown next to the page header.
  heroImage?: { src: string; alt: string; domain: string }
  approachHeading?: string
  resultsHeading?: string
  // Extra sections rendered after the main grid.
  sections?: { heading: string; items: string[] }[]
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: 'ai-training-data-pipelines',
    company: 'Reka AI',
    role: 'Member of Technical Staff, Data Platform',
    period: '2026',
    title: 'Video Data Pipelines',
    subtitle: 'Video training-data pipelines for world models',
    tagline:
      'I build the Ray and PySpark pipelines that turn raw video into clean training data for pretraining, SFT, and distillation.',
    cardSummary: 'Ray and PySpark pipelines that turn raw video into training data for pretraining, SFT, and distillation.',
    metrics: [
      { value: 'Video', label: 'Multimodal data' },
      { value: 'CPU + GPU', label: 'Ray workloads' },
      { value: '3', label: 'Training stages served' },
    ],
    problem:
      'The research team needs a lot of video, prepared the same way every time: extracted, run through batch inference, checked, and packaged so the training stack can stream it. One bad batch that slips through burns GPU hours later, so I wanted to catch it early.',
    approach: [
      'Tuned the PySpark and Ray-on-Kubernetes pipelines that prepare the video.',
      'Moved extraction and batch inference onto Ray so CPU and GPU nodes stay busy instead of waiting on each other.',
      'Added data-quality checks and QA reports that run before anything reaches training.',
      'Sent pipeline health to Slack so I hear about failures right away.',
      'Packaged the output as Energon WebDatasets, which the researchers can stream directly.',
    ],
    results: [
      'Bad data gets caught before training, not after a wasted run.',
      'Research gets ready-to-train WebDatasets for pretraining, SFT, and distillation.',
      'Better CPU and GPU utilization across extraction and batch-inference jobs.',
    ],
    stack: ['Ray (CPU + GPU workers)', 'Kubernetes', 'PySpark', 'Python', 'Energon WebDataset', 'Batch inference', 'Slack alerts'],
  },
  {
    slug: 'petabyte-lakehouse-spark',
    company: 'Apple',
    role: 'Senior Software Engineer, Data Platform',
    period: '2021 – 2026',
    title: 'Lakehouse Spark Platform',
    subtitle: 'Scaling a microservice application to run 2,000+ Spark jobs daily on a 20 PB Iceberg lakehouse',
    tagline:
      'I scaled the service that launches 2,000+ Spark jobs a day on our lakehouse, then tuned Spark to make those jobs faster and cheaper.',
    cardSummary: 'Scaled the service that runs 2,000+ Spark jobs a day, then tuned Spark to save about $0.5M a year.',
    metrics: [
      { value: '20 PB', label: 'Iceberg data lake' },
      { value: '$0.5M', label: 'Saved per year' },
      { value: '75%', label: 'Faster micro-batches' },
    ],
    problem:
      'Our shared platform ran Spark jobs against a 20 PB Iceberg data lake. As more teams piled on, the microservice that launches and manages those jobs had to keep up, and our micro-batch ETL pipelines on AWS were slower and pricier than they should have been.',
    approach: [
      'Scaled the microservice that runs 2,000+ Spark jobs a day across the lakehouse.',
      'Tuned Spark configs across 20+ ETL pipelines running on Airflow, Spark, and Kubernetes in AWS.',
      'Pushed Snowflake and dbt adoption, wired them into Airflow, and migrated legacy pipelines onto them.',
    ],
    results: [
      'About $0.5M a year saved on compute.',
      'Micro-batch runs got 75% shorter.',
      'Internal lakehouse usage grew 20% year over year.',
    ],
    stack: ['Apache Spark', 'Apache Iceberg (20 PB)', 'Airflow', 'Kubernetes', 'AWS', 'Snowflake', 'dbt', 'Python', 'Microservices'],
  },
  {
    slug: 'lakehouse-migration-agent',
    company: 'Apple',
    role: 'Senior Software Engineer, Data Platform',
    period: '2021 – 2026',
    title: 'Lakehouse Migration Agent',
    subtitle: 'An agentic AI application that assesses and migrates lakehouse jobs through a conversational interface',
    tagline:
      'MCP servers and a chat interface so teams can assess and migrate Snowflake ingestion jobs to the lakehouse by talking to an agent, plus evals so I could trust what it said.',
    cardSummary: 'A chat agent on MCP servers, checked by evals, that cut migration assessments from weeks to minutes.',
    metrics: [
      { value: 'Weeks → min', label: 'Assessment time' },
      { value: 'MCP', label: 'Agent tooling' },
      { value: 'LLM evals', label: 'Reliability checks' },
    ],
    problem:
      'To find out if an ingestion job could move from Snowflake to the lakehouse, someone had to dig through it by hand. One assessment could take weeks.',
    approach: [
      'Built MCP servers that give the agent the lakehouse context it needs to judge whether a job can migrate.',
      'Built a full-stack chat interface so teams can assess and migrate jobs just by talking to the agent.',
      'Built an LLM evaluation framework to check the agent was reliable before anyone depended on it.',
    ],
    results: [
      'Assessments went from weeks to minutes.',
      'The agent’s answers are checked by evals, not taken on trust.',
    ],
    stack: ['MCP servers', 'LLM agent', 'LLM eval framework', 'Python', 'Full-stack web app', 'Snowflake', 'Apache Iceberg'],
  },
  {
    slug: 'dinner-match-lab',
    company: 'Dinner Match Lab',
    role: 'Founder and sole engineer',
    period: '2026 – present',
    title: 'Dinner Match Lab',
    subtitle: 'A meal recommendation app that learns your taste from every swipe',
    tagline:
      'I designed, built, and run Dinner Match Lab end to end: swipe-based recipe picks, a learned reranker, daily personalized top 10s, and the data pipelines behind them, on web and mobile.',
    cardSummary: 'A swipe-based recipe app whose learned reranker builds each user a personalized top 10 every day.',
    metrics: [
      { value: 'Top 10', label: 'Personalized picks per user, daily' },
      { value: 'Web + mobile', label: 'Next.js and Expo apps' },
      { value: '180+', label: 'Backend tests' },
    ],
    problem:
      'Deciding what to cook is a small decision that eats a surprising amount of time every day. Recipe sites give you endless lists; I wanted an app that gets to a good answer in a few swipes and gets better the more you use it.',
    approach: [
      'Built a swipe interface where every like, dislike, save, and cook is logged as an event that feeds the recommender.',
      'Designed a hybrid reranker: rule-based scoring for taste profile, cuisine, weekday, and holiday context, plus a scikit-learn model trained on each user’s recent interactions.',
      'Generate a deterministic top 10 for each user every day, and keep anything recently seen or disliked out for 7 days.',
      'Built ingestion pipelines that pull recipes and nutrition data from several sources, with parsing and data-quality fixes for ingredients, plurals, and fractions.',
      'Ran it as a product: FastAPI and Postgres backend with Redis caching and scheduled jobs, daily email picks, a Next.js web app, and an Expo mobile app.',
      'Replaced a paywall with optional Stripe donations to keep the core experience free.',
    ],
    results: [
      'Live at dinnermatchlab.com, with a fresh personalized deck every day.',
      'Recommendations adapt to each user’s swipes instead of a one-size-fits-all list.',
      'Recommendation logic is covered by unit and regression tests, so ranking changes ship safely.',
    ],
    stack: ['Python', 'FastAPI', 'PostgreSQL', 'Redis', 'scikit-learn', 'Next.js', 'React', 'TypeScript', 'Expo / React Native', 'Stripe', 'LangChain + Gemini'],
    liveUrl: 'https://www.dinnermatchlab.com/',
    heroImage: {
      src: '/previews/dinner-match-lab.webp',
      alt: 'Dinner Match Lab home page: vibe buttons (comfort, healthy, easy weeknight) above a recipe card',
      domain: 'dinnermatchlab.com',
    },
  },
  {
    // Facts checked against the Moriarty repo (backend/main.py, services/agent.py,
    // services/stress.py, evaluation/, baseline.csv, eval_after_fix.json).
    slug: 'moriarty-ai',
    company: 'Moriarty AI',
    role: 'Solo builder · beta',
    period: '2026',
    title: 'Moriarty AI',
    subtitle: 'An LLM agent that plays an evasive fraud suspect so examiners can practice interviews',
    tagline:
      'A beta I built and run on my own: fraud examiners interview an AI suspect who lies, deflects, and can walk out, then get scored feedback on their questioning.',
    cardSummary: 'A beta I built solo: examiners question an AI suspect that lies and deflects, then get scored feedback.',
    metrics: [
      { value: '0.55 → 1.0', label: 'Eval score after one prompt fix' },
      { value: '36', label: 'Hand-written eval turns' },
      { value: '6 + 1', label: 'Suspect personas (plus a generic one)' },
    ],
    problem:
      'Fraud examiners mostly learn to interview on real cases, where a bad question can cost you the admission. Role-play with a colleague helps, but the colleague knows the answers and gets tired. I wanted a practice partner that stays in character, sticks to the facts of its case, and does not confess just because the examiner asks nicely.',
    approachHeading: 'How the agent loop works',
    approach: [
      'Each persona is a JSON scenario: backstory, the facts the suspect knows, what they will admit, what they deny, how they rationalize, and an opening line. The six cases are a bank teller, a senior accountant, a procurement manager, a clinical operations lead, a field service coordinator, and a department manager, plus a generic mastermind.',
      'On every turn the backend rebuilds the system prompt from that scenario, adds a few lines from the examiner’s last practice session, and sends it with the last 8 turns of the conversation.',
      'One LangChain call per turn. It uses Kimi K2 (Moonshot) when a Moonshot key is configured and Gemini 2.5 Flash otherwise, and retries rate-limit errors with exponential backoff.',
      'The model has no tools to call. The backend gathers everything the suspect needs before the call, so each turn is one predictable request.',
      'If the reply says something like “I want a lawyer,” the backend marks the interview as ended by the suspect and stops accepting messages.',
      'When the examiner ends the interview, a second LLM pass reads the trimmed transcript and returns JSON scores for rapport, question technique, deception detection, and topic coverage, plus tips. The backend clamps the scores and falls back to a safe default if the JSON does not parse.',
      'I also built a stress model (0–100, calm to breaking) that raises pressure when the examiner cites evidence or catches a contradiction. It is tested but not yet wired into live turns, so the diagram shows it dashed.',
    ],
    resultsHeading: 'Evals',
    results: [
      'A DSPy harness runs the same reply function the app uses against 36 hand-written conversation turns across all 7 personas.',
      'Rule checks fail a reply outright if it contains a confession phrase or misses the scripted opening line. An LLM judge then scores consistency with the case facts and with the persona’s tone.',
      'The first run scored 0.55; three turns came back with no reply at all. After a prompt fix, the same set scored 1.0.',
      'A perfect score on 36 turns mostly tells me the set is now too easy. Harder, adversarial turns are the next step.',
    ],
    sections: [
      {
        heading: 'Guardrails',
        items: [
          'Sign-in (JWT) is required to start an interview, so every transcript belongs to a user.',
          'Free-tier limits per user: 3 interviews and 2 feedback reports a day, 10 messages per 10 minutes, and a 50,000-token daily budget checked before each model call.',
          'Hard caps: 2,000 characters per message, 10 exchanges per interview, 400 output tokens per reply and 800 for feedback.',
          'Feedback input is bounded to the last 30 turns and 8,000 characters, with older turns summarized.',
          'The prompt keeps the suspect in character, tells it not to say it is an AI, and spells out what it may admit and what it must deny.',
          'A hardening change in review requires sign-in for voice transcription and refuses to start in production without a real JWT secret.',
        ],
      },
      {
        heading: 'What I’d do differently',
        items: [
          'Build the eval set before the first prompt. I wrote it afterwards, so the first baseline only told me what was already broken.',
          'Add tracing from day one. Without per-turn traces of prompt, model, latency, and tokens, debugging an odd reply meant reproducing it by hand.',
          'Finish one feature end to end before starting the next. The stress model and its UI both exist, but the live loop does not call it yet.',
          'Keep rate limits and token budgets in Postgres or Redis. They live in process memory today, so they reset on every deploy.',
        ],
      },
    ],
    stack: ['Python', 'FastAPI', 'LangChain', 'Kimi K2 (Moonshot)', 'Gemini 2.5 Flash', 'OpenAI Whisper', 'DSPy', 'PostgreSQL', 'Next.js', 'TypeScript', 'Vercel', 'Railway'],
    liveUrl: 'https://moriartyai.co/',
    liveLabel: 'Visit moriartyai.co',
    heroImage: {
      src: '/previews/moriarty-ai.webp',
      alt: 'Moriarty AI landing page: fraud interview training for teams, with a Start interview button',
      domain: 'moriartyai.co',
    },
    sideProject: true,
  },
]

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return CASE_STUDIES.find((c) => c.slug === slug)
}
