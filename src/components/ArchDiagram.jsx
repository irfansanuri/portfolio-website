export default function ArchDiagram({ diagram }) {
  if (!diagram) return null;

  const { nodes, edges } = diagram;

  const nodeById = (id) => nodes.find((n) => n.id === id);

  return (
    <svg
      className="arch"
      viewBox="0 0 420 240"
      role="img"
      aria-label="Architecture diagram"
    >
      <defs>
        <marker
          id="arch-arrow"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto-start-reverse"
        >
          <path d="M 0 0 L 10 5 L 0 10 z" className="arch__arrow" />
        </marker>
      </defs>

      {edges.map((edge, i) => {
        const from = nodeById(edge.from);
        const to = nodeById(edge.to);
        if (!from || !to) return null;
        const x1 = from.x + from.w / 2;
        const y1 = from.y + from.h / 2;
        const x2 = to.x + to.w / 2;
        const y2 = to.y + to.h / 2;
        return (
          <line
            key={`e-${i}`}
            className="arch__edge"
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
            markerEnd="url(#arch-arrow)"
          />
        );
      })}

      {nodes.map((node) => (
        <g key={node.id}>
          <rect
            className={`arch__node ${node.accent ? "arch__node--accent" : ""}`}
            x={node.x}
            y={node.y}
            width={node.w}
            height={node.h}
            rx="6"
          />
          <text
            className="arch__node-label"
            x={node.x + node.w / 2}
            y={node.y + node.h / 2}
            textAnchor="middle"
            dominantBaseline="central"
          >
            {node.label}
          </text>
        </g>
      ))}
    </svg>
  );
}
