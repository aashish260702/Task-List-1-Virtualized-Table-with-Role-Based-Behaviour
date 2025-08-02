export default function GroupHeader({ group, expanded, toggle, count }) {
  return (
    <div className="group-header" onClick={toggle}>
      <b>{expanded ? '▼' : '►'} {group}</b> ({count})
    </div>
  );
}
