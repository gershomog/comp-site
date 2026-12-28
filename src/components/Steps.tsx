export function Steps({ steps }: { steps: { title: string; text: string }[] }) {
  return (
    <ol className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
      {steps.map((step, i) => (
        <li key={step.title} className="border-t-2 border-accent pt-5">
          <span aria-hidden className="text-sm font-semibold text-accent">
            Step {i + 1}
          </span>
          <h3 className="mt-1 text-xl">{step.title}</h3>
          <p className="mt-2">{step.text}</p>
        </li>
      ))}
    </ol>
  );
}
