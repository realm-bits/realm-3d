import React from 'react';

export interface MultimodalDiagramProps {
  className?: string;
}

export const MultimodalDiagram: React.FC<MultimodalDiagramProps> = ({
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
        aria-label="REALM Multimodal Architecture: Vision Encoder and Text/Reasoning Backbone aligned into a Shared Latent Space feeding downstream Task Heads"
      >
        <title>
          REALM Multimodal — Cross-Modal Alignment Architecture
        </title>

        <defs>
          <style>{`
            @keyframes realm-mm-dash {
              to {
                stroke-dashoffset: -24;
              }
            }
            @keyframes realm-mm-pulse {
              0%, 100% {
                opacity: 1;
                transform: scale(1);
              }
              50% {
                opacity: 0.42;
                transform: scale(0.86);
              }
            }
            .realm-mm-flow {
              stroke-dasharray: 6 6;
              animation: realm-mm-dash 1.4s linear infinite;
            }
            .realm-mm-flow-amber {
              stroke-dasharray: 5 5;
              animation: realm-mm-dash 1.65s linear infinite;
            }
            .realm-mm-pulse {
              transform-box: fill-box;
              transform-origin: center;
              animation: realm-mm-pulse 2.2s ease-in-out infinite;
            }
          `}</style>

          {/* Subtle background grid */}
          <pattern
            id="realm-mm-grid"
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

          <radialGradient id="realm-mm-glow" cx="51%" cy="50%" r="48%">
            <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.11" />
            <stop offset="55%" stopColor="#f59e0b" stopOpacity="0.04" />
            <stop offset="100%" stopColor="#0f172a" stopOpacity="0" />
          </radialGradient>

          <linearGradient
            id="realm-mm-card"
            x1="0%"
            y1="0%"
            x2="0%"
            y2="100%"
          >
            <stop offset="0%" stopColor="#1e293b" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#0f172a" stopOpacity="0.96" />
          </linearGradient>

          {/* Cross-modal cyan-to-amber border gradient */}
          <linearGradient
            id="realm-mm-hub-stroke"
            x1="0%"
            y1="0%"
            x2="0%"
            y2="100%"
          >
            <stop offset="0%" stopColor="#38bdf8" />
            <stop offset="100%" stopColor="#f59e0b" />
          </linearGradient>

          <marker
            id="realm-mm-arrow-cyan"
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
            id="realm-mm-arrow-amber"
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
        <rect width="600" height="320" fill="url(#realm-mm-grid)" />
        <rect width="600" height="320" fill="url(#realm-mm-glow)" />

        {/* Header bar */}
        <g>
          <circle
            cx="26"
            cy="24"
            r="3.2"
            fill="#38bdf8"
            className="realm-mm-pulse"
          />
          <text
            x="36"
            y="27"
            fill="#94a3b8"
            fontFamily="ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace"
            fontSize="9.5"
            letterSpacing="0.08em"
          >
            REALM // 04 · MULTIMODAL ALIGNMENT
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
            SHARED LATENT SPACE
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

        {/* Converging paths: Encoders -> Shared Latent Space */}
        <g fill="none">
          {/* Vision -> Shared Latent Space */}
          <path
            d="M 176 105 C 204 105, 206 142, 230 142"
            stroke="#38bdf8"
            strokeOpacity="0.25"
            strokeWidth="2.8"
          />
          <path
            d="M 176 105 C 204 105, 206 142, 230 142"
            stroke="#38bdf8"
            strokeWidth="1.6"
            className="realm-mm-flow"
            markerEnd="url(#realm-mm-arrow-cyan)"
          />
          <text
            x="202"
            y="108"
            textAnchor="middle"
            fill="#38bdf8"
            fontFamily="ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace"
            fontSize="7.5"
          >
            z_v
          </text>

          {/* Text/Reasoning -> Shared Latent Space */}
          <path
            d="M 176 215 C 204 215, 206 178, 230 178"
            stroke="#f59e0b"
            strokeOpacity="0.25"
            strokeWidth="2.8"
          />
          <path
            d="M 176 215 C 204 215, 206 178, 230 178"
            stroke="#f59e0b"
            strokeWidth="1.6"
            className="realm-mm-flow-amber"
            markerEnd="url(#realm-mm-arrow-amber)"
          />
          <text
            x="202"
            y="220"
            textAnchor="middle"
            fill="#f59e0b"
            fontFamily="ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace"
            fontSize="7.5"
          >
            z_t
          </text>
        </g>

        {/* Diverging paths: Shared Latent Space -> Task Heads */}
        <g fill="none">
          {/* Top task head */}
          <path
            d="M 380 134 C 408 134, 410 92, 434 92"
            stroke="#38bdf8"
            strokeOpacity="0.24"
            strokeWidth="2.4"
          />
          <path
            d="M 380 134 C 408 134, 410 92, 434 92"
            stroke="#38bdf8"
            strokeWidth="1.5"
            className="realm-mm-flow"
            markerEnd="url(#realm-mm-arrow-cyan)"
          />

          {/* Middle task head */}
          <line
            x1="380"
            y1="160"
            x2="434"
            y2="160"
            stroke="#38bdf8"
            strokeOpacity="0.24"
            strokeWidth="2.4"
          />
          <line
            x1="380"
            y1="160"
            x2="434"
            y2="160"
            stroke="#38bdf8"
            strokeWidth="1.5"
            className="realm-mm-flow"
            markerEnd="url(#realm-mm-arrow-cyan)"
          />

          {/* Bottom task head */}
          <path
            d="M 380 186 C 408 186, 410 228, 434 228"
            stroke="#f59e0b"
            strokeOpacity="0.24"
            strokeWidth="2.4"
          />
          <path
            d="M 380 186 C 408 186, 410 228, 434 228"
            stroke="#f59e0b"
            strokeWidth="1.5"
            className="realm-mm-flow-amber"
            markerEnd="url(#realm-mm-arrow-amber)"
          />
        </g>

        {/* Left Top Node: Vision Encoder */}
        <g>
          <rect
            x="24"
            y="64"
            width="152"
            height="82"
            rx="8"
            fill="url(#realm-mm-card)"
            stroke="#38bdf8"
            strokeWidth="1.4"
          />
          <circle
            cx="37"
            cy="80"
            r="2.8"
            fill="#38bdf8"
            className="realm-mm-pulse"
          />
          <text
            x="46"
            y="83"
            fill="#38bdf8"
            fontFamily="ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace"
            fontSize="7.8"
            letterSpacing="0.06em"
          >
            MODALITY A
          </text>
          <text
            x="35"
            y="105"
            fill="#f8fafc"
            fontFamily="ui-sans-serif, system-ui, -apple-system, sans-serif"
            fontSize="12.5"
            fontWeight="600"
          >
            Vision Encoder
          </text>
          <text
            x="35"
            y="122"
            fill="#94a3b8"
            fontFamily="ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace"
            fontSize="8"
          >
            Patch Tokens · ViT
          </text>
          {/* 3x3 Visual patch grid */}
          <g transform="translate(139, 96)">
            {[0, 1, 2].map((r) =>
              [0, 1, 2].map((c) => (
                <rect
                  key={`${r}-${c}`}
                  x={c * 9}
                  y={r * 9}
                  width="7"
                  height="7"
                  rx="1.2"
                  fill="#38bdf8"
                  fillOpacity={(r + c) % 2 === 0 ? '0.45' : '0.18'}
                  stroke="#38bdf8"
                  strokeOpacity="0.65"
                  strokeWidth="0.6"
                />
              ))
            )}
          </g>
        </g>

        {/* Left Bottom Node: Text / Reasoning Backbone */}
        <g>
          <rect
            x="24"
            y="174"
            width="152"
            height="82"
            rx="8"
            fill="url(#realm-mm-card)"
            stroke="#f59e0b"
            strokeWidth="1.4"
          />
          <circle
            cx="37"
            cy="190"
            r="2.8"
            fill="#f59e0b"
            className="realm-mm-pulse"
          />
          <text
            x="46"
            y="193"
            fill="#f59e0b"
            fontFamily="ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace"
            fontSize="7.8"
            letterSpacing="0.06em"
          >
            MODALITY B
          </text>
          <text
            x="35"
            y="212"
            fill="#f8fafc"
            fontFamily="ui-sans-serif, system-ui, -apple-system, sans-serif"
            fontSize="12"
            fontWeight="600"
          >
            Text / Reasoning
          </text>
          <text
            x="35"
            y="227"
            fill="#f8fafc"
            fontFamily="ui-sans-serif, system-ui, -apple-system, sans-serif"
            fontSize="12"
            fontWeight="600"
          >
            Backbone
          </text>
          <text
            x="35"
            y="243"
            fill="#94a3b8"
            fontFamily="ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace"
            fontSize="8"
          >
            Token Stream · LLM
          </text>
          {/* Mini token sequence bars */}
          <g transform="translate(139, 206)">
            <rect
              x="0"
              y="0"
              width="25"
              height="4.5"
              rx="2"
              fill="#f59e0b"
              fillOpacity="0.7"
            />
            <rect
              x="0"
              y="8"
              width="19"
              height="4.5"
              rx="2"
              fill="#f59e0b"
              fillOpacity="0.45"
            />
            <rect
              x="0"
              y="16"
              width="25"
              height="4.5"
              rx="2"
              fill="#f59e0b"
              fillOpacity="0.28"
            />
          </g>
        </g>

        {/* Center Hub: Shared Latent Space */}
        <g>
          <rect
            x="234"
            y="68"
            width="146"
            height="184"
            rx="12"
            fill="url(#realm-mm-card)"
            stroke="url(#realm-mm-hub-stroke)"
            strokeWidth="1.6"
          />
          <text
            x="307"
            y="87"
            textAnchor="middle"
            fill="#94a3b8"
            fontFamily="ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace"
            fontSize="7.5"
            letterSpacing="0.08em"
          >
            ALIGNMENT MANIFOLD
          </text>
          <text
            x="307"
            y="105"
            textAnchor="middle"
            fill="#f8fafc"
            fontFamily="ui-sans-serif, system-ui, -apple-system, sans-serif"
            fontSize="12.5"
            fontWeight="600"
          >
            Shared Latent Space
          </text>

          {/* Latent manifold rings & aligned embedding pairs */}
          <g>
            <circle
              cx="307"
              cy="164"
              r="42"
              fill="none"
              stroke="#334155"
              strokeWidth="1"
              strokeDasharray="3 3"
            />
            <circle
              cx="307"
              cy="164"
              r="24"
              fill="#38bdf8"
              fillOpacity="0.05"
              stroke="#334155"
              strokeWidth="0.9"
            />
            <line
              x1="262"
              y1="164"
              x2="352"
              y2="164"
              stroke="#334155"
              strokeOpacity="0.55"
              strokeWidth="0.7"
            />
            <line
              x1="307"
              y1="119"
              x2="307"
              y2="209"
              stroke="#334155"
              strokeOpacity="0.55"
              strokeWidth="0.7"
            />

            {/* Cross-modal alignment edges */}
            <line
              x1="286"
              y1="145"
              x2="294"
              y2="152"
              stroke="#f8fafc"
              strokeOpacity="0.65"
              strokeWidth="1"
            />
            <line
              x1="327"
              y1="147"
              x2="319"
              y2="155"
              stroke="#f8fafc"
              strokeOpacity="0.65"
              strokeWidth="1"
            />
            <line
              x1="291"
              y1="184"
              x2="300"
              y2="176"
              stroke="#f8fafc"
              strokeOpacity="0.65"
              strokeWidth="1"
            />
            <line
              x1="326"
              y1="182"
              x2="318"
              y2="174"
              stroke="#f8fafc"
              strokeOpacity="0.65"
              strokeWidth="1"
            />

            {/* Vision embeddings (cyan) */}
            <circle cx="286" cy="145" r="3.4" fill="#38bdf8" />
            <circle cx="327" cy="147" r="3.4" fill="#38bdf8" />
            <circle cx="291" cy="184" r="3.4" fill="#38bdf8" />
            <circle cx="326" cy="182" r="3.4" fill="#38bdf8" />

            {/* Text/Reasoning embeddings (amber) */}
            <circle cx="295" cy="153" r="3.2" fill="#f59e0b" />
            <circle cx="319" cy="155" r="3.2" fill="#f59e0b" />
            <circle cx="300" cy="176" r="3.2" fill="#f59e0b" />
            <circle cx="318" cy="174" r="3.2" fill="#f59e0b" />

            {/* Pulsing shared core */}
            <circle
              cx="307"
              cy="164"
              r="5"
              fill="#38bdf8"
              fillOpacity="0.28"
              className="realm-mm-pulse"
            />
            <circle cx="307" cy="164" r="2.4" fill="#f8fafc" />
          </g>

          <text
            x="307"
            y="236"
            textAnchor="middle"
            fill="#38bdf8"
            fontFamily="ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace"
            fontSize="8.2"
          >
            z_v ↔ z_t · ALIGN
          </text>
        </g>

        {/* Right Column: Task Heads */}
        <g>
          <text
            x="507"
            y="58"
            textAnchor="middle"
            fill="#94a3b8"
            fontFamily="ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace"
            fontSize="8"
            letterSpacing="0.08em"
          >
            TASK HEADS
          </text>

          {/* Task Head 1 */}
          <rect
            x="438"
            y="68"
            width="138"
            height="48"
            rx="8"
            fill="url(#realm-mm-card)"
            stroke="#38bdf8"
            strokeOpacity="0.85"
            strokeWidth="1.25"
          />
          <text
            x="450"
            y="89"
            fill="#f8fafc"
            fontFamily="ui-sans-serif, system-ui, -apple-system, sans-serif"
            fontSize="11.5"
            fontWeight="600"
          >
            Visual QA
          </text>
          <text
            x="450"
            y="104"
            fill="#94a3b8"
            fontFamily="ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace"
            fontSize="7.8"
          >
            Grounded Reasoning
          </text>

          {/* Task Head 2 */}
          <rect
            x="438"
            y="136"
            width="138"
            height="48"
            rx="8"
            fill="url(#realm-mm-card)"
            stroke="#334155"
            strokeWidth="1.25"
          />
          <text
            x="450"
            y="157"
            fill="#f8fafc"
            fontFamily="ui-sans-serif, system-ui, -apple-system, sans-serif"
            fontSize="11.5"
            fontWeight="600"
          >
            Spatial Grounding
          </text>
          <text
            x="450"
            y="172"
            fill="#94a3b8"
            fontFamily="ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace"
            fontSize="7.8"
          >
            Region Alignment
          </text>

          {/* Task Head 3 */}
          <rect
            x="438"
            y="204"
            width="138"
            height="48"
            rx="8"
            fill="url(#realm-mm-card)"
            stroke="#f59e0b"
            strokeOpacity="0.85"
            strokeWidth="1.25"
          />
          <text
            x="450"
            y="225"
            fill="#f8fafc"
            fontFamily="ui-sans-serif, system-ui, -apple-system, sans-serif"
            fontSize="11.5"
            fontWeight="600"
          >
            Action &amp; Planning
          </text>
          <text
            x="450"
            y="240"
            fill="#94a3b8"
            fontFamily="ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace"
            fontSize="7.8"
          >
            Embodied Control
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
            Visual Representation
          </text>
          <circle cx="182" cy="300" r="3" fill="#f59e0b" />
          <text
            x="191"
            y="303"
            fill="#94a3b8"
            fontFamily="ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace"
            fontSize="8.5"
          >
            Text / Reasoning Stream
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

export default MultimodalDiagram;