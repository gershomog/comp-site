import type { Solution } from '@/content/services';

export function SolutionDetails({ solutions }: { solutions: Solution[] }) {
  return (
    <div className="border-t border-control/40">
      {solutions.map((solution, i) => (
        <article
          key={solution.title}
          aria-labelledby={`solution-${i}`}
          className="grid gap-x-14 gap-y-6 border-b border-control/40 py-10 lg:grid-cols-[7fr_5fr]"
        >
          <div>
            <h3 id={`solution-${i}`} className="text-2xl">
              {solution.title}
            </h3>
            <p className="mt-3 text-lg">{solution.detail}</p>
            <p className="mt-5 border-l-2 border-accent pl-4 text-ink">{solution.control}</p>
          </div>
          <div className="self-start rounded-md border border-line bg-white p-6">
            <h4 className="font-semibold text-ink">Typical uses</h4>
            <ul className="mt-3 space-y-2">
              {solution.uses.map((use) => (
                <li key={use}>{use}</li>
              ))}
            </ul>
          </div>
        </article>
      ))}
    </div>
  );
}
