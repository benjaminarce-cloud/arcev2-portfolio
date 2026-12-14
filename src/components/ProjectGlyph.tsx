// Small print-style diagrams for the three home page features.
export default function ProjectGlyph({ slug }: { slug: string }) {
  if (slug === "enterprise-mcp-server") {
    return (
      <svg className="project-glyph wiring" viewBox="0 0 160 72" fill="none" aria-hidden="true">
        {[8, 22, 36, 50, 64].map((y) => (
          <g key={y}>
            <path d={`M8 ${y} H36 C62 ${y}, 64 36, 92 36 H150`} />
            <circle cx="8" cy={y} r="3" />
          </g>
        ))}
        <circle cx="150" cy="36" r="5" />
      </svg>
    );
  }
  if (slug === "voxtruck") {
    const heights = [4, 12, 8, 25, 47, 32, 13, 51, 63, 26, 11, 19, 35, 21, 7, 4];
    return (
      <span className="project-glyph radio-wave" aria-hidden="true">
        {heights.map((height, index) => <i key={index} style={{ height, animationDelay: `${index * -70}ms` }} />)}
      </span>
    );
  }
  return (
    <span className="project-glyph time-bars" aria-hidden="true">
      <i /><i />
    </span>
  );
}
