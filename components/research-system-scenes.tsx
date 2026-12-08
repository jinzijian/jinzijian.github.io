import './research-system-scenes.css';

type SystemKind = 'repolaunch' | 'ara' | 'refinejepa';

function RepoLaunch() {
  return (
    <>
      <path className="rss-guide" d="M139 115h91m102 0h83" />
      <circle className="rss-transfer rss-transfer-first" cx="148" cy="115" r="4" />
      <circle className="rss-transfer rss-transfer-second" cx="340" cy="115" r="4" />

      <g transform="translate(40 56)" className="rss-drawing">
        <path fill="#ead6b9" d="M2 31V15q0-4 4-4h27l8 8h48q4 0 4 4v8" />
        <rect x="2" y="31" width="96" height="81" rx="5" fill="#fffaf1" />
        <path className="rss-guide" d="M22 53h16q6 0 6 6v2q0 6 6 6h24M22 86h16q6 0 6-6v-7q0-6 6-6" />
        <path className="rss-draw rss-dependency" pathLength="1" d="M22 53h16q6 0 6 6v2q0 6 6 6h24" />
        <circle cx="22" cy="53" r="5" fill="#f2c78e" /><circle cx="22" cy="86" r="5" fill="#f2c78e" />
        <rect x="70" y="62" width="10" height="10" rx="2" fill="#638f96" />
      </g>

      <g transform="translate(279 112)" className="rss-drawing">
        <g fill="#d8e5e6">
          <path d="m-42 16 43-23 43 23-43 24z" /><path fill="#9ebbc0" d="m-42 16 43 24v13l-43-24z" />
          <path fill="#69939a" d="m1 40 43-24v13L1 53z" />
        </g>
        <g className="rss-build-layer">
          <path fill="#e7f0ec" d="m-42-9 43-23 43 23L1 15z" />
          <path fill="#c6dcd7" d="M-42-9 1 15v13L-42 4z" /><path fill="#89b2ab" d="m1 15 43-24V4L1 28z" />
          <path d="m-14-13-7 4 7 4m27-8 7 4-7 4m-10-10-6 12" fill="none" />
        </g>
      </g>

      <g transform="translate(424 57)" className="rss-drawing">
        <path fill="#d7e5e3" d="M6 12h62l11 11v87H6z" />
        <path fill="white" d="M13 4h60l12 13v86H13z" />
        <path fill="#e8efec" d="M73 4v13h12" />
        <path className="rss-guide" d="M43 38h27M43 58h19M43 78h24" />
        <g className="rss-result-marks" fill="none">
          <path stroke="#26766c" d="m23 37 4 4 8-10m-12 45 4 4 8-10" />
          <path stroke="#ad583d" d="m25 54 7 7m0-7-7 7" />
        </g>
      </g>

      <g className="rss-stage-labels" textAnchor="middle">
        <text x="90" y="205">Resolve</text><text className="rss-sub" x="90" y="229">dependencies</text>
        <text x="280" y="205">Compile</text><text className="rss-sub" x="280" y="229">source code</text>
        <text x="470" y="205">Collect</text><text className="rss-sub" x="470" y="229">test results</text>
      </g>
    </>
  );
}

const deadEnd = 'M89 130h42c46 0 42-63 88-63h49';
const claim = 'M89 130h42c46 0 42 48 88 48h49';

function Ara() {
  return (
    <>
      <g className="rss-drawing">
        <path d={deadEnd} className="rss-guide" /><path d={claim} className="rss-guide" />
        <path d="M293 178h109" className="rss-guide rss-dashed" />
        <path d={deadEnd} className="rss-draw rss-dead-end" pathLength="1" />
        <path d={claim} className="rss-draw rss-claim" pathLength="1" />
        <path d="M293 178h109" className="rss-draw rss-evidence" pathLength="1" />
        <path d="m72 108 22 22-22 22-22-22z" fill="#f4dbac" />
        <circle cx="280" cy="67" r="13" fill="#f3dfd2" /><path d="m276 63 8 8m0-8-8 8" fill="none" stroke="#a3583b" />
        <circle cx="280" cy="178" r="13" fill="#c8e2da" /><path d="m274 178 4 4 8-10" stroke="#25685f" fill="none" />
      </g>
      <g transform="translate(404 144)" className="rss-drawing">
        <path fill="#d7e5e3" d="M4 9h61v61H4z" />
        <path fill="#fff" d="M11 1h44l14 14v48H11z" /><path d="M55 1v14h14" fill="#edf2ef" />
        <path className="rss-guide" d="M20 28h33m-33 10h23m-23 10h36" />
        <path className="rss-evidence-ink" d="M20 38h23" stroke="#af623c" />
      </g>
      <g className="rss-stage-labels" textAnchor="middle">
        <text x="72" y="190">Research</text><text className="rss-sub" x="72" y="214">question</text>
        <text x="281" y="39">Dead end</text><text className="rss-sub" x="378" y="73">Kept in trace</text>
        <text x="281" y="229">Claim</text><text x="444" y="244">Raw evidence</text>
      </g>
    </>
  );
}

function LatentState({ x, y, refining = false, later = false }: { x: number; y: number; refining?: boolean; later?: boolean }) {
  return (
    <g transform={`translate(${x} ${y})`} className="rss-drawing">
      <path d="m-25 0 25 13 25-13v7L0 20-25 7z" fill="#b0c9c7" />
      <path d="M-25 0 0-13 25 0 0 13z" fill={refining ? '#f1dbbc' : '#e1eee7'} />
      <g className={refining ? 'rss-latent-update' : undefined} data-later={later || undefined} fill="#527e7c" stroke="none">
        <circle cx="-9" cy="1" r="2.2" /><circle cx="2" cy="-4" r="2.2" /><circle cx="11" cy="2" r="2.2" />
      </g>
    </g>
  );
}

function RefineJepa() {
  return (
    <>
      <g className="rss-drawing">
        <path d="M153 85h138m-138 97h280" className="rss-guide" />
        <path d="M153 85h138" className="rss-draw rss-short-run" pathLength="1" />
        <path d="M153 182h280" className="rss-draw rss-long-run" pathLength="1" />
      </g>
      <g className="rss-stage-labels">
        <text x="25" y="93">State A</text><text x="25" y="190">State B</text>
        <text className="rss-sub" x="342" y="151" textAnchor="middle">Refine again</text>
      </g>
      <LatentState x={146} y={85} /><LatentState x={248} y={85} refining />
      <LatentState x={146} y={182} /><LatentState x={248} y={182} refining />
      <LatentState x={359} y={182} refining later />
      <g className="rss-drawing" fill="#e4efe7">
        <circle cx="301" cy="85" r="12" /><circle cx="437" cy="182" r="12" />
        <path d="m296 85 4 4 7-9m125 102 4 4 7-9" stroke="#27675d" fill="none" />
      </g>
      <g className="rss-stage-labels">
        <text x="324" y="92">Stop</text><text x="459" y="189">Stop</text>
      </g>
    </>
  );
}

const scenes = { repolaunch: RepoLaunch, ara: Ara, refinejepa: RefineJepa };

export function ResearchSystemScene({ kind }: { kind: SystemKind }) {
  const Scene = scenes[kind];
  return (
    <svg className={`rss-scene rss-${kind}`} viewBox="0 0 560 264" aria-hidden="true" focusable="false">
      <rect width="560" height="264" className="rss-paper" />
      <Scene />
    </svg>
  );
}
