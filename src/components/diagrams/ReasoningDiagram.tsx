import React from 'react';

export interface ReasoningDiagramProps {
  className?: string;
}

export const ReasoningDiagram: React.FC<ReasoningDiagramProps> = ({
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
        aria-label="REALM Reasoning Engine: multi-step chain-of-thought verification loop from Query through Planner and Verifier to Grounded Output"
      >
        <title>
          REALM Reasoning Engine — Multi-Step Chain-of-Thought Verification Loop
        </title>

        <defs>
          <style>{`
            @keyframes realm-reasoning-dash {
              to {
                stroke-dashoffset: -24;
              }
            }
            @keyframes realm-reasoning-pulse {
              0%, 100% {
                opacity: 1;
                transform: scale(1);
              }
              50% {
                opacity: 0.4;
                transform: scale(0.85);
              }
            }
            .realm-r-flow {
              stroke-dasharray: 6 6;
              animation: realm-reasoning-dash 1.4s linear infinite;
            }
            .realm-r-flow-slow {
              stroke-dasharray: 5 5;
              animation: realm-reasoning-dash 1.9s linear infinite;
            }
            .realm-r-pulse {
              transform-box: fill-box;
              transform-origin: center;
              animation: realm-reasoning-pulse 2.2s ease-in-out infinite;
            }
          `}</style>

          {/* Subtle background grid */}
          <pattern
            id="realm-reasoning-grid"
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

          {/* Subtle ambient radial glow */}
          <radialGradient id="realm-reasoning-glow" cx="50%" cy="45%" r="55%">
            <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.09" />
            <stop offset="65%" stopColor="#0f172a" stopOpacity="0" />
          </radialGradient>

          {/* Cyan arrowhead */}
          <marker
            id="realm-reasoning-arrow-cyan"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#38bdf8" />
          </marker>

          {/* Amber arrowhead */}
          <marker
            id="realm-reasoning-arrow-amber"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#f59e0b" />
          </marker>

          {/* Node surface gradient */}
          <linearGradient
            id="realm-reasoning-card"
            x1="0%"
            y1="0%"
            x2="0%"
            y2="100%"
          >
            <stop offset="0%" stopColor="#1e293b" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#0f172a" stopOpacity="0.96" />
          </linearGradient>
        </defs>

        {/* Canvas background */}
        <rect width="600" height="320" fill="#0f172a" />
        <rect width="600" height="320" fill="url(#realm-reasoning-grid)" />
        <rect width="600" height="320" fill="url(#realm-reasoning-glow)" />

        {/* Header bar */}
        <g>
          <circle
            cx="26"
            cy="24"
            r="3.2"
            fill="#38bdf8"
            className="realm-r-pulse"
          />
          <text
            x="36"
            y="27"
            fill="#94a3b8"
            fontFamily="ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace"
            fontSize="9.5"
            letterSpacing="0.08em"
          >
            REALM // 01 · REASONING ENGINE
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
            CoT VERIFICATION LOOP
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

        {/* Forward data paths */}
        <g fill="none">
          {/* Query -> Planner */}
          <line
            x1="120"
            y1="140"
            x2="152"
            y2="140"
            stroke="#38bdf8"
            strokeOpacity="0.28"
            strokeWidth="2.5"
          />
          <line
            x1="120"
            y1="140"
            x2="154"
            y2="140"
            stroke="#38bdf8"
            strokeWidth="1.6"
            className="realm-r-flow"
            markerEnd="url(#realm-reasoning-arrow-cyan)"
          />

          {/* Planner -> Verifier */}
          <line
            x1="280"
            y1="140"
            x2="312"
            y2="140"
            stroke="#38bdf8"
            strokeOpacity="0.28"
            strokeWidth="2.5"
          />
          <line
            x1="280"
            y1="140"
            x2="314"
            y2="140"
            stroke="#38bdf8"
            strokeWidth="1.6"
            className="realm-r-flow"
            markerEnd="url(#realm-reasoning-arrow-cyan)"
          />
          <text
            x="299"
            y="128"
            textAnchor="middle"
            fill="#94a3b8"
            fontFamily="ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace"
            fontSize="8"
          >
            TRACE
          </text>

          {/* Verifier -> Grounded Output */}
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
            className="realm-r-flow"
            markerEnd="url(#realm-reasoning-arrow-cyan)"
          />
          <text
            x="458"
            y="128"
            textAnchor="middle"
            fill="#38bdf8"
            fontFamily="ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace"
            fontSize="8"
          >
            PASS
          </text>
        </g>

        {/* Verification feedback loop: Verifier -> Planner */}
        <g>
          <path
            d="M 379 188 L 379 234 Q 379 244 369 244 L 229 244 Q 219 244 219 234 L 219 193"
            fill="none"
            stroke="#f59e0b"
            strokeOpacity="0.22"
            strokeWidth="3"
          />
          <path
            d="M 379 188 L 379 234 Q 379 244 369 244 L 229 244 Q 219 244 219 234 L 219 193"
            fill="none"
            stroke="#f59e0b"
            strokeWidth="1.5"
            className="realm-r-flow-slow"
            markerEnd="url(#realm-reasoning-arrow-amber)"
          />
          {/* Loop label pill */}
          <rect
            x="234"
            y="232"
            width="130"
            height="24"
            rx="12"
            fill="#0f172a"
            stroke="#f59e0b"
            strokeOpacity="0.75"
            strokeWidth="1"
          />
          <text
            x="299"
            y="247"
            textAnchor="middle"
            fill="#f59e0b"
            fontFamily="ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace"
            fontSize="8.5"
            letterSpacing="0.04em"
          >
            ↺ REFINE / RE-PLAN
          </text>
        </g>

        {/* Node 1: Query */}
        <g>
          <rect
            x="24"
            y="102"
            width="96"
            height="76"
            rx="8"
            fill="url(#realm-reasoning-card)"
            stroke="#334155"
            strokeWidth="1.25"
          />
          <text
            x="36"
            y="120"
            fill="#94a3b8"
            fontFamily="ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace"
            fontSize="8"
            letterSpacing="0.06em"
          >
            INPUT
          </text>
          <text
            x="36"
            y="144"
            fill="#f8fafc"
            fontFamily="ui-sans-serif, system-ui, -apple-system, sans-serif"
            fontSize="13"
            fontWeight="600"
          >
            Query
          </text>
          <text
            x="36"
            y="162"
            fill="#94a3b8"
            fontFamily="ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace"
            fontSize="8"
          >
            Task &amp; Context
          </text>
          {/* Minimal prompt glyph */}
          <path
            d="M 101 114 L 106 118 L 101 122"
            fill="none"
            stroke="#94a3b8"
            strokeWidth="1.3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>

        {/* Node 2: Planner (Active Cyan) */}
        <g>
          <rect
            x="158"
            y="92"
            width="122"
            height="96"
            rx="8"
            fill="url(#realm-reasoning-card)"
            stroke="#38bdf8"
            strokeWidth="1.5"
          />
          <circle
            cx="172"
            cy="108"
            r="3"
            fill="#38bdf8"
            className="realm-r-pulse"
          />
          <text
            x="181"
            y="111"
            fill="#38bdf8"
            fontFamily="ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace"
            fontSize="8"
            letterSpacing="0.06em"
          >
            STEP 01
          </text>
          <text
            x="170"
            y="131"
            fill="#f8fafc"
            fontFamily="ui-sans-serif, system-ui, -apple-system, sans-serif"
            fontSize="13"
            fontWeight="600"
          >
            Planner
          </text>
          <text
            x="170"
            y="145"
            fill="#94a3b8"
            fontFamily="ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace"
            fontSize="8"
          >
            Decompose CoT
          </text>
          {/* Multi-step reasoning sub-bars */}
          <rect
            x="170"
            y="156"
            width="28"
            height="5"
            rx="2.5"
            fill="#38bdf8"
            fillOpacity="0.85"
          />
          <rect
            x="203"
            y="156"
            width="28"
            height="5"
            rx="2.5"
            fill="#38bdf8"
            fillOpacity="0.55"
          />
          <rect
            x="236"
            y="156"
            width="28"
            height="5"
            rx="2.5"
            fill="#38bdf8"
            fillOpacity="0.3"
          />
          <text
            x="170"
            y="174"
            fill="#94a3b8"
            fontFamily="ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace"
            fontSize="7.5"
          >
            s₁ → s₂ → s₃
          </text>
        </g>

        {/* Node 3: Verifier (Active Amber) */}
        <g>
          <rect
            x="318"
            y="92"
            width="122"
            height="96"
            rx="8"
            fill="url(#realm-reasoning-card)"
            stroke="#f59e0b"
            strokeWidth="1.5"
          />
          <circle
            cx="332"
            cy="108"
            r="3"
            fill="#f59e0b"
            className="realm-r-pulse"
          />
          <text
            x="341"
            y="111"
            fill="#f59e0b"
            fontFamily="ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace"
            fontSize="8"
            letterSpacing="0.06em"
          >
            STEP 02
          </text>
          <text
            x="330"
            y="131"
            fill="#f8fafc"
            fontFamily="ui-sans-serif, system-ui, -apple-system, sans-serif"
            fontSize="13"
            fontWeight="600"
          >
            Verifier
          </text>
          <text
            x="330"
            y="145"
            fill="#94a3b8"
            fontFamily="ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace"
            fontSize="8"
          >
            Claim &amp; Logic Audit
          </text>
          {/* Verification gate indicators */}
          <rect
            x="330"
            y="156"
            width="46"
            height="18"
            rx="4"
            fill="#38bdf8"
            fillOpacity="0.14"
            stroke="#38bdf8"
            strokeOpacity="0.55"
            strokeWidth="0.8"
          />
          <text
            x="353"
            y="168"
            textAnchor="middle"
            fill="#38bdf8"
            fontFamily="ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace"
            fontSize="7.5"
          >
            ✓ VALID
          </text>
          <rect
            x="382"
            y="156"
            width="46"
            height="18"
            rx="4"
            fill="#f59e0b"
            fillOpacity="0.14"
            stroke="#f59e0b"
            strokeOpacity="0.55"
            strokeWidth="0.8"
          />
          <text
            x="405"
            y="168"
            textAnchor="middle"
            fill="#f59e0b"
            fontFamily="ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace"
            fontSize="7.5"
          >
            ↺ RETRY
          </text>
        </g>

        {/* Node 4: Grounded Output */}
        <g>
          <rect
            x="476"
            y="102"
            width="100"
            height="76"
            rx="8"
            fill="url(#realm-reasoning-card)"
            stroke="#38bdf8"
            strokeWidth="1.25"
          />
          <text
            x="488"
            y="120"
            fill="#38bdf8"
            fontFamily="ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace"
            fontSize="8"
            letterSpacing="0.06em"
          >
            OUTPUT
          </text>
          <text
            x="488"
            y="140"
            fill="#f8fafc"
            fontFamily="ui-sans-serif, system-ui, -apple-system, sans-serif"
            fontSize="12.5"
            fontWeight="600"
          >
            Grounded
          </text>
          <text
            x="488"
            y="155"
            fill="#f8fafc"
            fontFamily="ui-sans-serif, system-ui, -apple-system, sans-serif"
            fontSize="12.5"
            fontWeight="600"
          >
            Output
          </text>
          <text
            x="488"
            y="169"
            fill="#94a3b8"
            fontFamily="ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace"
            fontSize="7.5"
          >
            Verified Trace
          </text>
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
            Forward Reasoning Path
          </text>
          <circle cx="192" cy="300" r="3" fill="#f59e0b" />
          <text
            x="201"
            y="303"
            fill="#94a3b8"
            fontFamily="ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace"
            fontSize="8.5"
          >
            Verification Feedback Loop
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

export default ReasoningDiagram;