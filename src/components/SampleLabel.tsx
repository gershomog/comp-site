/** Marks stand-in content so nobody mistakes it for the real thing. */
export function SampleLabel({ text, className = '' }: { text: string; className?: string }) {
  return (
    <span
      className={`inline-block rounded border border-amber-700/40 bg-amber-50 px-2 py-0.5 text-xs font-semibold text-amber-900 ${className}`}
    >
      {text}
    </span>
  );
}
