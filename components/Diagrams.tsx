type Node = { label: string; sub?: string; hot?: boolean };

function Flow({ nodes, title }: { nodes: Node[]; title: string }) {
  return (
    <div>
      <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.14em] text-muted">{title}</p>
      <ol className="flex flex-col gap-2 md:flex-row md:items-stretch md:gap-0">
        {nodes.map((n, i) => (
          <li key={n.label} className="flex flex-col md:flex-1 md:flex-row md:items-center">
            <div
              className={`flex-1 rounded-lg border px-3 py-2.5 ${
                n.hot ? "border-accent bg-accent-soft" : "border-line bg-card"
              }`}
            >
              <div className="text-sm font-medium leading-tight">{n.label}</div>
              {n.sub && <div className="mt-0.5 font-mono text-[11px] text-muted">{n.sub}</div>}
            </div>
            {i < nodes.length - 1 && (
              <span aria-hidden className="mx-auto py-0.5 text-muted md:mx-1.5 md:py-0">
                <span className="md:hidden">↓</span>
                <span className="hidden md:inline">→</span>
              </span>
            )}
          </li>
        ))}
      </ol>
    </div>
  );
}

export default function Diagram({ kind }: { kind: "gym" | "jobs" | "agri" }) {
  if (kind === "jobs")
    return (
      <div className="space-y-6">
        <Flow
          title="As-is · manual, every day"
          nodes={[
            { label: "Visit each portal" },
            { label: "Read & judge fit" },
            { label: "Copy to sheet" },
            { label: "Dedupe by eye" },
            { label: "Remember to follow up" },
          ]}
        />
        <Flow
          title="To-be · automated pipeline"
          nodes={[
            { label: "Extract", sub: "multi-source" },
            { label: "Filter", sub: "relevance rules" },
            { label: "Validate", sub: "+ exception path", hot: true },
            { label: "Store", sub: "Excel" },
            { label: "Notify", sub: "Gmail report" },
          ]}
        />
      </div>
    );
  if (kind === "gym")
    return (
      <div className="space-y-6">
        <Flow
          title="Workout pipeline"
          nodes={[
            { label: "Webcam", sub: "640×480" },
            { label: "Pose landmarks", sub: "MediaPipe · conf ≥ 0.5", hot: true },
            { label: "Joint angles" },
            { label: "Stage detection", sub: "up / down" },
            { label: "Reps + form score", sub: "0–100" },
          ]}
        />
        <Flow
          title="Nutrition pipeline"
          nodes={[
            { label: "Food photo" },
            { label: "YOLO detection", sub: "label + confidence", hot: true },
            { label: "Dataset match", sub: "CSV lookup" },
            { label: "Macros", sub: "kcal · P · C · F" },
          ]}
        />
      </div>
    );
  return (
    <Flow
      title="System architecture"
      nodes={[
        { label: "Operator", sub: "remote control" },
        { label: "Arduino Uno R3", sub: "embedded C", hot: true },
        { label: "4-DOF arm", sub: "servos · 180 cm reach" },
        { label: "Wheeled base", sub: "uneven terrain" },
      ]}
    />
  );
}
