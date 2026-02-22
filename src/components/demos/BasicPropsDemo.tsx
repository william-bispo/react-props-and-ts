import { User } from 'lucide-react';
import type { UserCardProps } from '../../types/props';
import { Card } from '../ui/Card';
import { CodeBlock } from '../ui/CodeBlock';

function UserCard({ name, age, isActive }: UserCardProps) {
  return (
    <div className='flex items-center gap-3 rounded-lg border border-zinc-700 bg-zinc-800/50 p-3'>
      <div className='flex h-10 w-10 items-center justify-center rounded-full bg-zinc-700'>
        <User className='h-5 w-5 text-zinc-400' />
      </div>
      <div>
        <p className='font-medium text-zinc-100'>{name}</p>
        <p className='text-sm text-zinc-400'>
          Age: {age} · {isActive ? 'Active' : 'Inactive'}
        </p>
      </div>
    </div>
  );
}

export function BasicPropsDemo() {
  return (
    <Card title='Live demo'>
      <div className='space-y-4'>
        <UserCard name='Alice' age={28} isActive={true} />
        <UserCard name='Bob' age={32} isActive={false} />
        <CodeBlock
          code={`interface UserCardProps {
  name: string;
  age: number;
  isActive: boolean
}

<UseCard name="alice" age={28} isActive={true} />`}
        />
      </div>
    </Card>
  );
}
