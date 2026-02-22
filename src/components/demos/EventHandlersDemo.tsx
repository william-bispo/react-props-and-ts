import { useState, type ComponentProps } from 'react';
import type { CounterProps } from '../../types/props';
import { Card } from '../ui/Card';
import { CodeBlock } from '../ui/CodeBlock';

function Counter({ initalCount = 0, onChange }: CounterProps) {
  const [count, setCount] = useState(initalCount);

  const handleClick = () => {
    const next = count + 1;
    setCount(next);
    onChange?.(next);
  };

  return (
    <div className='flex items-center gap-4'>
      <button
        type='button'
        onClick={handleClick}
        className='rounded-lg bg-zinc-700 px-4 py-2 text-zinc-100 hover:bg-zinc-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-zinc-950'
      >
        Count: {count}
      </button>
      <span className='text-sm text-zinc-500'>Check console for onChange</span>
    </div>
  );
}

export function EventHandlersDemo() {
  const handleChange = (count: number) => {
    console.log('Counter changed to:', count);
  };

  return (
    <Card title='Live Demo'>
      <div className='space-y-4'>
        <Counter initalCount={0} onChange={handleChange} />
        <CodeBlock
          code={`interface CounterProps {
  initalCount?: number;
  onChange?: (count: number) => void; // typed callback
}

function Counter({ initialCount = 0, onChange }: CounterProps) {
  const [count, setCount] = useState(initalCount);
  const handleClick = () => {
    const next = count + 1;
    setCount(next);
    onChange?.(next);   // optional chaining
  };
  return <button onClick={handleClick}>Count: {count}</button>
}`}
        />
      </div>
    </Card>
  );
}
