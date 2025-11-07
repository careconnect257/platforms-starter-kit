import ActivityLog from '../ActivityLog';

export default function ActivityLogExample() {
  const logs = [
    {
      id: '1',
      domain: 'id.venmo',
      forwardTo: 'user@example.com',
      status: 'success' as const,
      timestamp: new Date(Date.now() - 1000 * 60 * 2),
    },
    {
      id: '2',
      domain: 'gmail',
      forwardTo: 'admin@example.com',
      status: 'success' as const,
      timestamp: new Date(Date.now() - 1000 * 60 * 15),
    },
    {
      id: '3',
      domain: 'paypal',
      forwardTo: 'finance@example.com',
      status: 'failed' as const,
      timestamp: new Date(Date.now() - 1000 * 60 * 45),
      errorMessage: 'SMTP connection timeout',
    },
    {
      id: '4',
      domain: 'id.venmo',
      forwardTo: 'user@example.com',
      status: 'success' as const,
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2),
    },
  ];

  return (
    <div className="p-6 max-w-4xl">
      <ActivityLog logs={logs} />
    </div>
  );
}
