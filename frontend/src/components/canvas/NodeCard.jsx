const NodeCard = ({ node }) => {
  return (
    <div
      className="node-card"
      style={{ left: node.position.x, top: node.position.y }}
    >
      <p className="node-type">{node.type}</p>
      <h4>{node.label}</h4>
      <p className="node-id">{node.id}</p>
    </div>
  );
};

export default NodeCard;