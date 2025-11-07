import WebhookStatusCard from '../WebhookStatusCard';

export default function WebhookStatusCardExample() {
  return (
    <div className="p-6 max-w-4xl">
      <WebhookStatusCard
        webhookUrl="https://api.example.com/webhook/forward"
        requestCount={1247}
        lastTriggered="2 minutes ago"
      />
    </div>
  );
}
