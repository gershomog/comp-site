type Block = { list: boolean; lines: string[] };

/** Shows plain text with paragraphs, plus bullet lists for lines that start with "- ". Never outputs raw HTML. */
export function FormattedText({ text }: { text: string }) {
  const blocks: Block[] = [];
  let current: Block | null = null;
  for (const raw of text.split(/\r?\n/)) {
    const line = raw.trim();
    if (!line) {
      current = null;
      continue;
    }
    const list = line.startsWith('- ');
    if (!current || current.list !== list) blocks.push((current = { list, lines: [] }));
    current.lines.push(list ? line.slice(2) : line);
  }
  return (
    <div className="space-y-4 whitespace-pre-line [&_ul]:list-disc [&_ul]:space-y-1.5 [&_ul]:pl-6">
      {blocks.map((block, i) =>
        block.list ? (
          <ul key={i}>
            {block.lines.map((line, j) => (
              <li key={j}>{line}</li>
            ))}
          </ul>
        ) : (
          <p key={i}>{block.lines.join('\n')}</p>
        ),
      )}
    </div>
  );
}
