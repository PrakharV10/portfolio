const apps = [
  { name: "apps/patient", note: "Cascaid and SimonMed builds" },
  { name: "apps/admin", note: "Staff tools" },
];

const packageGroups = [
  { label: "Data and logic", items: ["api", "hooks", "auth", "utils"] },
  { label: "UI", items: ["ui-base", "ui-form", "ui-shared", "theme", "assets"] },
  { label: "Platform", items: ["config", "reports", "observability"] },
];

/** Two apps on top, the shared packages they both import below. */
export function MonorepoDiagram({ compact = false }: { compact?: boolean }) {
  const chip = compact
    ? "rounded border border-line bg-white px-1.5 py-0.5 font-mono text-[10px] text-ink"
    : "rounded-md border border-line bg-white px-2 py-1 font-mono text-[12px] text-ink sm:text-[13px]";

  const body = (
    <div className={`flex flex-col ${compact ? "gap-1.5" : "gap-2.5"}`}>
      <div className={`grid grid-cols-2 ${compact ? "gap-1.5" : "gap-2.5"}`}>
        {apps.map((a) => (
          <div key={a.name} className={`rounded-lg border-2 border-accent bg-white ${compact ? "px-2 py-1.5" : "px-3 py-2.5"}`}>
            <p className={`font-mono font-semibold text-ink ${compact ? "text-[11px]" : "text-[13px] sm:text-sm"}`}>{a.name}</p>
            {!compact && <p className="mt-0.5 text-[12px] leading-snug text-muted sm:text-[13px]">{a.note}</p>}
          </div>
        ))}
      </div>
      <div aria-hidden="true" className="flex justify-around text-accent">
        {[0, 1].map((i) => (
          <svg key={i} width="16" height={compact ? 12 : 18} viewBox="0 0 16 18" fill="none">
            <path d="M8 1v14m-4-4 4 4 4-4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        ))}
      </div>
      <div className={`rounded-lg border border-line bg-white ${compact ? "p-2" : "p-3 sm:p-4"}`}>
        <p className={`font-mono font-semibold text-ink ${compact ? "text-[11px]" : "text-[13px] sm:text-sm"}`}>packages/ · 12 shared</p>
        <div className={`mt-1.5 flex flex-col ${compact ? "gap-1" : "gap-2"}`}>
          {packageGroups.map((g) => (
            <div key={g.label} className="flex flex-wrap items-center gap-1.5">
              {!compact && <span className="w-full text-[12px] text-muted sm:w-28 sm:text-[13px]">{g.label}</span>}
              {g.items.map((p) => (
                <span key={p} className={chip}>
                  {p}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  if (compact) return body;

  return (
    <figure className="mt-6 rounded-xl bg-tint p-4 sm:p-5">
      {body}
      <figcaption className="mt-3 text-[13px] leading-snug text-muted">
        Both apps import the same packages, so a fix to login, API calls or UI lands in both.
      </figcaption>
    </figure>
  );
}
