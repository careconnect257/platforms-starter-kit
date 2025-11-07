import { useState } from "react";
import Header from "@/components/Header";
import WebhookStatusCard from "@/components/WebhookStatusCard";
import DomainRulesTable from "@/components/DomainRulesTable";
import ActivityLog from "@/components/ActivityLog";
import AddDomainModal from "@/components/AddDomainModal";
import QuickStatsCards from "@/components/QuickStatsCards";

interface DomainRule {
  id: string;
  domain: string;
  forwardTo: string;
  enabled: boolean;
}

interface LogEntry {
  id: string;
  domain: string;
  forwardTo: string;
  status: "success" | "failed" | "pending";
  timestamp: Date;
  errorMessage?: string;
}

export default function Dashboard() {
  const [modalOpen, setModalOpen] = useState(false);
  const [editingRule, setEditingRule] = useState<DomainRule | null>(null);
  
  const [rules, setRules] = useState<DomainRule[]>([
    { id: '1', domain: 'id.venmo', forwardTo: 'user@example.com', enabled: true },
    { id: '2', domain: 'gmail', forwardTo: 'admin@example.com', enabled: true },
    { id: '3', domain: 'paypal', forwardTo: 'finance@example.com', enabled: false },
    { id: '4', domain: 'stripe', forwardTo: 'payments@example.com', enabled: true },
    { id: '5', domain: 'shopify', forwardTo: 'orders@example.com', enabled: true },
  ]);

  const [logs] = useState<LogEntry[]>([
    {
      id: '1',
      domain: 'id.venmo',
      forwardTo: 'user@example.com',
      status: 'success',
      timestamp: new Date(Date.now() - 1000 * 60 * 2),
    },
    {
      id: '2',
      domain: 'gmail',
      forwardTo: 'admin@example.com',
      status: 'success',
      timestamp: new Date(Date.now() - 1000 * 60 * 15),
    },
    {
      id: '3',
      domain: 'paypal',
      forwardTo: 'finance@example.com',
      status: 'failed',
      timestamp: new Date(Date.now() - 1000 * 60 * 45),
      errorMessage: 'SMTP connection timeout',
    },
    {
      id: '4',
      domain: 'stripe',
      forwardTo: 'payments@example.com',
      status: 'success',
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 1),
    },
    {
      id: '5',
      domain: 'id.venmo',
      forwardTo: 'user@example.com',
      status: 'success',
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2),
    },
    {
      id: '6',
      domain: 'gmail',
      forwardTo: 'admin@example.com',
      status: 'success',
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 3),
    },
    {
      id: '7',
      domain: 'shopify',
      forwardTo: 'orders@example.com',
      status: 'success',
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 5),
    },
  ]);

  const handleAddRule = () => {
    setEditingRule(null);
    setModalOpen(true);
  };

  const handleEditRule = (rule: DomainRule) => {
    setEditingRule(rule);
    setModalOpen(true);
  };

  const handleDeleteRule = (id: string) => {
    setRules(rules.filter(r => r.id !== id));
    console.log('Deleted rule:', id);
  };

  const handleToggleRule = (id: string, enabled: boolean) => {
    setRules(rules.map(r => r.id === id ? { ...r, enabled } : r));
    console.log('Toggled rule:', id, enabled);
  };

  const handleSaveRule = (ruleData: Partial<DomainRule>) => {
    if (editingRule) {
      setRules(rules.map(r => r.id === editingRule.id ? { ...editingRule, ...ruleData } : r));
      console.log('Updated rule:', { ...editingRule, ...ruleData });
    } else {
      const newRule = {
        id: String(Date.now()),
        domain: ruleData.domain!,
        forwardTo: ruleData.forwardTo!,
        enabled: ruleData.enabled ?? true,
      };
      setRules([...rules, newRule]);
      console.log('Added rule:', newRule);
    }
  };

  const activeDomains = rules.filter(r => r.enabled).length;
  const successfulLogs = logs.filter(l => l.status === 'success').length;
  const successRate = logs.length > 0 ? Math.round((successfulLogs / logs.length) * 100) : 0;

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="max-w-7xl mx-auto px-6 py-6">
        <div className="space-y-6">
          <WebhookStatusCard
            webhookUrl="https://api.yourapp.com/webhook/forward"
            requestCount={1247}
            lastTriggered="2 minutes ago"
          />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-6">
              <DomainRulesTable
                rules={rules}
                onAdd={handleAddRule}
                onEdit={handleEditRule}
                onDelete={handleDeleteRule}
                onToggle={handleToggleRule}
              />
            </div>

            <div>
              <QuickStatsCards
                totalForwards={logs.length}
                successRate={successRate}
                activeDomains={activeDomains}
              />
            </div>
          </div>

          <ActivityLog logs={logs} />
        </div>
      </main>

      <AddDomainModal
        open={modalOpen}
        onClose={() => {
          setModalOpen(false);
          setEditingRule(null);
        }}
        onSave={handleSaveRule}
        editingRule={editingRule}
      />
    </div>
  );
}
