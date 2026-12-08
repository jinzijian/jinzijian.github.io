import './other-publication-scenes.css';

export type OtherPublicationKind = 'oracle-swe' | 'lita' | 'cocot' | 'slot-filling';

// Bug-fix row of Table 6, arXiv:2604.07789v4. Each intervention is independent.
const bugFixRates = [
  ['Baseline', 23.2],
  ['Regression test', 29.2],
  ['Edit location', 37.1],
  ['API usage', 37.7],
  ['Execution context', 39.8],
  ['Reproduction test', 67.3],
] as const;

function OracleScene() {
  const origin = 204;
  const scale = 3.9;
  const baselineEnd = origin + bugFixRates[0][1] * scale;
  return (
    <>
      <text className="ops-heading" x="24" y="34">Bug-fix success</text>
      <text className="ops-note" x="503" y="33" textAnchor="end">% resolved</text>
      <path d={`M${baselineEnd} 49V236`} stroke="#aeb3b1" strokeDasharray="3 5" />
      {bugFixRates.map(([label, rate], index) => {
        const row = 65 + index * 32;
        const end = origin + rate * scale;
        return (
          <g key={label}>
            <text x="24" y={row + 6} className="ops-row-text">{label}</text>
            <line x1={origin} y1={row} x2={baselineEnd} y2={row} stroke="#6c797a" strokeWidth="3" />
            {index > 0 && <>
              <line x1={baselineEnd} y1={row} x2={end} y2={row} stroke="#e4c6b2" strokeWidth="4" />
              <line className="ops-oracle-gain" x1={baselineEnd} y1={row} x2={end} y2={row}
                stroke="#be6438" strokeWidth="4" pathLength="1" style={{ animationDelay: `${index * .16}s` }} />
            </>}
            <circle cx={end} cy={row} r="4.6" fill={index ? '#a95329' : '#465352'} />
            <text className="ops-value" x={end + 10} y={row + 6}>{rate.toFixed(1)}</text>
          </g>
        );
      })}
    </>
  );
}

const tools = [
  { label: 'Editor', y: 61, icon: 'M0 5 10-5l4 4L4 9l-5 1Z' },
  { label: 'Terminal', y: 109, icon: 'M0-6 6 0 0 6M9 7h7' },
  { label: 'Search', y: 157, icon: 'M9 2a6 6 0 1 1 0-8 6 6 0 0 1 0 8Zm0 0 6 6' },
  { label: 'Finish', y: 205, icon: 'M-1 0 4 5 15-6' },
];

function LitaScene() {
  return (
    <>
      <text className="ops-heading" x="28" y="35">A model chooses its tools</text>
      <g stroke="#ced2ce" strokeWidth="1.5" fill="none">
        <circle cx="110" cy="136" r="54" />
        <circle cx="110" cy="136" r="48" />
      </g>
      <text x="110" y="145" className="ops-model" textAnchor="middle">LLM</text>
      {tools.map(({ label, y, icon }, index) => {
        const route = `M164 136C241 136 259 ${y} 345 ${y}`;
        const delay = `${index * 1.8}s`;
        return (
          <g key={label}>
            <path d={route} stroke="#a2aba8" strokeWidth="1.65" fill="none" />
            <path d={`M338 ${y - 4.2}l7 4.2-7 4.2`} stroke="#77837f" strokeWidth="1.7" fill="none" />
            <path d={route} className="ops-lita-call" pathLength="1" style={{ animationDelay: delay }} />
            {label !== 'Finish' && <path d={route} className="ops-lita-result" pathLength="1" style={{ animationDelay: delay }} />}
            <g transform={`translate(360 ${y})`}>
              <rect x="0" y="-16" width="31" height="32" rx="5" fill="#f5f5f0" stroke="#c5cac3" />
              <rect className="ops-lita-choice" x="0" y="-16" width="31" height="32" rx="5" fill="#f6d6bd" style={{ animationDelay: delay }} />
              <path transform="translate(9 0)" d={icon} stroke="#394944" strokeWidth="1.9" fill="none" strokeLinejoin="round" strokeLinecap="round" />
              <text x="42" y="7" className="ops-label">{label}</text>
            </g>
          </g>
        );
      })}
      <circle cx="164" cy="136" r="4" fill="#47645b" />
    </>
  );
}

function Sailboat({ x, second }: { x: number; second?: boolean }) {
  return (
    <g transform={`translate(${x} 51)`}>
      <rect width="236" height="140" rx="3" fill="#f5f7f5" stroke="#b8c4bf" strokeWidth="1.3" />
      <text className="ops-image-label" x="13" y="25">{second ? 'B' : 'A'}</text>
      <circle cx="197" cy="27" r="10" fill="none" stroke="#b4bdb4" strokeWidth="1.3" />
      <path d="M1 102C34 100 52 103 77 101M174 102c24-2 39 1 61-1M22 118q16-3 32 0m125-1q14-3 28 0M79 124q28-4 59 0"
        fill="none" stroke="#b1c9c7" strokeWidth="1.8" strokeLinecap="round" />
      <g stroke="#3d514d" strokeWidth="2.1" strokeLinejoin="round">
        <path d="M59 93h111l-15 15H76Z" fill="#dce7df" />
        <path className="ops-cocot-hull" d="M59 93h111l-15 15H76Z" fill="none" stroke="#417b76" strokeWidth="4.4" />
        <path d="M120 92V22" />
        <path d="M114 26 73 84h41Z" fill="#fffef8" />
        {second && <>
          <path d="M126 39v45h29Z" fill="#f6e5d7" />
          <path className="ops-cocot-sail" d="M126 39v45h29Z" fill="#efd0b6" stroke="#ba6941" strokeWidth="3.1" />
        </>}
      </g>
    </g>
  );
}

function CocotScene() {
  return (
    <>
      <text className="ops-heading" x="28" y="33">Which boat has two sails?</text>
      <Sailboat x={28} /><Sailboat x={285} second />
      <path d="M29 223h22" stroke="#417b76" strokeWidth="3" />
      <text x="61" y="230" className="ops-label">Same hull</text>
      <path d="M285 223h22" stroke="#ba6941" strokeWidth="3" />
      <text x="317" y="230" className="ops-label">Extra sail in B</text>
    </>
  );
}

const tokenPositions = [172, 299, 426];
const words = ['fly', 'to', 'Boston'];
function SlotScene() {
  return (
    <>
      <text className="ops-heading" x="27" y="32">Rule</text>
      <text className="ops-rule" x="90" y="33">to &lt;city&gt;</text>
      <path d="M214 26h26m-5-5 6 5-6 5" fill="none" stroke="#697775" strokeWidth="1.6" />
      <text className="ops-note" x="255" y="32">finite-state transducer</text>
      <path d="M27 48h503" stroke="#d8dbd3" />
      <text x="27" y="86" className="ops-note">Token</text>
      <text x="27" y="131" className="ops-note">Forward</text>
      <text x="27" y="169" className="ops-note">Backward</text>
      <text x="27" y="226" className="ops-note">Slot tag</text>
      <path d="M172 126H426M172 164H426" fill="none" stroke="#9caaa3" strokeWidth="1.6" />
      {[228, 355].map(x => (
        <g key={x} fill="none" stroke="#64796e" strokeWidth="1.8">
          <path d={`M${x} 122l6 4-6 4M${x + 5} 160l-6 4 6 4`} />
        </g>
      ))}
      {tokenPositions.map((x, index) => (
        <g key={x}>
          <path d={`M${x} 94v106`} stroke="#b6c0b9" strokeDasharray="3 4" />
          <rect x={x - 15} y="116" width="30" height="20" rx="3" fill="#e2ece4" stroke="#5c796a" strokeWidth="1.6" />
          <rect x={x - 15} y="154" width="30" height="20" rx="3" fill="#f2e6db" stroke="#a67952" strokeWidth="1.6" />
          <text x={x} y="86" textAnchor="middle" className="ops-label">{words[index]}</text>
          {index === 2 && <rect className="ops-slot-output" x={x - 60} y="201" width="120" height="33" rx="4" fill="#e2ece3" />}
          <text x={x} y="224" textAnchor="middle" className="ops-tag">{index === 2 ? 'Destination' : 'O'}</text>
        </g>
      ))}
      <circle className="ops-forward" cx="172" cy="126" r="5" fill="#326953" />
      <circle className="ops-backward" cx="426" cy="164" r="5" fill="#ad6639" />
    </>
  );
}

const drawings = { 'oracle-swe': OracleScene, lita: LitaScene, cocot: CocotScene, 'slot-filling': SlotScene };
const descriptions = {
  'oracle-swe': 'Bug-fix success rate by oracle input. Baseline 23.2%, regression test 29.2%, edit location 37.1%, API usage 37.7%, execution context 39.8%, reproduction test 67.3%.',
  lita: 'A language model selects among editor, terminal, search and finish actions. A tool result returns to the model for another decision.',
  cocot: 'Two sailboats have the same hull. Comparing the images reveals a second sail on boat B.',
  'slot-filling': 'A rule compiles to a finite-state transducer. Forward and backward recurrent passes label Boston as the destination in “fly to Boston”.',
};

export function OtherPublicationScene({ kind }: { kind: OtherPublicationKind }) {
  const Drawing = drawings[kind];
  return (
    <svg className={`other-publication-scene ops-${kind}`} viewBox="0 0 560 264" width="100%" height="100%"
      role="img" aria-label={descriptions[kind]}>
      <rect width="560" height="264" fill="#fdfdfa" />
      <Drawing />
    </svg>
  );
}
