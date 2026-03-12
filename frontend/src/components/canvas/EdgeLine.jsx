const EdgeLine = ({ from, to }) => {
  const width = Math.abs(to.x - from.x);
  const height = Math.abs(to.y - from.y);
  const left = Math.min(from.x, to.x) + 140;
  const top = Math.min(from.y, to.y) + 30;

  const x1 = from.x < to.x ? 0 : width;
  const x2 = from.x < to.x ? width : 0;

  return (
    <svg
      className="edge-line"
      style={{ left, top, width, height }}
      viewBox={`0 0 ${width} ${height}`}
      preserveAspectRatio="none"
    >
      <line x1={x1} y1={0} x2={x2} y2={height} />
    </svg>
  );
};

export default EdgeLine;