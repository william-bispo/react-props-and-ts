import { Hash } from 'lucide-react';
import type { BadgeProps } from '../../types/props';
import { Card } from '../ui/Card';
import { CodeBlock } from '../ui/CodeBlock';

function Badge({ label = 'New' }: BadgeProps) {
  return (
    <span className='inline-flex items-center gap-1 rounded-full bg-emerald-600/20 px-2.5 py-0.5 text-xs font-medium text-emerald-400'>
      <Hash className='h-3 w-3' />
      {label}
    </span>
  );
}

export function OptionalDefaultsDemo() {
  return (
    <Card title='Live demo'>
      <div className='space-y-4'>
        <div className='flex flex-wrap gap-2'>
          <Badge />
          <Badge label='Optional' />
          <Badge label='Custom' />
        </div>
        <div>
          <CodeBlock
            code={`interface BadgeProps {
  label?: string; // optional
}

functio Badge({ label = "New" }: BadgeProps) {
  return <span>{label}</span>
}`}
          />
        </div>
      </div>
    </Card>
  );
}
