"use client";

import { useId, useState } from "react";

function duration(minutes: number) {
  const hours = Math.floor(minutes / 60);
  const remainder = minutes % 60;
  return [hours && `${hours}h`, remainder && `${remainder}m`].filter(Boolean).join(" ");
}

export default function FinancePlot() {
  const [weeks, setWeeks] = useState(1);
  const inputId = useId();
  const manual = weeks * 360;
  const pipeline = weeks * 20;

  return (
    <figure className="figure-plot">
      <figcaption>Time to build the finance report</figcaption>
      <div className="plot-controls">
        <label htmlFor={inputId}>Reporting weeks <b>{weeks}</b></label>
        <input id={inputId} type="range" min="1" max="8" value={weeks}
          onChange={(event) => setWeeks(Number(event.target.value))} />
      </div>
      {[{ name: "Workbooks", value: manual }, { name: "Pipeline", value: pipeline }].map((row) => (
        <div className="plot-row" key={row.name}>
          <span>{row.name}</span>
          <div className="bar-bed" aria-hidden="true"><i style={{ width: `${100 * row.value / (360 * 8)}%` }} /></div>
          <b>{duration(row.value)}</b>
        </div>
      ))}
      <div className="plot-scale" aria-hidden="true"><span>0</span><span>24 h</span><span>48 h</span></div>
      <p>{weeks === 1 ? "Reported weekly build times." : "Projection at the reported weekly build times."} The pipeline saves <strong>{duration(manual - pipeline)}</strong> over {weeks === 1 ? "one week" : `${weeks} weeks`}.</p>
    </figure>
  );
}
