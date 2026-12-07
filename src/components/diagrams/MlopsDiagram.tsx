import React from 'react';

export interface MlopsDiagramProps {
  className?: string;
}

export const MlopsDiagram: React.FC<MlopsDiagramProps> = ({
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
        aria-label="REALM MLOps Lifecycle: scalable training and evaluation from Distributed Compute through Checkpoints and Eval Benchmarks to Deployment"
      >
        <title>
          REALM MLOps — Scalable Training &amp; Evaluation Lifecycle
        </title>

        <defs>
          <style>{`
            @keyframes realm-mlops-dash {
              to {
                stroke-dashoffset: -24;
              }
            }
            @keyframes realm-mlops-pulse {
              0%, 100% {
                opacity: 1;
                transform: scale(1);
              }
              50% {
                opacity: 0.4;
                transform: scale(0.85);
              }
            }
            .realm-m-flow {
              stroke-dasharray: 6 6;
              animation: realm-mlops-dash 1.35s linear infinite;
            }
            .realm-m-flow-slow {
              stroke-dasharray: 5 5;
              animation: realm-mlops-dash 2s linear infinite;
            }
            .realm-m-pulse {
              transform-box: fill-box;
              transform-origin: center;
              animation: realm-mlops-pulse 2.2s ease-in-out infinite;
            }
          `}</style>

          {/* Subtle background grid */}
          <pattern
            id="realm-mlops-grid"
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

          <radialGradient id="realm-mlops-glow" cx="50%" cy="45%" r="55%">
            <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.08" />
            <stop offset="70%" stopColor="#0f172a" stopOpacity="0" />
          </radialGradient>

          <linearGradient
            id="realm-mlops-card"
            x1="0%"
            y1="0%"
            x2="0%"
            y2="100%"
          >
            <stop offset="0%" stopColor="#1e293b" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#0f172a" stopOpacity="0.96" />
          </linearGradient>

          <marker
            id="realm-mlops-arrow-cyan"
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
            id="realm-mlops-arrow-amber"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#f59e0b" />
          </marker>
        </defs>

        {/* Canvas background */}
        <rect width="600" height="320" fill="#0f172a" />
        <rect width="600" height="320" fill="url(#realm-mlops-grid)" />
        <rect width="600" height="320" fill="url(#realm-mlops-glow)" />

        {/* Header bar */}
        <g>
          <circle
            cx="26"
            cy="24"
            r="3.2"
            fill="#38bdf8"
            className="realm-m-pulse"
          />
          <text
            x="36"
            y="27"
            fill="#94a3b8"
            fontFamily="ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace"
            fontSize="9.5"
            letterSpacing="0.08em"
          >
            REALM // 03 · MLOPS LIFECYCLE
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
            TRAIN · EVALUATE · DEPLOY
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

        {/* Forward stage arrows */}
        <g fill="none">
          {/* Distributed Compute -> Checkpoints */}
          <line
            x1="148"
            y1="140"
            x2="174"
            y2="140"
            stroke="#38bdf8"
            strokeOpacity="0.28"
            strokeWidth="2.5"
          />
          <line
            x1="148"
            y1="140"
            x2="176"
            y2="140"
            stroke="#38bdf8"
            strokeWidth="1.6"
            className="realm-m-flow"
            markerEnd="url(#realm-mlops-arrow-cyan)"
          />
          <text
            x="163"
            y="129"
            textAnchor="middle"
            fill="#94a3b8"
            fontFamily="ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace"
            fontSize="7.5"
          >
            SAVE
          </text>

          {/* Checkpoints -> Eval Benchmarks */}
          <line
            x1="288"
            y1="140"
            x2="314"
            y2="140"
            stroke="#38bdf8"
            strokeOpacity="0.28"
            strokeWidth="2.5"
          />
          <line
            x1="288"
            y1="140"
            x2="316"
            y2="140"
            stroke="#38bdf8"
            strokeWidth="1.6"
            className="realm-m-flow"
            markerEnd="url(#realm-mlops-arrow-cyan)"
          />
          <text
            x="303"
            y="129"
            textAnchor="middle"
            fill="#94a3b8"
            fontFamily="ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace"
            fontSize="7.5"
          >
            TEST
          </text>

          {/* Eval Benchmarks -> Deployment */}
          <line
            x1="444"
            y1="140"
            x2="470"
            y2="140"
            stroke="#38bdf8"
            strokeOpacity="0.28"
            strokeWidth="2.5"
          />
          <line
            x1="444"
            y1="140"
            x2="472"
            y2="140"
            stroke="#38bdf8"
            strokeWidth="1.6"
            className="realm-m-flow"
            markerEnd="url(#realm-mlops-arrow-cyan)"
          />
          <text
            x="459"
            y="129"
            textAnchor="middle"
            fill="#38bdf8"
            fontFamily="ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace"
            fontSize="7.5"
          >
            SHIP
          </text>
        </g>

        {/* Continuous telemetry & retrain loop */}
        <g>
          <path
            d="M 526 184 L 526 234 Q 526 244 516 244 L 96 244 Q 86 244 86 234 L 86 197"
            fill="none"
            stroke="#f59e0b"
            strokeOpacity="0.2"
            strokeWidth="3"
          />
          <path
            d="M 526 184 L 526 234 Q 526 244 516 244 L 96 244 Q 86 244 86 234 L 86 197"
            fill="none"
            stroke="#f59e0b"
            strokeWidth="1.5"
            className="realm-m-flow-slow"
            markerEnd="url(#realm-mlops-arrow-amber)"
          />
          {/* Secondary tap from Eval Benchmarks into feedback bus */}
          <line
            x1="382"
            y1="192"
            x2="382"
            y2="244"
            stroke="#f59e0b"
            strokeOpacity="0.85"
            strokeWidth="1.3"
            className="realm-m-flow-slow"
          />
          <circle cx="382" cy="244" r="3" fill="#f59e0b" />

          {/* Feedback pill */}
          <rect
            x="170"
            y="232"
            width="174"
            height="24"
            rx="12"
            fill="#0f172a"
            stroke="#f59e0b"
            strokeOpacity="0.75"
            strokeWidth="1"
          />
          <text
            x="257"
            y="247"
            textAnchor="middle"
            fill="#f59e0b"
            fontFamily="ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace"
            fontSize="8.2"
            letterSpacing="0.04em"
          >
            ↺ TELEMETRY &amp; RETRAIN LOOP
          </text>
        </g>

        {/* Node 1: Distributed Compute */}
        <g>
          <rect
            x="24"
            y="88"
            width="124"
            height="104"
            rx="8"
            fill="url(#realm-mlops-card)"
            stroke="#38bdf8"
            strokeWidth="1.5"
          />
          <circle
            cx="38"
            cy="104"
            r="3"
            fill="#38bdf8"
            className="realm-m-pulse"
          />
          <text
            x="47"
            y="107"
            fill="#38bdf8"
            fontFamily="ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace"
            fontSize="8"
            letterSpacing="0.06em"
          >
            STAGE 01
          </text>
          <text
            x="36"
            y="125"
            fill="#f8fafc"
            fontFamily="ui-sans-serif, system-ui, -apple-system, sans-serif"
            fontSize="12.5"
            fontWeight="600"
          >
            Distributed
          </text>
          <text
            x="36"
            y="140"
            fill="#f8fafc"
            fontFamily="ui-sans-serif, system-ui, -apple-system, sans-serif"
            fontSize="12.5"
            fontWeight="600"
          >
            Compute
          </text>
          {/* 2x4 Accelerator cluster grid */}
          <g>
            {[0, 1, 2, 3].map((col) => (
              <React.Fragment key={col}>
                <rect
                  x={36 + col * 25}
                  y={152}
                  width="20"
                  height="11"
                  rx="2.5"
                  fill="#38bdf8"
                  fillOpacity={col === 3 ? '0.14' : '0.25'}
                  stroke="#38bdf8"
                  strokeOpacity="0.8"
                  strokeWidth="0.8"
                />
                <rect
                  x={36 + col * 25}
                  y={168}
                  width="20"
                  height="11"
                  rx="2.5"
                  fill={col === 0 ? '#f59e0b' : '#38bdf8'}
                  fillOpacity="0.22"
                  stroke={col === 0 ? '#f59e0b' : '#38bdf8'}
                  strokeOpacity="0.8"
                  strokeWidth="0.8"
                />
              </React.Fragment>
            ))}
          </g>
        </g>

        {/* Node 2: Checkpoints */}
        <g>
          <rect
            x="180"
            y="96"
            width="108"
            height="88"
            rx="8"
            fill="url(#realm-mlops-card)"
            stroke="#334155"
            strokeWidth="1.25"
          />
          <text
            x="192"
            y="113"
            fill="#94a3b8"
            fontFamily="ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace"
            fontSize="8"
            letterSpacing="0.06em"
          >
            STAGE 02
          </text>
          <text
            x="192"
            y="132"
            fill="#f8fafc"
            fontFamily="ui-sans-serif, system-ui, -apple-system, sans-serif"
            fontSize="12.5"
            fontWeight="600"
          >
            Checkpoints
          </text>
          {/* Versioned snapshot rows */}
          <rect
            x="192"
            y="142"
            width="84"
            height="10"
            rx="3"
            fill="#1e293b"
            stroke="#334155"
            strokeWidth="0.7"
          />
          <text
            x="197"
            y="149.5"
            fill="#94a3b8"
            fontFamily="ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace"
            fontSize="7"
          >
            ckpt-v1 · archive
          </text>
          <rect
            x="192"
            y="156"
            width="84"
            height="10"
            rx="3"
            fill="#1e293b"
            stroke="#334155"
            strokeWidth="0.7"
          />
          <text
            x="197"
            y="163.5"
            fill="#94a3b8"
            fontFamily="ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace"
            fontSize="7"
          >
            ckpt-v2 · staged
          </text>
          <rect
            x="192"
            y="170"
            width="84"
            height="10"
            rx="3"
            fill="#38bdf8"
            fillOpacity="0.16"
            stroke="#38bdf8"
            strokeOpacity="0.7"
            strokeWidth="0.75"
          />
          <text
            x="197"
            y="177.5"
            fill="#38bdf8"
            fontFamily="ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace"
            fontSize="7"
          >
            ckpt-v3 · latest
          </text>
        </g>

        {/* Node 3: Eval Benchmarks */}
        <g>
          <rect
            x="320"
            y="88"
            width="124"
            height="104"
            rx="8"
            fill="url(#realm-mlops-card)"
            stroke="#f59e0b"
            strokeWidth="1.5"
          />
          <circle
            cx="334"
            cy="104"
            r="3"
            fill="#f59e0b"
            className="realm-m-pulse"
          />
          <text
            x="343"
            y="107"
            fill="#f59e0b"
            fontFamily="ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace"
            fontSize="8"
            letterSpacing="0.06em"
          >
            STAGE 03
          </text>
          <text
            x="332"
            y="125"
            fill="#f8fafc"
            fontFamily="ui-sans-serif, system-ui, -apple-system, sans-serif"
            fontSize="12.5"
            fontWeight="600"
          >
            Eval
          </text>
          <text
            x="332"
            y="140"
            fill="#f8fafc"
            fontFamily="ui-sans-serif, system-ui, -apple-system, sans-serif"
            fontSize="12.5"
            fontWeight="600"
          >
            Benchmarks
          </text>
          {/* Mini benchmark bars + quality gate threshold */}
          <rect
            x="332"
            y="151"
            width="88"
            height="6"
            rx="3"
            fill="#38bdf8"
            fillOpacity="0.85"
          />
          <rect
            x="332"
            y="162"
            width="76"
            height="6"
            rx="3"
            fill="#38bdf8"
            fillOpacity="0.6"
          />
          <rect
            x="332"
            y="173"
            width="64"
            height="6"
            rx="3"
            fill="#f59e0b"
            fillOpacity="0.8"
          />
          <line
            x1="398"
            y1="148"
            x2="398"
            y2="183"
            stroke="#f8fafc"
            strokeOpacity="0.75"
            strokeWidth="1"
            strokeDasharray="2 2"
          />
        </g>

        {/* Node 4: Deployment */}
        <g>
          <rect
            x="476"
            y="96"
            width="100"
            height="88"
            rx="8"
            fill="url(#realm-mlops-card)"
            stroke="#38bdf8"
            strokeWidth="1.25"
          />
          <circle
            cx="489"
            cy="111"
            r="2.8"
            fill="#38bdf8"
            className="realm-m-pulse"
          />
          <text
            x="497"
            y="114"
            fill="#38bdf8"
            fontFamily="ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace"
            fontSize="8"
            letterSpacing="0.06em"
          >
            STAGE 04
          </text>
          <text
            x="488"
            y="134"
            fill="#f8fafc"
            fontFamily="ui-sans-serif, system-ui, -apple-system, sans-serif"
            fontSize="12.5"
            fontWeight="600"
          >
            Deployment
          </text>
          <text
            x="488"
            y="148"
            fill="#94a3b8"
            fontFamily="ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace"
            fontSize="7.8"
          >
            Inference Fleet
          </text>
          {/* Live serving pulse waveform */}
          <path
            d="M 488 168 L 502 168 L 508 159 L 515 174 L 522 163 L 529 168 L 564 168"
            fill="none"
            stroke="#38bdf8"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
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
            Training &amp; Promotion
          </text>
          <circle cx="182" cy="300" r="3" fill="#f59e0b" />
          <text
            x="191"
            y="303"
            fill="#94a3b8"
            fontFamily="ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace"
            fontSize="8.5"
          >
            Eval Gate &amp; Retraining Signal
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

export default MlopsDiagram;