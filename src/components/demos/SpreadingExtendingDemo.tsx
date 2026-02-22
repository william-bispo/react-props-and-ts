import { Copy, Trash2 } from 'lucide-react';
import type { IconButtonProps } from '../../types/props';
import { Card } from '../ui/Card';
import { CodeBlock } from '../ui/CodeBlock';

function IconButton({ icon, ...rest }: IconButtonProps) {
  return (
    <button
      type='button'
      className='inline-flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-600 text-zinc-400 hover:bg-zinc-800 hover:text-zinc-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-zinc-950'
      {...rest}
    >
      {icon}
    </button>
  );
}

export function SpreadingExtendingDemo() {
  return (
    <Card title='Live demo'>
      <div className='space-y-4'>
        <div className='flex gap-2'>
          <IconButton icon={<Copy className='h-4 w-4' />} aria-label='Copy' />
          <IconButton
            icon={<Trash2 className='h-4 w-4' />}
            aria-label='Delete'
          />
        </div>
        <CodeBlock
          code={`// Extend native button, omit 'children', and icon
type IconButtonProps = Omit<
  React.ComponentProps<'button'>,
  'children'
> & {
  icon: ReactNode;
  'aria-label': string;
};

function IconButton({ icon, ...rest }: IconButtonProps) {
  return <button {...rest}>{icon}</button>
}
`}
        />
      </div>
    </Card>
  );
}
