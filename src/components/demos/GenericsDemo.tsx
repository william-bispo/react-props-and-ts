import { Card } from '../ui/Card';
import { CodeBlock } from '../ui/CodeBlock';

function List<T>({ items, renderItem, keyExtractor }: ListProps<T>) {
  return (
    <ul className='space-y-1'>
      {items.map(item => (
        <li
          key={keyExtractor(item)}
          className='rounded bg-zinc-800/50 px-3 py-2 text-zinc-300'
        >
          {renderItem(item)}
        </li>
      ))}
    </ul>
  );
}

const FRUITS = [
  { id: 1, name: 'Apple' },
  { id: 2, name: 'Banana' },
  { id: 3, name: 'Cherry' },
];

export function GenericsDemo() {
  return (
    <Card title='Live demo'>
      <div className='space-y-4'>
        <List
          items={FRUITS}
          keyExtractor={f => f.id}
          renderItem={f => f.name}
        />
        <CodeBlock
          code={`interface ListProps<T> {
  items: T[];
  renderItem: (item: T) => ReactNode
  keyExtractor: (item: T) => string | number;
}

function List<T>({ items, renderItem, keyExtractor }: ListProps<T>) {
  return (
    <ul>
      {items.map((item) => (
        <<li key={keyExtractor(item)}>{renderItem}</li>  
      ))}
    </ul>
  )
}
`}
        />
      </div>
    </Card>
  );
}
