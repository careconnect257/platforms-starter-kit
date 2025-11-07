import AddDomainModal from '../AddDomainModal';
import { Button } from '@/components/ui/button';
import { useState } from 'react';

export default function AddDomainModalExample() {
  const [open, setOpen] = useState(false);

  return (
    <div className="p-6">
      <Button onClick={() => setOpen(true)}>Open Modal</Button>
      <AddDomainModal
        open={open}
        onClose={() => setOpen(false)}
        onSave={(rule) => console.log('Saved:', rule)}
      />
    </div>
  );
}
