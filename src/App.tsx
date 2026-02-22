import {
  BookOpen,
  Box,
  Code,
  Copy,
  Layers,
  MousePointer,
  Sparkles,
} from 'lucide-react';
import { Section } from './components/ui/Section';
import { BasicPropsDemo } from './components/demos/BasicPropsDemo';
import { OptionalDefaultsDemo } from './components/demos/OptionalDefaultsDemos';
import { ChildrenDemo } from './components/demos/ChildrenDemo';
import { VariantPropsDemo } from './components/demos/VariantPropsDemo';
import { EventHandlersDemo } from './components/demos/EventHandlersDemo';
import { SpreadingExtendingDemo } from './components/demos/SpreadingExtendingDemo';
import { GenericsDemo } from './components/demos/GenericsDemo';

export function App() {
  return (
    <div className='min-h-screen bg-zinc-950'>
      <header className='border-b border-zinc-800 bg-zinc-900/50 px-6 py-8'>
        <div className='mx-auto max-w-3xl'>
          <h1 className='flex items-center gap-2 text-3xl font-bold tracking-tight text-zinc-100'>
            <BookOpen className='h-8 w-8 text-blue-500' />
            React Props
          </h1>
          <p className='mt-2 text-zinc-400'>
            Learn props and their variations with TypeScript - required,
            optional, children, variants, event handlers, and spreading.
          </p>
        </div>
      </header>

      <main className='mx-auto max-w-3xl space-y-12 px-6 py-10'>
        <Section
          title='Basic props'
          description='Required props with primitive types: string, number, boolean. Define them with an interface.'
          icon={<Sparkles className='h-5 w-5 text-amber-500' />}
        >
          <BasicPropsDemo />
        </Section>

        <Section
          title='Optional & default props'
          description='Use option (?) and default parameters so callers can omit props or override defaults.'
          icon={<Box className='h-5 w-5 text-emerald-500' />}
        >
          <OptionalDefaultsDemo />
        </Section>

        <Section
          title='Children & composition'
          description='The children prop (ReactNode) lets you pass arbitrary content and build composable UIs.'
          icon={<Box className='h-5 w-5 text-cyan-500' />}
        >
          <ChildrenDemo />
        </Section>

        <Section
          title='Variant props'
          description="Union types (e.g 'primary' | 'secondary') give type-safe variants; use clsx for conditional styles."
          icon={<Code className='h-5 w-5 text-violet-500' />}
        >
          <VariantPropsDemo />
        </Section>

        <Section
          title='Event handlers'
          description='Pass typed callbacks as props: (value: number) => void. Use optional chanining when calling them.'
          icon={<MousePointer className='h-5 w-5 text-rose-500' />}
        >
          <EventHandlersDemo />
        </Section>

        <Section
          title='Spreading & extending'
          description="Extend native elements with ComponentProps<'button'>, Omit, and ...rest to forward props."
          icon={<Copy className='h-5 w-5 text-blue-500' />}
        >
          <SpreadingExtendingDemo />
        </Section>

        <Section
          title='Generics'
          description='Generic components ike List<T> accept type parameters for reusable, type-safe props.'
          icon={<Layers className='h-5 w-5 text-amber-500' />}
        >
          <GenericsDemo />
        </Section>
      </main>
    </div>
  );
}
