import type { ReactNode } from 'react';

interface CardProps {
  title?: string;
  children: ReactNode;
}

export function Card({ title, children }: CardProps) {
  return (
    <div className='rounded-lg border border-zinc-800 bg-zinc-900/50 p-4'>
      {title ? (
        <h3 className='mb-3 text-sm font-semibold uppercase tracking-wide text-zinc-400'>
          {title}
        </h3>
      ) : null}
      {children}
    </div>
  );
}
