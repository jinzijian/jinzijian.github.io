'use client';

import { Pause, Play } from 'lucide-react';
import { useEffect, useId, useRef, useState } from 'react';
import { usePreviewPlayback } from '@/hooks/use-preview-playback';
import './chainswe-figure.css';

const modes = [
  { key: 'Oracle', label: 'Verified patches', color: 'verified' },
  { key: 'Seq', label: 'Agent patches', color: 'agent' },
  { key: 'Seq+Mem', label: 'Agent patches + history', color: 'history' },
] as const;

// Resolution percentages from the public ChainSWE CSV, Table 3 (seven-model mean).
const experiments = [
  { configuration: 'Baseline', Oracle: [58.6, 64.3, 67.0], Seq: [57.1, 39.3, 27.7], 'Seq+Mem': [56.5, 38.0, 28.2] },
  { configuration: 'Summarize', Oracle: [58.0, 66.0, 68.4], Seq: [60.0, 35.4, 20.6], 'Seq+Mem': [59.3, 36.6, 22.0] },
  { configuration: 'Sub-Agent', Oracle: [49.5, 58.1, 59.2], Seq: [50.3, 29.9, 17.5], 'Seq+Mem': [50.4, 31.3, 19.2] },
];
const bugs = ['First bug', 'Second bug', 'Third bug'];
const ticks = [80, 60, 40, 20, 0];
const maximum = ticks[0];

export function ChainSweFigure() {
  const id = useId();
  const plot = useRef<HTMLDivElement>(null);
  const [selected, setSelected] = useState(0);
  const { ready, shouldPlay, setOverride } = usePreviewPlayback(plot);

  useEffect(() => {
    if (!shouldPlay) return;
    const timer = window.setInterval(() => {
      setSelected(current => (current + 1) % experiments.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [shouldPlay]);

  function selectConfiguration(index: number) {
    setOverride(false);
    setSelected(index);
  }
  return (
    <figure className="chainswe-figure" aria-labelledby={id}>
      <figcaption className="chainswe-caption">
        <h3 id={id}>ChainSWE</h3>
        <p>How does a coding agent fare on its next bug when it inherits its own fixes?</p>
        <p>Rates average seven models over 97 three-bug chains. Each run starts a bug with verified prior patches, the agent’s own patches, or its patches and conversation history.</p>
      </figcaption>
      <div className="chainswe-interactive" ref={plot}>
        <fieldset className="chainswe-setting">
          <legend>Context management</legend>
          <div className="chainswe-options">
            {experiments.map(({ configuration }, index) => (
              <label key={configuration}>
                <input type="radio" name={`${id}-config`} value={configuration} checked={index === selected} onClick={() => setOverride(false)} onChange={() => selectConfiguration(index)} />
                <span>{configuration}</span>
              </label>
            ))}
            {ready && <button type="button" className="chainswe-play" onClick={() => setOverride(!shouldPlay)}
              aria-label={shouldPlay ? 'Pause cycling through configurations' : 'Play all configurations'}>
              {shouldPlay ? <Pause size={14} aria-hidden="true" /> : <Play size={14} aria-hidden="true" />}
              {shouldPlay ? 'Pause' : 'Play all'}
            </button>}
          </div>
        </fieldset>
        <div className="chainswe-legend">
          {modes.map(mode => <span key={mode.key}><i aria-hidden="true" className={`chainswe-${mode.color}`} />{mode.label}</span>)}
        </div>
        {experiments.map(experiment => (
          <div className="chainswe-panel" data-config={experiment.configuration} key={experiment.configuration}>
            <p className="chainswe-unit">Bugs resolved (%)</p>
            <div className="chainswe-plot" aria-hidden="true">
              {ticks.map(value => (
                <div key={value} className="chainswe-gridline" style={{ bottom: `${value / maximum * 100}%` }}>
                  <span>{value}</span>
                </div>
              ))}
              {bugs.map((bug, position) => (
                <div className="chainswe-group" key={bug}>
                  {modes.map(mode => {
                    const rate = experiment[mode.key][position];
                    return <div key={mode.key} className={`chainswe-bar chainswe-${mode.color}`} style={{ height: `${rate / maximum * 100}%` }}>
                      <span>{rate.toFixed(1)}</span>
                    </div>;
                  })}
                </div>
              ))}
            </div>
            <div className="chainswe-x-axis" aria-hidden="true">{bugs.map(bug => <span key={bug}>{bug}</span>)}</div>
            <details className="chainswe-values" onToggle={event => { if (event.currentTarget.open) setOverride(false); }}>
              <summary>View data</summary>
              <table>
                <caption>{experiment.configuration} · Bugs resolved (%)</caption>
                <thead><tr><th scope="col">Starting state</th>{bugs.map(bug => <th scope="col" key={bug}>{bug}</th>)}</tr></thead>
                <tbody>{modes.map(mode => (
                  <tr key={mode.key}>
                    <th scope="row">{mode.label}</th>
                    {experiment[mode.key].map((rate, position) => <td key={position}>{rate.toFixed(1)}</td>)}
                  </tr>
                ))}</tbody>
              </table>
            </details>
          </div>
        ))}
      </div>
      <p className="chainswe-source">Redrawn from Qirui Jin et al., <a href="https://arxiv.org/html/2607.02606v2#S5.T3">Table 3</a> (<a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>). <a href="/blog/from-execution-to-selection/chainswe-data.csv" download>Download CSV</a></p>
    </figure>
  );
}
