import DomainRulesTable from '../DomainRulesTable';
import { useState } from 'react';

export default function DomainRulesTableExample() {
  const [rules, setRules] = useState([
    { id: '1', domain: 'id.venmo', forwardTo: 'user@example.com', enabled: true },
    { id: '2', domain: 'gmail', forwardTo: 'admin@example.com', enabled: true },
    { id: '3', domain: 'paypal', forwardTo: 'finance@example.com', enabled: false },
  ]);

  return (
    <div className="p-6 max-w-6xl">
      <DomainRulesTable
        rules={rules}
        onAdd={() => console.log('Add clicked')}
        onEdit={(rule) => console.log('Edit:', rule)}
        onDelete={(id) => {
          console.log('Delete:', id);
          setRules(rules.filter(r => r.id !== id));
        }}
        onToggle={(id, enabled) => {
          console.log('Toggle:', id, enabled);
          setRules(rules.map(r => r.id === id ? { ...r, enabled } : r));
        }}
      />
    </div>
  );
}
