// Architecture diagram for the Moriarty AI case study.
// Every box and number here is checked against the Moriarty source
// (backend/main.py, services/agent.py, services/stress.py, evaluation/).
// If the code changes, update this file to match it.

const C = {
  cobalt: '#0048AC',
  rust: '#AB4200',
  navy: '#020E1C',
  panel: '#F5F4F0',
  line: '#E4E2DC',
  muted: '#5B6B80',
}

const FONT = 'var(--font-source-sans), ui-sans-serif, system-ui, sans-serif'

type RegionProps = { x: number; y: number; w: number; h: number; label: string; fill: string; dot: string; labelX?: number }

function Region({ x, y, w, h, label, fill, dot, labelX }: RegionProps) {
  const lx = labelX ?? x + 16
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={22} fill={fill} stroke={C.line} strokeWidth={1} />
      <circle cx={lx + 4} cy={y + 20} r={3.5} fill={dot} />
      <text x={lx + 14} y={y + 24} fontSize={11} fontWeight={700} letterSpacing="0.14em" fill={C.navy} opacity={0.62}>
        {label}
      </text>
    </g>
  )
}

type CardProps = {
  x: number
  y: number
  w: number
  h: number
  title: string
  lines?: string[]
  dashed?: boolean
  muted?: boolean
  titleSize?: number
  accent?: string
}

function Card({ x, y, w, h, title, lines = [], dashed, muted, titleSize = 14, accent = C.cobalt }: CardProps) {
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx={14}
        fill={muted ? C.panel : '#FFFFFF'}
        stroke={dashed ? C.muted : C.line}
        strokeWidth={dashed ? 1.3 : 1}
        strokeDasharray={dashed ? '5 4' : undefined}
        filter={dashed || muted ? undefined : 'url(#mor-shadow)'}
      />
      <rect x={x + 14} y={y + 15} width={3} height={13} rx={1.5} fill={accent} opacity={dashed ? 0.5 : 1} />
      <text x={x + 24} y={y + 26} fontSize={titleSize} fontWeight={700} fill={C.navy}>
        {title}
      </text>
      {lines.map((l, i) => (
        <text key={l} x={x + 14} y={y + 46 + i * 15} fontSize={11.5} fill={C.muted}>
          {l}
        </text>
      ))}
    </g>
  )
}

function Chip({ x, y, w, text }: { x: number; y: number; w: number; text: string }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={28} rx={8} fill={C.panel} stroke={C.line} />
      <path
        d={`M${x + 12} ${y + 8} l5 -2 l5 2 v4 c0 3 -2.2 5.2 -5 6 c-2.8 -0.8 -5 -3 -5 -6 z`}
        fill="none"
        stroke={C.rust}
        strokeWidth={1.2}
      />
      <text x={x + 28} y={y + 18.5} fontSize={11.5} fill={C.navy}>
        {text}
      </text>
    </g>
  )
}

function Badge({ x, y, label, color }: { x: number; y: number; label: string; color: string }) {
  return (
    <g>
      <circle cx={x} cy={y} r={10} fill={color} stroke="#FFFFFF" strokeWidth={2} />
      <text x={x} y={y + 3.8} fontSize={11} fontWeight={700} fill="#FFFFFF" textAnchor="middle">
        {label}
      </text>
    </g>
  )
}

function Label({ x, y, text, color = C.muted, anchor = 'middle' }: { x: number; y: number; text: string; color?: string; anchor?: 'start' | 'middle' | 'end' }) {
  return (
    <text x={x} y={y} fontSize={10.5} fontWeight={600} fill={color} textAnchor={anchor}>
      {text}
    </text>
  )
}

const TURN_STEPS = [
  'The examiner types a question in the web app (or speaks it; Whisper turns the audio into text first).',
  'FastAPI checks the guardrails: signed-in user, message and exchange caps, rate limit, daily token budget.',
  'The backend loads the session and a few lines from the examiner’s last practice session from Postgres.',
  'The prompt builder rebuilds the system prompt from the persona’s scenario file and adds the last 8 turns.',
  'One LangChain call to Kimi K2 (or Gemini 2.5 Flash when no Moonshot key is set), retried with backoff on rate limits.',
  'The suspect’s reply comes back as plain text.',
  'The end detector checks whether the suspect walked out (“I want a lawyer”), and the backend saves the turn.',
  'The reply, plus an “interview ended” flag, goes back to the examiner.',
]

const FEEDBACK_STEPS = [
  'The examiner ends the interview.',
  'The transcript is trimmed to the last 30 turns and 8,000 characters.',
  'A second LLM pass scores rapport, question technique, deception detection, and topic coverage.',
  'The backend parses the JSON, clamps scores to 1–5, and saves the report.',
  'The examiner sees scores, strengths, and tips with example questions.',
]

export default function MoriartyArchitecture({ variant = 'full' }: { variant?: 'full' | 'preview' }) {
  const svg = (
    <svg
      viewBox="0 0 1200 860"
      xmlns="http://www.w3.org/2000/svg"
      role={variant === 'full' ? 'img' : undefined}
      aria-labelledby={variant === 'full' ? 'mor-arch-title mor-arch-desc' : undefined}
      aria-hidden={variant === 'preview' ? true : undefined}
      className="block w-full h-auto"
      style={{ fontFamily: FONT }}
    >
      {variant === 'full' && (
        <>
          <title id="mor-arch-title">Moriarty AI architecture</title>
          <desc id="mor-arch-desc">
            One interview turn in eight steps: the web app sends the examiner’s message to a FastAPI backend, which
            checks guardrails, loads the session from Postgres, rebuilds the persona prompt, calls Kimi K2 or Gemini
            2.5 Flash through LangChain with retries, checks whether the suspect ended the interview, saves the turn,
            and returns the reply. A separate end-of-interview path trims the transcript, has an LLM judge score it,
            normalizes the JSON, saves it, and shows the report. An offline DSPy eval scores the same reply function
            on 36 test turns.
          </desc>
        </>
      )}
      <defs>
        <filter id="mor-shadow" x="-10%" y="-10%" width="120%" height="140%">
          <feDropShadow dx="0" dy="2" stdDeviation="3" floodColor={C.navy} floodOpacity="0.07" />
        </filter>
        <marker id="mor-arrow-cobalt" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0 0 L10 5 L0 10 z" fill={C.cobalt} />
        </marker>
        <marker id="mor-arrow-rust" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0 0 L10 5 L0 10 z" fill={C.rust} />
        </marker>
        <marker id="mor-arrow-muted" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0 0 L10 5 L0 10 z" fill={C.muted} />
        </marker>
      </defs>

      <rect x={0} y={0} width={1200} height={860} rx={28} fill="#FCFBF9" />

      {/* Regions */}
      <Region x={20} y={56} w={200} h={724} label="CLIENT" fill="rgba(0,72,172,0.035)" dot={C.cobalt} />
      <Region x={250} y={56} w={250} h={424} label="API & GUARDRAILS" fill="rgba(171,66,0,0.045)" dot={C.rust} />
      <Region x={530} y={56} w={310} h={424} label="AGENT CORE" fill="rgba(0,72,172,0.06)" dot={C.cobalt} />
      <Region x={870} y={56} w={310} h={424} label="MODEL LAYER" fill="rgba(2,14,28,0.04)" dot={C.navy} />
      <Region x={250} y={520} w={590} h={260} label="EVALUATION & FEEDBACK" fill="rgba(171,66,0,0.055)" dot={C.rust} labelX={306} />
      <Region x={870} y={520} w={310} h={260} label="DATA & INFRA" fill="rgba(233,230,223,0.55)" dot={C.muted} />

      <text x={20} y={34} fontSize={13} fontWeight={700} fill={C.navy}>
        Moriarty AI · one interview turn
      </text>
      <text x={1180} y={34} fontSize={11} fill={C.muted} textAnchor="end">
        Next.js on Vercel · FastAPI + Postgres on Railway
      </text>

      {/* Client */}
      <Card x={36} y={96} w={168} h={140} title="Web app" lines={['Next.js on Vercel', 'Examiner picks a', 'persona and asks', 'questions']} />
      <Card x={36} y={392} w={168} h={72} title="Voice input" lines={['Mic audio, sent for', 'transcription']} />
      <Card x={36} y={628} w={168} h={96} title="Feedback report" accent={C.rust} lines={['Scores 1–5, strengths,', 'and tips with example', 'questions']} />

      {/* API & guardrails */}
      <Card x={266} y={96} w={218} h={368} title="FastAPI · Railway" lines={['/session · /message · /end']} accent={C.rust} />
      <text x={280} y={168} fontSize={10} fontWeight={700} letterSpacing="0.12em" fill={C.rust}>
        GUARDRAILS
      </text>
      <Chip x={280} y={176} w={190} text="JWT sign-in to start" />
      <Chip x={280} y={210} w={190} text="10 messages / 10 min" />
      <Chip x={280} y={244} w={190} text="3 interviews, 2 reports / day" />
      <Chip x={280} y={278} w={190} text="50k-token daily budget" />
      <Chip x={280} y={312} w={190} text="2,000 chars · 10 exchanges" />
      <text x={280} y={400} fontSize={10} fontWeight={700} letterSpacing="0.12em" fill={C.muted}>
        VOICE ROUTE
      </text>
      <rect x={280} y={410} width={190} height={34} rx={8} fill="#FFFFFF" stroke={C.line} />
      <text x={292} y={431} fontSize={11.5} fill={C.navy}>
        OpenAI Whisper speech-to-text
      </text>
      <Badge x={470} y={164} label="2" color={C.cobalt} />

      {/* Agent core */}
      <Card x={546} y={96} w={278} h={74} title="Scenario loader" lines={['Persona JSON: backstory, facts,', 'what to admit, what to deny']} />
      <Card
        x={546}
        y={196}
        w={278}
        h={96}
        title="Prompt builder"
        lines={['Rebuilt every turn: persona +', 'ground truth + last practice', 'session + last 8 turns']}
      />
      <Card x={546} y={318} w={278} h={62} title="End detector" lines={['Phrase match, e.g. “I want a lawyer”']} />
      <Card
        x={546}
        y={396}
        w={278}
        h={68}
        title="Stress model 0–100"
        dashed
        lines={['calm → guarded → nervous → defensive', '→ breaking · built, not yet wired in']}
      />

      {/* Model layer */}
      <Card x={886} y={96} w={278} h={196} title="LLM client · LangChain" lines={['One call per turn · temp 0.7', '400-token reply cap']} />
      <rect x={902} y={166} width={116} height={110} rx={10} fill={C.panel} stroke={C.line} />
      <text x={914} y={188} fontSize={13} fontWeight={700} fill={C.navy}>
        Kimi K2
      </text>
      <text x={914} y={206} fontSize={11} fill={C.muted}>Moonshot API</text>
      <text x={914} y={221} fontSize={11} fill={C.muted}>Used when a</text>
      <text x={914} y={236} fontSize={11} fill={C.muted}>Moonshot key</text>
      <text x={914} y={251} fontSize={11} fill={C.muted}>is set</text>
      <text x={1025} y={225} fontSize={10.5} fontWeight={700} fill={C.muted} textAnchor="middle">
        or
      </text>
      <rect x={1032} y={166} width={116} height={110} rx={10} fill={C.panel} stroke={C.line} />
      <text x={1044} y={188} fontSize={13} fontWeight={700} fill={C.navy}>
        Gemini 2.5
      </text>
      <text x={1044} y={206} fontSize={11} fill={C.muted}>Flash (Google)</text>
      <text x={1044} y={221} fontSize={11} fill={C.muted}>Used when no</text>
      <text x={1044} y={236} fontSize={11} fill={C.muted}>Moonshot key</text>
      <text x={1044} y={251} fontSize={11} fill={C.muted}>is set</text>
      <Card x={886} y={318} w={278} h={62} title="Retry with backoff" lines={['HTTP 429 → up to 5 tries, 1s to 16s']} />
      <Card
        x={886}
        y={396}
        w={278}
        h={68}
        title="No tool calling"
        muted
        accent={C.muted}
        lines={['The backend gathers context first;', 'each turn is one predictable request']}
      />

      {/* Evaluation & feedback */}
      <Card x={266} y={560} w={160} h={96} title="Transcript trimmer" titleSize={13} accent={C.rust} lines={['Last 30 turns,', '≤ 8,000 chars; older', 'turns summarized']} />
      <Card x={456} y={560} w={170} h={96} title="Feedback judge" titleSize={13} accent={C.rust} lines={['Same LLM, temp 0.3;', 'scores rapport, questions,', 'deception, coverage']} />
      <Card x={656} y={560} w={168} h={96} title="JSON normalizer" titleSize={13} accent={C.rust} lines={['Clamps scores to 1–5;', 'safe default if the', 'JSON doesn’t parse']} />
      <Card
        x={266}
        y={684}
        w={558}
        h={82}
        title="Offline eval · DSPy"
        titleSize={13}
        accent={C.rust}
        lines={['36 hand-written turns, 7 personas, same reply function as the app', 'Rules: no confession, right opening · LLM judge: facts + tone']}
      />
      <text x={808} y={720} fontSize={20} fontWeight={700} fill={C.rust} textAnchor="end">
        0.55 → 1.0
      </text>
      <text x={808} y={738} fontSize={10.5} fill={C.muted} textAnchor="end">
        after one prompt fix
      </text>

      {/* Data & infra */}
      <Card x={886} y={560} w={278} h={96} title="PostgreSQL · Railway" accent={C.muted} lines={['Users, sessions, transcripts,', 'feedback; last session feeds the', 'next prompt']} />
      <Card x={886} y={684} w={278} h={82} title="In-process memory" accent={C.muted} lines={['Rate-limit windows and token budgets;', 'sessions too when no DB is set']} />

      {/* ---------- Per-turn loop (cobalt) ---------- */}
      {/* 1 web -> api */}
      <path d="M204 150 L264 150" stroke={C.cobalt} strokeWidth={1.8} fill="none" markerEnd="url(#mor-arrow-cobalt)" />
      <Badge x={234} y={150} label="1" color={C.cobalt} />
      <Label x={234} y={132} text="message" color={C.cobalt} />
      {/* 8 api -> web */}
      <path d="M266 206 L206 206" stroke={C.cobalt} strokeWidth={1.8} fill="none" markerEnd="url(#mor-arrow-cobalt)" />
      <Badge x={234} y={206} label="8" color={C.cobalt} />
      <Label x={234} y={230} text="reply" color={C.cobalt} />
      {/* voice -> whisper */}
      <path d="M204 427 L278 427" stroke={C.muted} strokeWidth={1.4} strokeDasharray="2 4" fill="none" markerEnd="url(#mor-arrow-muted)" />
      <Label x={240} y={418} text="audio" />
      {/* 4 api -> prompt builder */}
      <path d="M484 244 L544 244" stroke={C.cobalt} strokeWidth={1.8} fill="none" markerEnd="url(#mor-arrow-cobalt)" />
      <Badge x={514} y={244} label="4" color={C.cobalt} />
      <Label x={514} y={226} text="context" color={C.cobalt} />
      {/* loader -> prompt builder */}
      <path d="M685 170 L685 194" stroke={C.cobalt} strokeWidth={1.4} fill="none" markerEnd="url(#mor-arrow-cobalt)" />
      {/* 5 prompt builder -> llm */}
      <path d="M824 244 L884 244" stroke={C.cobalt} strokeWidth={1.8} fill="none" markerEnd="url(#mor-arrow-cobalt)" />
      <Badge x={854} y={244} label="5" color={C.cobalt} />
      <Label x={854} y={226} text="prompt" color={C.cobalt} />
      {/* llm -> retry (internal) */}
      <path d="M1025 292 L1025 316" stroke={C.cobalt} strokeWidth={1.4} fill="none" markerEnd="url(#mor-arrow-cobalt)" />
      {/* 6 retry -> end detector */}
      <path d="M886 349 L826 349" stroke={C.cobalt} strokeWidth={1.8} fill="none" markerEnd="url(#mor-arrow-cobalt)" />
      <Badge x={854} y={349} label="6" color={C.cobalt} />
      <Label x={854} y={331} text="reply" color={C.cobalt} />
      {/* 7 end detector -> api */}
      <path d="M546 349 L486 349" stroke={C.cobalt} strokeWidth={1.8} fill="none" markerEnd="url(#mor-arrow-cobalt)" />
      <Badge x={514} y={349} label="7" color={C.cobalt} />
      <Label x={514} y={372} text="ended?" color={C.cobalt} />

      {/* 3 / 7 api <-> postgres (storage, dotted) */}
      <path
        d="M420 466 L420 500 L1025 500 L1025 558"
        stroke={C.muted}
        strokeWidth={1.5}
        strokeDasharray="2 4"
        fill="none"
        markerStart="url(#mor-arrow-muted)"
        markerEnd="url(#mor-arrow-muted)"
      />
      <rect x={598} y={489} width={222} height={22} rx={11} fill="#FFFFFF" stroke={C.line} />
      <Badge x={612} y={500} label="3" color={C.cobalt} />
      <text x={628} y={504} fontSize={10.5} fontWeight={600} fill={C.navy}>
        load session
      </text>
      <Badge x={706} y={500} label="7" color={C.cobalt} />
      <text x={722} y={504} fontSize={10.5} fontWeight={600} fill={C.navy}>
        save turn
      </text>

      {/* ---------- End-of-interview feedback path (rust, dashed) ---------- */}
      {/* A api -> trimmer */}
      <path d="M290 466 L290 558" stroke={C.rust} strokeWidth={1.8} strokeDasharray="6 4" fill="none" markerEnd="url(#mor-arrow-rust)" />
      <Badge x={290} y={500} label="A" color={C.rust} />
      <Label x={306} y={504} text="end interview" color={C.rust} anchor="start" />
      {/* B trimmer -> judge */}
      <path d="M426 608 L454 608" stroke={C.rust} strokeWidth={1.8} strokeDasharray="6 4" fill="none" markerEnd="url(#mor-arrow-rust)" />
      <Badge x={440} y={590} label="B" color={C.rust} />
      {/* C judge -> normalizer */}
      <path d="M626 608 L654 608" stroke={C.rust} strokeWidth={1.8} strokeDasharray="6 4" fill="none" markerEnd="url(#mor-arrow-rust)" />
      <Badge x={640} y={590} label="C" color={C.rust} />
      {/* D normalizer -> postgres */}
      <path d="M824 608 L884 608" stroke={C.rust} strokeWidth={1.8} strokeDasharray="6 4" fill="none" markerEnd="url(#mor-arrow-rust)" />
      <Badge x={854} y={608} label="D" color={C.rust} />
      <Label x={854} y={630} text="save" color={C.rust} />
      {/* E normalizer -> feedback report */}
      <path d="M740 656 L740 670 L206 670" stroke={C.rust} strokeWidth={1.8} strokeDasharray="6 4" fill="none" markerEnd="url(#mor-arrow-rust)" />
      <Badge x={234} y={670} label="E" color={C.rust} />

      {/* Legend */}
      <g transform="translate(20 804)">
        <rect x={0} y={0} width={1160} height={40} rx={12} fill="#FFFFFF" stroke={C.line} />
        <path d="M18 20 L58 20" stroke={C.cobalt} strokeWidth={1.8} markerEnd="url(#mor-arrow-cobalt)" />
        <text x={68} y={24} fontSize={11.5} fill={C.navy}>Per-turn loop (steps 1–8)</text>
        <path d="M262 20 L302 20" stroke={C.rust} strokeWidth={1.8} strokeDasharray="6 4" markerEnd="url(#mor-arrow-rust)" />
        <text x={312} y={24} fontSize={11.5} fill={C.navy}>End-of-interview feedback (A–E)</text>
        <path d="M546 20 L586 20" stroke={C.muted} strokeWidth={1.5} strokeDasharray="2 4" markerEnd="url(#mor-arrow-muted)" />
        <text x={596} y={24} fontSize={11.5} fill={C.navy}>Storage or side input</text>
        <path d={`M ${760} 13 l5 -2 l5 2 v4 c0 3 -2.2 5.2 -5 6 c-2.8 -0.8 -5 -3 -5 -6 z`} fill="none" stroke={C.rust} strokeWidth={1.2} />
        <text x={778} y={24} fontSize={11.5} fill={C.navy}>Guardrail</text>
        <rect x={866} y={11} width={30} height={18} rx={5} fill="none" stroke={C.muted} strokeDasharray="4 3" />
        <text x={906} y={24} fontSize={11.5} fill={C.navy}>Built and tested, not yet in the live loop</text>
      </g>
    </svg>
  )

  if (variant === 'preview') {
    return <div className="rounded-2xl overflow-hidden border border-line/60 bg-[#FCFBF9]">{svg}</div>
  }

  return (
    <figure className="space-y-6">
      <div className="rounded-3xl border border-line/60 bg-white shadow-botanical p-3 sm:p-4">
        <p className="md:hidden text-xs text-cobalt/60 px-1 pb-2">Scroll sideways to see the whole diagram.</p>
        {/* w-0 + min-w-full: keep the 920px diagram from widening the page's shrink-to-fit container on mobile */}
        <div className="overflow-x-auto w-0 min-w-full" tabIndex={0} aria-label="Architecture diagram, scrollable">
          <div className="min-w-[920px]">{svg}</div>
        </div>
      </div>
      <figcaption className="grid md:grid-cols-2 gap-6">
        <div className="card-muted">
          <p className="eyebrow mb-3">One interview turn</p>
          <ol className="space-y-2 text-cobalt/80 leading-relaxed list-decimal pl-5 marker:text-cobalt marker:font-semibold">
            {TURN_STEPS.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ol>
        </div>
        <div className="card-muted">
          <p className="eyebrow mb-3">When the interview ends</p>
          <ol className="space-y-2 text-cobalt/80 leading-relaxed list-[upper-alpha] pl-5 marker:text-rust marker:font-semibold">
            {FEEDBACK_STEPS.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ol>
        </div>
      </figcaption>
    </figure>
  )
}
