import React from 'react';
import { workflowEdges, workflowNodes } from '../workflowGraph';

type WorkflowNetworkProps = {
  activeIndex: number;
  playing: boolean;
};

const nodeX = [72, 268, 464, 660];

export const WorkflowNetwork: React.FC<WorkflowNetworkProps> = ({ activeIndex, playing }) => {
  const activeNode = workflowNodes[activeIndex] ?? workflowNodes[0];

  return (
    <div className="mt-8 rounded-xl border border-[#D8CEB8] bg-[#FFFDF8] p-4 sm:p-6">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#7A5B20]">
            Live project workflow
          </p>
          <p className="mt-1 text-xs text-[#5C564C]">
            Animated connections represent the project’s real processing path.
          </p>
        </div>
        <span className="shrink-0 rounded-full bg-[#E7F1E8] px-2.5 py-1 font-mono text-[10px] font-bold text-[#14532D]">
          {playing ? 'FLOW ACTIVE' : 'FLOW PAUSED'}
        </span>
      </div>

      <svg
        className="mt-5 h-auto w-full"
        viewBox="0 0 732 190"
        role="img"
        aria-label={`Workflow currently focused on ${activeNode.label}. Student records move from batch submission through validation and review before signed verification.`}
      >
        <defs>
          <marker id="workflow-arrow" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" fill="#B88938" />
          </marker>
        </defs>

        {workflowEdges.map((edge, index) => {
          const start = nodeX[index] + 58;
          const end = nodeX[index + 1] - 58;
          const path = `M ${start} 86 C ${start + 36} 86, ${end - 36} 86, ${end} 86`;
          return (
            <g key={`${edge.from}-${edge.to}`}>
              <path d={path} fill="none" stroke="#D8CEB8" strokeWidth="4" strokeLinecap="round" markerEnd="url(#workflow-arrow)" />
              {playing && (
                <circle r="6" fill="#B88938">
                  <animateMotion dur="2.4s" repeatCount="indefinite" begin={`${index * 0.6}s`} path={path} />
                </circle>
              )}
              <text x={(start + end) / 2} y="52" textAnchor="middle" fill="#7A5B20" fontSize="10" fontFamily="monospace">
                {edge.label}
              </text>
            </g>
          );
        })}

        {workflowNodes.map((node, index) => {
          const isActive = index === activeIndex;
          return (
            <g key={node.id} transform={`translate(${nodeX[index] - 58}, 62)`}>
              <rect
                width="116"
                height="50"
                rx="8"
                fill={isActive ? '#23201B' : '#F5F1E8'}
                stroke={isActive ? '#B88938' : '#D8CEB8'}
                strokeWidth="2"
              />
              <text x="58" y="23" textAnchor="middle" fill={isActive ? '#FFFDF8' : '#23201B'} fontSize="12" fontWeight="700">
                {node.label}
              </text>
              <text x="58" y="39" textAnchor="middle" fill={isActive ? '#E8C87A' : '#5C564C'} fontSize="8" fontFamily="monospace">
                {node.system}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
};
