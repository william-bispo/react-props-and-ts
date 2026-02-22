import type { ReactNode } from 'react';

interface SectionProps {
  title: string;
  description: string;
  icon?: ReactNode;
  children: ReactNode;
}

export function Section({ title, description, icon, children }: SectionProps) {
  return (
    <section className='space-y-4'>
      <div className='flex items-center gap-2'>
        {icon}
        <h1 className='text-xl font-semibold text-zinc-100'>{title}</h1>
      </div>
      <p className='text-zinc-400'>{description}</p>
      {children}
    </section>
  );
}
