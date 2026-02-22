interface CodeBlockProps {
  code: string;
}

export function CodeBlock({ code }: CodeBlockProps) {
  return (
    <pre className='overflow-x-auto rounded-md border border-zinc-700 bg-zinc-950 px-4 py-3 text-sm text-zinc-300 ring-1 ring-zinc-800/50'>
      <code>{code}</code>
    </pre>
  );
}
