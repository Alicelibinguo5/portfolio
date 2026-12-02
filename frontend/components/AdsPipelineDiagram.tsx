// Small diagram of the ads-campaign-metric repo, based on
// ~/src/whoami/learning/ads-campaign-metric-architecture.md (main @ 0dac109).
// Only the Kafka part runs today; Flink and Iceberg are designed but not running,
// and Superset reads sample data in Postgres, not the pipeline.

const C = { cobalt: '#0048AC', rust: '#AB4200', navy: '#020E1C', muted: '#5B6B80', line: '#E4E2DC', panel: '#F5F4F0' }

function Node({ x, y, w, title, sub, planned }: { x: number; y: number; w: number; title: string; sub: string; planned?: boolean }) {
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={w}
        height={58}
        rx={10}
        fill={planned ? C.panel : '#FFFFFF'}
        stroke={planned ? C.muted : C.line}
        strokeDasharray={planned ? '5 4' : undefined}
      />
      <text x={x + 12} y={y + 24} fontSize={13} fontWeight={700} fill={C.navy}>
        {title}
      </text>
      <text x={x + 12} y={y + 42} fontSize={11} fill={C.muted}>
        {sub}
      </text>
    </g>
  )
}

export default function AdsPipelineDiagram() {
  return (
    <svg
      viewBox="0 0 640 400"
      role="img"
      aria-label="Ads campaign metrics pipeline. Runs today: a Python producer sends JSON ad events to the Kafka topic campaign_events. Designed but not running: a PyFlink job computing 5-minute CTR, CVR and CPM per campaign and writing to Iceberg on S3. Superset reads sample data from Postgres, not yet connected to Iceberg."
      className="absolute inset-0 w-full h-full"
      style={{ fontFamily: 'var(--font-source-sans), ui-sans-serif, system-ui, sans-serif' }}
    >
      <defs>
        <marker id="ads-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
          <path d="M0 0 L10 5 L0 10 z" fill={C.cobalt} />
        </marker>
        <marker id="ads-arrow-muted" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
          <path d="M0 0 L10 5 L0 10 z" fill={C.muted} />
        </marker>
      </defs>
      <rect width={640} height={400} fill="#FCFBF9" />

      <text x={24} y={36} fontSize={11} fontWeight={700} letterSpacing="0.14em" fill={C.rust}>
        RUNS TODAY
      </text>
      <text x={616} y={36} fontSize={11} fontWeight={700} letterSpacing="0.14em" fill={C.muted} textAnchor="end">
        DESIGNED, NOT RUNNING
      </text>

      <Node x={24} y={56} w={150} title="Event producer" sub="Python, JSON ad events" />
      <Node x={214} y={56} w={160} title="Kafka" sub="campaign_events, 3 partitions" />
      <Node x={414} y={56} w={202} title="Flink job (PyFlink)" sub="5-min windows: CTR, CVR, CPM" planned />
      <Node x={414} y={186} w={202} title="Iceberg on S3" sub="raw events + window metrics" planned />
      <Node x={24} y={286} w={150} title="PostgreSQL" sub="sample data (SQL script)" />
      <Node x={214} y={286} w={160} title="Superset" sub="campaign dashboard" />

      <path d="M174 85 L212 85" stroke={C.cobalt} strokeWidth={2} markerEnd="url(#ads-arrow)" />
      <path d="M374 85 L412 85" stroke={C.muted} strokeWidth={2} strokeDasharray="5 4" markerEnd="url(#ads-arrow-muted)" />
      <path d="M515 114 L515 184" stroke={C.muted} strokeWidth={2} strokeDasharray="5 4" markerEnd="url(#ads-arrow-muted)" />
      <path d="M174 315 L212 315" stroke={C.cobalt} strokeWidth={2} markerEnd="url(#ads-arrow)" />
      <path d="M515 244 L515 315 L376 315" stroke={C.muted} strokeWidth={1.5} strokeDasharray="2 4" fill="none" />
      <text x={446} y={308} fontSize={11} fill={C.muted} textAnchor="middle">
        not connected
      </text>

      <g transform="translate(24 368)">
        <path d="M0 0 L28 0" stroke={C.cobalt} strokeWidth={2} markerEnd="url(#ads-arrow)" />
        <text x={36} y={4} fontSize={11} fill={C.navy}>Works</text>
        <path d="M100 0 L128 0" stroke={C.muted} strokeWidth={2} strokeDasharray="5 4" markerEnd="url(#ads-arrow-muted)" />
        <text x={136} y={4} fontSize={11} fill={C.navy}>Designed in code, not running yet</text>
      </g>
    </svg>
  )
}
