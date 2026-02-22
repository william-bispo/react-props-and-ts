import clsx from 'clsx';
import type { ButtonProps, ButtonVariant } from '../../types/props';
import { Card } from '../ui/Card';
import { CodeBlock } from '../ui/CodeBlock';

const variantStyles: Record<ButtonVariant, string> = {
  primary: 'bg-blue-600 text-white hover:bg-blue-500',
  secondary: 'border border-zinc-600 text-zinc-300 hover:bg-zinc-800',
  ghost: 'text-zinc-400 hover:bg-zinc-800 hover:text-zinc-200',
};

function DemoButton({ variant = 'primary', children }: ButtonProps) {
  return (
    <button
      type='button'
      className={clsx(
        'rounded-lg px-4 py-2 text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-zinc-950',
        variantStyles[variant],
      )}
    >
      {children}
    </button>
  );
}

export function VariantPropsDemo() {
  return (
    <Card title='Live demo'>
      <div className='space-y-4'>
        <div className='flex flex-wrap gap-2'>
          <DemoButton variant='primary'>Primary</DemoButton>
          <DemoButton variant='secondary'>Secondary</DemoButton>
          <DemoButton variant='ghost'>Ghost</DemoButton>
        </div>
        <CodeBlock
          code={`type ButtonVariant = 'primary' | 'secondary' | 'ghost';

interface ButtonProps {
  variant?: ButtonVariant;
  children: ReactNode;
}

// Use clsx('base', variantStyles[variant])
`}
        />
      </div>
    </Card>
  );
}
