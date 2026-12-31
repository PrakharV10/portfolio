type Step = { title: string; note?: string };

type FlowProps = {
  steps: Step[];
  caption?: string;
  /** Smaller type and spacing, for previews on the home page. */
  compact?: boolean;
};

/**
 * A left-to-right flow of steps that stacks top to bottom on narrow screens.
 * Drawn in HTML so it reflows and stays readable at any width.
 */
export function Flow({ steps, caption, compact = false }: FlowProps) {
  const box = compact
    ? "whitespace-nowrap rounded-md border border-line bg-white px-2 py-1"
    : "min-w-0 flex-1 rounded-lg border border-line bg-white px-3 py-3 sm:px-3.5";
  const title = compact ? "text-[11px] font-semibold leading-snug text-ink" : "text-sm font-semibold leading-snug text-ink";
  const note = compact ? "mt-0.5 text-[11px] leading-snug text-muted" : "mt-1 text-[13px] leading-snug text-muted";

  const list = (
    <ol
      className={
        compact
          ? "flex flex-col items-center gap-1 lg:flex-row lg:justify-center"
          : "flex flex-col items-stretch gap-2 md:flex-row md:items-center"
      }
    >
      {steps.map((s, i) => (
        <li key={s.title} className="contents">
          {i > 0 && (
            <span aria-hidden="true" className="flex shrink-0 items-center justify-center text-accent">
              <svg
                width={compact ? 12 : 16}
                height={compact ? 12 : 16}
                viewBox="0 0 16 16"
                className={compact ? "rotate-90 lg:rotate-0" : "rotate-90 md:rotate-0"}
                fill="none"
              >
                <path d="M2 8h11m-4-4 4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
          )}
          <div className={box}>
            <p className={title}>{s.title}</p>
            {s.note && <p className={note}>{s.note}</p>}
          </div>
        </li>
      ))}
    </ol>
  );

  if (compact) return list;

  return (
    <figure className="mt-6 rounded-xl bg-tint p-4 sm:p-5">
      {list}
      {caption && <figcaption className="mt-3 text-[13px] leading-snug text-muted">{caption}</figcaption>}
    </figure>
  );
}
