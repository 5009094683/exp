import { Activity, Fingerprint, ScanLine } from "lucide-react";
import { formatDuration } from "@/demo/format";
import { showcaseRun } from "@/demo/runs";
import { checkoutIncident } from "@/demo/scenarios";

/** Two measurements, not a fictional time series. Both bars share a scale. */
function LatencyExhibit() {
  const { detectedMs, recoveredMs } = checkoutIncident;
  const scale = Math.max(detectedMs, recoveredMs);

  return (
    <figure className="report-exhibit">
      <figcaption className="flex items-center justify-between gap-2 font-mono text-[10px] tracking-wider uppercase">
        <span>Fig. A / Checkout latency</span>
        <span>p95 · ms</span>
      </figcaption>
      <dl className="mt-4 space-y-2.5">
        {[
          { label: "At alert", value: detectedMs },
          { label: "After rollback", value: recoveredMs },
        ].map(({ label, value }) => (
          <div
            key={label}
            className="grid grid-cols-[6rem_1fr_3rem] items-center gap-2 font-mono text-[11px]"
          >
            <dt>{label}</dt>
            <dd className="col-span-2 grid grid-cols-subgrid items-center">
              <span className="report-scale" aria-hidden="true">
                <span className="report-bar" style={{ width: `${(value / scale) * 100}%` }} />
              </span>
              <span className="text-right font-semibold tabular-nums">
                {value.toLocaleString("en-US")}
                <span className="sr-only"> milliseconds</span>
              </span>
            </dd>
          </div>
        ))}
      </dl>
    </figure>
  );
}

export function IncidentReport() {
  const approval = showcaseRun.steps.find((step) => step.kind === "approval")?.approval;
  const entries = [
    {
      title: "Investigation",
      detail: "The agent traces slow checkouts to an inventory deployment.",
      icon: ScanLine,
    },
    {
      title: "Human approval",
      detail: `${approval?.decidedBy ?? "The on-call engineer"} approves the rollback${approval ? ` in ${approval.channel}` : ""}.`,
      icon: Fingerprint,
    },
    {
      title: "Recovery",
      detail: `A second latency check confirms recovery: ${checkoutIncident.recoveredMs} ms.`,
      icon: Activity,
    },
  ];

  return (
    <article aria-labelledby="incident-heading" className="field-report relative min-w-0">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-current/25 pb-3 font-mono text-[10px] font-semibold tracking-[0.12em] uppercase">
        <span>Incident report / {checkoutIncident.id}</span>
        <span className="border border-current/50 px-1.5 py-0.5">Sample data</span>
      </div>
      <h2
        id="incident-heading"
        className="mt-4 font-editorial text-[clamp(2rem,4vw,2.85rem)] leading-none tracking-tight"
      >
        The checkout rollback
      </h2>
      <p className="mt-2 mb-5 font-mono text-[11px]">
        {checkoutIncident.service} · {showcaseRun.agentName}
      </p>
      <LatencyExhibit />
      <ol className="my-4">
        {entries.map(({ title, detail, icon: Icon }) => (
          <li
            key={title}
            className="grid grid-cols-[1.65rem_1fr] gap-3 border-b border-current/15 py-3 last:border-0"
          >
            <Icon className="mt-0.5 size-[19px]" strokeWidth={1.5} aria-hidden="true" />
            <div>
              <h3 className="text-[14px] leading-snug font-semibold">{title}</h3>
              <p className="mt-0.5 text-[13px] leading-snug">{detail}</p>
            </div>
          </li>
        ))}
      </ol>
      <div className="flex flex-wrap justify-between gap-2 border-t border-dashed border-current/40 pt-3 font-mono text-[10px] tracking-wide">
        <span>{showcaseRun.id}</span>
        <span>
          {showcaseRun.steps.length} steps / {formatDuration(showcaseRun.durationMs)}
        </span>
      </div>
    </article>
  );
}
