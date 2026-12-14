"use client";

import { useEffect, useState } from "react";
import type { Workflow } from "@/lib/workflows";

export default function WorkflowTrace({ workflow }: { workflow: Workflow }) {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(false);
  const last = workflow.stops.length - 1;

  useEffect(() => {
    if (!playing) return;
    const timer = window.setTimeout(() => {
      const next = active + 1;
      setActive(next);
      if (next === last) setPlaying(false);
    }, 2200);
    return () => window.clearTimeout(timer);
  }, [active, last, playing]);

  function togglePlayback() {
    if (!playing && active === last) setActive(0);
    setPlaying(!playing);
  }

  return (
    <figure className="trace">
      <figcaption className="instrument-head">
        <span>{workflow.title}</span>
        <button type="button" className="transport" onClick={togglePlayback}>
          <span aria-hidden="true">{playing ? "Ⅱ" : "▷"}</span>
          {playing ? "Pause" : active === last ? "Replay" : "Play"}
        </button>
      </figcaption>
      <div className="trace-track" role="group" aria-label="Workflow stages"
        style={{ gridTemplateColumns: `repeat(${last + 1}, minmax(0, 1fr))` }}>
        <div className="trace-rail" aria-hidden="true"
          style={{ left: `${50 / (last + 1)}%`, right: `${50 / (last + 1)}%` }}>
          <i style={{ width: `${100 * active / last}%` }} />
        </div>
        {workflow.stops.map((stop, index) => (
          <button key={stop.name} className="trace-stop" type="button" aria-pressed={index === active}
            onClick={() => { setPlaying(false); setActive(index); }}>
            <span className="station" aria-hidden="true" />
            {stop.name}
          </button>
        ))}
      </div>
      <p className="trace-detail" aria-live={playing ? "off" : "polite"}>
        <span aria-hidden="true">{String(active + 1).padStart(2, "0")} / {String(last + 1).padStart(2, "0")}</span>
        {workflow.stops[active].detail}
      </p>
    </figure>
  );
}
