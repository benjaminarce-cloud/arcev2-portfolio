export default function FreightPlot() {
  return (
    <figure className="figure-plot freight-plot">
      <figcaption>One freight audit, two denominators</figcaption>
      <div className="freight-measure">
        <div><span>Freight spend / regional sales</span><b>2.13%</b></div>
        <div className="bar-bed" aria-hidden="true">
          <i style={{ width: "53.25%" }} /><i className="target-tick" />
        </div>
        <small>0–4% scale · Target ceiling at 3%</small>
      </div>
      <div className="freight-measure">
        <div><span>Orders above the 3% ceiling</span><b>57.8%</b></div>
        <div className="bar-bed" aria-hidden="true"><i style={{ width: "57.8%" }} /></div>
        <small>0–100% of orders · 1,634 deliveries reviewed</small>
      </div>
    </figure>
  );
}
