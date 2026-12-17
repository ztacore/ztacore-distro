import styles from './index.module.css';

const nodes = [
  { id: 'identity', label: 'Identity', x: 10 },
  { id: 'segmentation', label: 'Microsegmentation', x: 230 },
  { id: 'policy', label: 'Policy', x: 450 },
  { id: 'evidence', label: 'Evidence', x: 670 },
];

const arrows = [
  [170, 230],
  [390, 450],
  [610, 670],
];

export default function TrustFlow(): JSX.Element {
  return (
    <div className={styles.wrap}>
      <svg
        className={styles.svg}
        viewBox="0 0 840 200"
        role="img"
        aria-label="Four-stage flow: identity, microsegmentation, policy, then evidence."
      >
        <defs>
          <marker
            id="trustflow-arrow"
            markerWidth="10"
            markerHeight="10"
            refX="9"
            refY="3"
            orient="auto"
          >
            <path d="M0,0 L0,6 L9,3 z" className={styles.arrowHead} />
          </marker>
        </defs>
        {nodes.map((node) => (
          <g key={node.id}>
            <rect
              x={node.x}
              y={65}
              width={160}
              height={70}
              rx={10}
              className={styles.node}
            />
            <text
              x={node.x + 80}
              y={105}
              textAnchor="middle"
              dominantBaseline="middle"
              className={styles.nodeText}
            >
              {node.label}
            </text>
          </g>
        ))}
        {arrows.map(([x1, x2]) => (
          <line
            key={`${x1}-${x2}`}
            x1={x1}
            y1={100}
            x2={x2 - 8}
            y2={100}
            className={styles.arrow}
            markerEnd="trustflow-arrow"
          />
        ))}
      </svg>
      <p className={styles.caption}>
        Identity → microsegmentation → policy → evidence
      </p>
    </div>
  );
}