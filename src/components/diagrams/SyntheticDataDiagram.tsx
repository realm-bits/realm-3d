import React from 'react';

export interface SyntheticDataDiagramProps {
  className?: string;
}

export const SyntheticDataDiagram: React.FC<SyntheticDataDiagramProps> = ({
  className = '',
}) => {
  return (
    <div
      className={`w-full overflow-hidden rounded-xl border border-[#334155] bg-[#0f172a] ${className}`.trim()}
    >
      <svg
        viewBox="0 0 600 320"
        className="w-full h-auto block select-none"
        role="img"
        aria-label="REALM Synthetic Data Pipeline: groundless-to-grounded generation from Seed Prompts through Generator Model and Quality Filter to Verified Corpus"
      >
        <title>
          REALM Synthetic Data — Groundless-to-Grounded Generation Pipeline
        </title>

        <defs>
          <style>{`
            @keyframes realm-synth-dash {
              to {
                stroke-dashoffset: -24;
              }
            }
            @keyframes realm-synth-pulse {
              0%, 100% {
                opacity: 1;
                transform: scale(1);
              }
              50% {
                opacity: 0.4;
                transform: scale(0.85);
              }
            }
            .realm-s-flow {
              stroke-dasharray: 6 6;
              animation: realm-synth-dash 1.35s linear infinite;
            }
            .realm-s-flow-slow {
              stroke-dasharray: 5 5;
              animation: realm-synth-dash 2s linear infinite;
            }
            .realm-s-pulse {
              transform-box: fill-box;
              transform-origin: center;
              animation: realm-synth-pulse 2.2s ease-in-out infinite;
            }
          `}</style>

          {/* Subtle background grid */}
          <pattern
            id="realm-synth-grid"
            width="20"
            height="20"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 20 0 L 0 0 0 20"
              fill="none"
              stroke="#334155"
              strokeWidth="0.6"
              strokeOpacity="0.32"
            />
          </pattern>

          <radialGradient id="realm-synth-glow" cx="55%" cy="45%" r="55%">
            <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.08" />
            <stop offset="70%" stopColor="#0f172a" stopOpacity="0" />
          </radialGradient>

          <linearGradient
            id="realm-synth-card"
            x1="0%"
            y1="0%"
            x2="0%"
            y2="100%"
          >
            <stop offset="0%" stopColor="#1e293b" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#0f172a" stopOpacity="0.96" />
          </linearGradient>

          <marker
            id="realm-synth-arrow-cyan"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#38bdf8" />
          </marker>

          <marker
            id="realm-synth-arrow-amber"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#f59e0b" />
          </marker>

          <marker
            id="realm-synth-arrow-slate"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="5.5"
            markerHeight="5.5"
            orient="auto-start-reverse"
          >
            <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#94a3b8" />
          </marker>
        </defs>

        {/* Canvas background */}
        <rect width="600" height="320" fill="#0f172a" />
        <rect width="600" height="320" fill="url(#realm-synth-grid)" />
        <rect width="600" height="320" fill="url(#realm-synth-glow)" />

        {/* Header bar */}
        <g>
          <circle
            cx="26"
            cy="24"
            r="3.2"
            fill="#38bdf8"
            className="realm-s-pulse"
          />
          <text
            x="36"
            y="27"
            fill="#94a3b8"
            fontFamily="ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace"
            fontSize="9.5"
            letterSpacing="0.08em"
          >
            REALM // 02 · SYNTHETIC DATA
          </text>
          <text
            x="576"
            y="27"
            textAnchor="end"
            fill="#38bdf8"
            fontFamily="ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace"
            fontSize="9"
            letterSpacing="0.08em"
          >
            GROUNDLESS → GROUNDED
          </text>
          <line
            x1="24"
            y1="40"
            x2="576"
            y2="40"
            stroke="#334155"
            strokeWidth="0.75"
            strokeOpacity="0.7"
          />
        </g>

        {/* Phase zone brackets */}
        <g>
          <path
            d="M 24 72 L 24 64 L 280 64 L 280 72"
            fill="none"
            stroke="#334155"
            strokeWidth="1"
            strokeDasharray="3 3"
          />
          <text
            x="152"
            y="58"
            textAnchor="middle"
            fill="#94a3b8"
            fontFamily="ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace"
            fontSize="8"
            letterSpacing="0.08em"
          >
            GROUNDLESS EXPLORATION
          </text>

          <path
            d="M 318 72 L 318 64 L 576 64 L 576 72"
            fill="none"
            stroke="#38bdf8"
            strokeOpacity="0.55"
            strokeWidth="1"
          />
          <text
            x="447"
            y="58"
            textAnchor="middle"
            fill="#38bdf8"
            fontFamily="ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace"
            fontSize="8"
            letterSpacing="0.08em"
          >
            GROUNDED VERIFICATION
          </text>
        </g>

        {/* Flow arrows */}
        <g fill="none">
          {/* Seed Prompts -> Generator Model */}
          <line
            x1="128"
            y1="140"
            x2="154"
            y2="140"
            stroke="#38bdf8"
            strokeOpacity="0.28"
            strokeWidth="2.5"
          />
          <line
            x1="128"
            y1="140"
            x2="155"
            y2="140"
            stroke="#38bdf8"
            strokeWidth="1.5"
            className="realm-s-flow"
            markerEnd="url(#realm-synth-arrow-cyan)"
          />

          {/* Generator Model -> Quality Filter (3 candidate streams converging) */}
          <path
            d="M 280 120 C 296 120, 298 134, 314 134"
            stroke="#38bdf8"
            strokeWidth="1.25"
            className="realm-s-flow"
          />
          <line
            x1="280"
            y1="140"
            x2="314"
            y2="140"
            stroke="#38bdf8"
            strokeWidth="1.6"
            className="realm-s-flow"
            markerEnd="url(#realm-synth-arrow-cyan)"
          />
          <path
            d="M 280 160 C 296 160, 298 146, 314 146"
            stroke="#f59e0b"
            strokeOpacity="0.85"
            strokeWidth="1.25"
            className="realm-s-flow-slow"
          />

          {/* Quality Filter -> Verified Corpus */}
          <line
            x1="440"
            y1="140"
            x2="470"
            y2="140"
            stroke="#38bdf8"
            strokeOpacity="0.28"
            strokeWidth="2.5"
          />
          <line
            x1="440"
            y1="140"
            x2="472"
            y2="140"
            stroke="#38bdf8"
            strokeWidth="1.6"
            className="realm-s-flow"
            markerEnd="url(#realm-synth-arrow-cyan)"
          />
          <text
            x="458"
            y="128"
            textAnchor="middle"
            fill="#38bdf8"
            fontFamily="ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace"
            fontSize="7.5"
          >
            KEEP
          </text>
        </g>

        {/* Pruned branch below Quality Filter */}
        <g>
          <line
            x1="410"
            y1="192"
            x2="410"
            y2="226"
            stroke="#94a3b8"
            strokeOpacity="0.7"
            strokeWidth="1.25"
            strokeDasharray="3 3"
            markerEnd="url(#realm-synth-arrow-slate)"
          />
          <rect
            x="358"
            y="230"
            width="104"
            height="26"
            rx="6"
            fill="#0f172a"
            stroke="#334155"
            strokeWidth="1"
            strokeDasharray="3 3"
          />
          <text
            x="410"
            y="246"
            textAnchor="middle"
            fill="#94a3b8"
            fontFamily="ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace"
            fontSize="8.5"
          >
            ✕ Pruned / Noisy
          </text>
        </g>

        {/* Hard-case seed evolution feedback loop */}
        <g>
          <path
            d="M 344 192 L 344 233 Q 344 243 334 243 L 86 243 Q 76 243 76 233 L 76 189"
            fill="none"
            stroke="#f59e0b"
            strokeOpacity="0.2"
            strokeWidth="2.8"
          />
          <path
            d="M 344 192 L 344 233 Q 344 243 334 243 L 86 243 Q 76 243 76 233 L 76 189"
            fill="none"
            stroke="#f59e0b"
            strokeWidth="1.4"
            className="realm-s-flow-slow"
            markerEnd="url(#realm-synth-arrow-amber)"
          />
          <rect
            x="148"
            y="231"
            width="124"
            height="24"
            rx="12"
            fill="#0f172a"
            stroke="#f59e0b"
            strokeOpacity="0.7"
            strokeWidth="1"
          />
          <text
            x="210"
            y="246"
            textAnchor="middle"
            fill="#f59e0b"
            fontFamily="ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace"
            fontSize="8.2"
            letterSpacing="0.03em"
          >
            ↺ SEED EVOLUTION
          </text>
        </g>

        {/* Node 1: Seed Prompts */}
        <g>
          <rect
            x="24"
            y="96"
            width="104"
            height="88"
            rx="8"
            fill="url(#realm-synth-card)"
            stroke="#334155"
            strokeWidth="1.25"
          />
          <text
            x="35"
            y="113"
            fill="#94a3b8"
            fontFamily="ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace"
            fontSize="8"
            letterSpacing="0.06em"
          >
            01 · SEEDS
          </text>
          <text
            x="35"
            y="133"
            fill="#f8fafc"
            fontFamily="ui-sans-serif, system-ui, -apple-system, sans-serif"
            fontSize="12"
            fontWeight="600"
          >
            Seed Prompts
          </text>
          {/* Seed prompt lines */}
          <circle cx="38" cy="148" r="2" fill="#38bdf8" />
          <rect
            x="45"
            y="146"
            width="64"
            height="4"
            rx="2"
            fill="#334155"
          />
          <circle cx="38" cy="159" r="2" fill="#38bdf8" fillOpacity="0.65" />
          <rect
            x="45"
            y="157"
            width="52"
            height="4"
            rx="2"
            fill="#334155"
          />
          <circle cx="38" cy="170" r="2" fill="#f59e0b" fillOpacity="0.75" />
          <rect
            x="45"
            y="168"
            width="58"
            height="4"
            rx="2"
            fill="#334155"
          />
        </g>

        {/* Node 2: Generator Model */}
        <g>
          <rect
            x="158"
            y="88"
            width="122"
            height="104"
            rx="8"
            fill="url(#realm-synth-card)"
            stroke="#38bdf8"
            strokeWidth="1.5"
          />
          <circle
            cx="172"
            cy="104"
            r="3"
            fill="#38bdf8"
            className="realm-s-pulse"
          />
          <text
            x="181"
            y="107"
            fill="#38bdf8"
            fontFamily="ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace"
            fontSize="8"
            letterSpacing="0.06em"
          >
            02 · SYNTHESIS
          </text>
          <text
            x="170"
            y="126"
            fill="#f8fafc"
            fontFamily="ui-sans-serif, system-ui, -apple-system, sans-serif"
            fontSize="12.5"
            fontWeight="600"
          >
            Generator
          </text>
          <text
            x="170"
            y="141"
            fill="#f8fafc"
            fontFamily="ui-sans-serif, system-ui, -apple-system, sans-serif"
            fontSize="12.5"
            fontWeight="600"
          >
            Model
          </text>
          <text
            x="170"
            y="156"
            fill="#94a3b8"
            fontFamily="ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace"
            fontSize="8"
          >
            Diverse Rollouts
          </text>
          {/* Mini fan-out visual */}
          <g strokeWidth="1" fill="none">
            <line x1="176" y1="173" x2="210" y2="165" stroke="#38bdf8" />
            <line x1="176" y1="173" x2="210" y2="173" stroke="#38bdf8" />
            <line x1="176" y1="173" x2="210" y2="181" stroke="#f59e0b" />
            <circle cx="175" cy="173" r="2.5" fill="#f8fafc" />
            <circle cx="212" cy="165" r="2.2" fill="#38bdf8" />
            <circle cx="212" cy="173" r="2.2" fill="#38bdf8" />
            <circle cx="212" cy="181" r="2.2" fill="#f59e0b" />
          </g>
          <text
            x="222"
            y="176"
            fill="#94a3b8"
            fontFamily="ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace"
            fontSize="7.5"
          >
            N samples
          </text>
        </g>

        {/* Node 3: Quality Filter */}
        <g>
          <rect
            x="318"
            y="88"
            width="122"
            height="104"
            rx="8"
            fill="url(#realm-synth-card)"
            stroke="#f59e0b"
            strokeWidth="1.5"
          />
          <circle
            cx="332"
            cy="104"
            r="3"
            fill="#f59e0b"
            className="realm-s-pulse"
          />
          <text
            x="341"
            y="107"
            fill="#f59e0b"
            fontFamily="ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace"
            fontSize="8"
            letterSpacing="0.06em"
          >
            03 · FILTER
          </text>
          <text
            x="330"
            y="128"
            fill="#f8fafc"
            fontFamily="ui-sans-serif, system-ui, -apple-system, sans-serif"
            fontSize="12.5"
            fontWeight="600"
          >
            Quality Filter
          </text>
          <text
            x="330"
            y="143"
            fill="#94a3b8"
            fontFamily="ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace"
            fontSize="8"
          >
            Dedup · Grounding
          </text>
          {/* Sieve threshold bars */}
          <rect
            x="330"
            y="154"
            width="78"
            height="5"
            rx="2.5"
            fill="#38bdf8"
            fillOpacity="0.85"
          />
          <rect
            x="330"
            y="164"
            width="64"
            height="5"
            rx="2.5"
            fill="#38bdf8"
            fillOpacity="0.55"
          />
          <rect
            x="330"
            y="174"
            width="32"
            height="5"
            rx="2.5"
            fill="#f59e0b"
            fillOpacity="0.6"
          />
          <line
            x1="382"
            y1="151"
            x2="382"
            y2="182"
            stroke="#f8fafc"
            strokeOpacity="0.7"
            strokeWidth="1"
            strokeDasharray="2 2"
          />
        </g>

        {/* Node 4: Verified Corpus */}
        <g>
          <rect
            x="476"
            y="96"
            width="100"
            height="88"
            rx="8"
            fill="url(#realm-synth-card)"
            stroke="#38bdf8"
            strokeWidth="1.25"
          />
          <text
            x="488"
            y="113"
            fill="#38bdf8"
            fontFamily="ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace"
            fontSize="8"
            letterSpacing="0.06em"
          >
            04 · CORPUS
          </text>
          <text
            x="488"
            y="132"
            fill="#f8fafc"
            fontFamily="ui-sans-serif, system-ui, -apple-system, sans-serif"
            fontSize="12.5"
            fontWeight="600"
          >
            Verified
          </text>
          <text
            x="488"
            y="147"
            fill="#f8fafc"
            fontFamily="ui-sans-serif, system-ui, -apple-system, sans-serif"
            fontSize="12.5"
            fontWeight="600"
          >
            Corpus
          </text>
          {/* Dataset shard stack */}
          <rect
            x="488"
            y="156"
            width="74"
            height="6"
            rx="2"
            fill="#38bdf8"
            fillOpacity="0.22"
            stroke="#38bdf8"
            strokeOpacity="0.7"
            strokeWidth="0.75"
          />
          <rect
            x="488"
            y="166"
            width="74"
            height="6"
            rx="2"
            fill="#38bdf8"
            fillOpacity="0.14"
            stroke="#38bdf8"
            strokeOpacity="0.45"
            strokeWidth="0.75"
          />
        </g>

        {/* Footer legend */}
        <g>
          <line
            x1="24"
            y1="284"
            x2="576"
            y2="284"
            stroke="#334155"
            strokeWidth="0.75"
            strokeOpacity="0.6"
          />
          <circle cx="30" cy="300" r="3" fill="#38bdf8" />
          <text
            x="39"
            y="303"
            fill="#94a3b8"
            fontFamily="ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace"
            fontSize="8.5"
          >
            Grounded Samples
          </text>
          <circle cx="164" cy="300" r="3" fill="#f59e0b" />
          <text
            x="173"
            y="303"
            fill="#94a3b8"
            fontFamily="ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace"
            fontSize="8.5"
          >
            Filter &amp; Seed Evolution
          </text>
          <text
            x="576"
            y="303"
            textAnchor="end"
            fill="#94a3b8"
            fontFamily="ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace"
            fontSize="8.5"
            opacity="0.75"
          >
            REALM LABS
          </text>
        </g>
      </svg>
    </div>
  );
};

export default SyntheticDataDiagram;