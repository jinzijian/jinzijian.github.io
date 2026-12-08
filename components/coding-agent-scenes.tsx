import { useId } from 'react';
import './coding-agent-scenes.css';

type CodingAgentSceneProps = {
  kind: 'chainswe' | 'swe-edit';
  variant?: 'publication' | 'project';
};

const baseline = [
  { x: 103, rate: 57.1, bug: 'First bug' },
  { x: 283, rate: 39.3, bug: 'Second bug' },
  { x: 463, rate: 27.7, bug: 'Third bug' },
];

const chartY = (rate: number) => 200 - 2.1 * rate;
const trace = baseline.map(({ x, rate }) => `${x},${chartY(rate)}`).join(' ');

function BugChain() {
  const windowId = useId();
  return <>
    <defs>
      <clipPath id={windowId}>
        <rect className="cas-chart-window" x="103" y="60" width="362" height="142" />
      </clipPath>
    </defs>
    <text className="cas-label" x="24" y="34">Bugs resolved (%)</text>
    <text className="cas-muted" x="301" y="34">Baseline · agent patches</text>
    {[0, 20, 40, 60].map(tick => (
      <g key={tick}>
        <path className="cas-grid" d={`M57 ${chartY(tick)} H521`} />
        <text className="cas-axis" x="43" y={chartY(tick) + 6} textAnchor="end">{tick}</text>
      </g>
    ))}
    <g clipPath={`url(#${windowId})`} className="cas-drawn-curve">
      <polygon points={`103,200 ${trace} 463,200`} fill="#dfebe6" opacity=".8" />
      <polyline points={trace} className="cas-rate-trace" />
    </g>
    <circle className="cas-rate-cursor" r="12" />
    {baseline.map(({ x, rate, bug }, index) => (
      <g key={bug}>
        <g className={`cas-datum-${index}`}>
          <circle cx={x} cy={chartY(rate)} r="5.5" fill="#fffdf8" stroke="#235953" strokeWidth="2.6" />
          <text className="cas-value" x={x} y={chartY(rate) - 14} textAnchor="middle">{rate.toFixed(1)}%</text>
        </g>
        <text className="cas-label" x={x} y="236" textAnchor="middle">{bug}</text>
      </g>
    ))}
  </>;
}

function EditingArchitecture() {
  return <>
    <path className="cas-route" d="M126 155 V113 H220 V77 M340 77 V113 H434 V155" />
    <path className="cas-arrow" d="m215 86 5-9 5 9 M429 146l5 9 5-9" />
    <g className="cas-packet cas-packet-read"><circle r="5" /></g>
    <g className="cas-packet cas-packet-write"><circle r="5" /></g>
    <text className="cas-muted" x="113" y="100" textAnchor="middle">Code excerpt</text>
    <text className="cas-muted" x="440" y="100" textAnchor="middle">Edit plan</text>

    <rect className="cas-node" x="188" y="23" width="184" height="54" rx="7" />
    <path className="cas-glyph" d="M207 39h19v19h-19z M211 45h11m-11 6h7" />
    <text className="cas-head" x="239" y="58">Main agent</text>

    <rect className="cas-node" x="27" y="156" width="198" height="82" rx="7" />
    <rect x="28" y="157" width="5" height="80" rx="2" fill="#648d82" />
    <path className="cas-glyph" d="M48 180q12-15 24 0-12 15-24 0z" />
    <circle className="cas-glyph" cx="60" cy="180" r="3" />
    <text className="cas-head" x="82" y="188">Viewer</text>
    <text className="cas-muted" x="48" y="219">Find relevant code</text>

    <rect className="cas-node" x="335" y="156" width="198" height="82" rx="7" />
    <rect x="336" y="157" width="5" height="80" rx="2" fill="#cf712d" />
    <path className="cas-glyph" d="m356 188 2-8 13-13 6 6-13 13z M367 172l6 6" />
    <text className="cas-head" x="389" y="188">Editor</text>
    <text className="cas-muted" x="356" y="219">Apply the change</text>
  </>;
}

function FunctionState({ applied }: { applied: boolean }) {
  return <g className={applied ? 'cas-updated-file' : 'cas-original-file'}>
    <rect x="189" y="105" width="43" height="30" rx="3" fill={applied ? '#d7ebe1' : '#f3dcc7'} />
    <text className="cas-code" x="102" y="128">return {applied ? 'max' : 'min'}(n, 0)</text>
    <path className="cas-grid" d="M38 145H520" />
    <text className="cas-mono" x="54" y="176">nonnegative(-3)</text>
    <path className="cas-glyph" d="M253 169h26m-6-5 6 5-6 5" />
    <text className="cas-value" x="296" y="176">{applied ? '0' : '−3'}</text>
  </g>;
}

function ExamplePatch() {
  return <>
    <rect x="22" y="20" width="516" height="179" rx="7" className="cas-node" />
    <path d="M23 63H537" className="cas-grid" />
    <path className="cas-glyph" d="M42 31h12l7 7v14H42z M54 31v8h7" />
    <text className="cas-mono" x="75" y="48">bounds.py</text>
    <text className="cas-muted" x="331" y="47">Illustrative patch</text>
    <text className="cas-code" x="55" y="92">def nonnegative(n):</text>
    <FunctionState applied={false} />
    <g className="cas-proposed-diff">
      <rect x="36" y="104" width="486" height="35" rx="2" fill="#f5e3d8" />
      <rect x="36" y="146" width="486" height="35" rx="2" fill="#d6eadf" />
      <text className="cas-code" x="54" y="129">−</text>
      <text className="cas-code" x="54" y="171">+</text>
      <text className="cas-code" x="102" y="129">return min(n, 0)</text>
      <text className="cas-code" x="102" y="171">return max(n, 0)</text>
    </g>
    <FunctionState applied />

    <path d="M72 229H452" className="cas-grid" />
    {[
      { x: 37, width: 116, label: 'Inspect' },
      { x: 213, width: 110, label: 'Plan' },
      { x: 383, width: 128, label: 'Apply edit' },
    ].map(({ x, width, label }, i) => (
      <g key={label}>
        <rect x={x} y="212" width={width} height="34" rx="16" fill="#fffdf8" stroke="#bec6be" />
        <circle className={`cas-step cas-step-${i}`} cx={x + 16} cy="229" r="4.5" />
        <text className="cas-step-label" x={x + width / 2 + 5} y="236" textAnchor="middle">{label}</text>
      </g>
    ))}
  </>;
}

export function CodingAgentScene({ kind, variant = 'publication' }: CodingAgentSceneProps) {
  const chain = kind === 'chainswe';
  const project = !chain && variant === 'project';
  const description = chain
    ? 'ChainSWE. With baseline context management and prior agent patches, average resolution falls from 57.1% on the first bug to 39.3% on the second and 27.7% on the third.'
    : project
      ? 'Illustrative SWE-Edit workflow. The Viewer locates a function intended to clamp negative numbers to zero. The main agent plans the change and the Editor replaces min with max.'
      : 'SWE-Edit. A Viewer returns relevant code to the main agent. The main agent sends a natural-language plan to the Editor, which applies the edit.';

  return <svg className="coding-agent-scene" viewBox="0 0 560 264" role="img" aria-label={description}>
    <rect width="560" height="264" fill="#fafaf5" />
    {chain ? <BugChain /> : project ? <ExamplePatch /> : <EditingArchitecture />}
  </svg>;
}
