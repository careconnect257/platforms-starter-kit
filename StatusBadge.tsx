import StatusBadge from '../StatusBadge';

export default function StatusBadgeExample() {
  return (
    <div className="p-6 flex gap-4">
      <StatusBadge status="success" />
      <StatusBadge status="failed" />
      <StatusBadge status="pending" />
    </div>
  );
}
