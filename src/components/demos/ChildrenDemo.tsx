import type { PanelProps } from '../../types/props';
import { Card } from '../ui/Card';
import { CodeBlock } from '../ui/CodeBlock';

function Panel({ title, children }: PanelProps) {
  return (
    <div className='rounded-lg border border-zinc-700 bg-zinc-800/30'>
      <div className='border-b border-zinc-700 px-4 py-2 font-medium text-zinc-200'>
        {title}
      </div>
      <div className='p-4 text-zinc-400'>{children}</div>
    </div>
  );
}

export function ChildrenDemo() {
  return (
    <Card title='Live demo'>
      <div className='space-y-4'>
        <Panel title='Composition example'>
          <p>
            This content is passed as{' '}
            <code className='text-zinc-300'>children</code>. You can pass any
            React nodes: text, elements, or even other components.
          </p>
        </Panel>
        <CodeBlock
          code={`interface PanelProps {
  title: string,
  children: ReactNode;
} 

function Panel({ title, children }: PanelProps) {
  return (
    <div>
      <h3>{title}</h3>
      {childre}
  </div>
  )
}
`}
        />
      </div>
    </Card>
  );
}
