import { useEffect, useState } from "react";
import {
  interactionLogger,
  type LoggedInteraction,
  type InteractionEventType,
} from "@/lib/interaction-logger";

export function InteractionLoggerHUD() {
  const [logs, setLogs] = useState<LoggedInteraction[]>(() => {
    interactionLogger.init();
    return interactionLogger.getLogs();
  });
  const [isOpen, setIsOpen] = useState(false);
  const [filter, setFilter] = useState<string>("all");

  useEffect(() => {
    const unsubscribe = interactionLogger.subscribe(() => {
      setLogs(interactionLogger.getLogs());
    });

    return () => unsubscribe();
  }, []);

  const filteredLogs = logs.filter((log) => {
    if (log.id === "cleared") return false;
    if (filter === "all") return true;
    return log.type === filter;
  });

  const getBadgeColor = (type: InteractionEventType) => {
    switch (type) {
      case "click":
        return "bg-blue-100 text-blue-800 border-blue-200";
      case "focus":
        return "bg-purple-100 text-purple-800 border-purple-200";
      case "change":
      case "input":
        return "bg-amber-100 text-amber-800 border-amber-200";
      case "submit":
        return "bg-emerald-100 text-emerald-800 border-emerald-200";
      case "dialog-open":
      case "dialog-close":
        return "bg-cyan-100 text-cyan-800 border-cyan-200";
      default:
        return "bg-neutral-100 text-neutral-800 border-neutral-200";
    }
  };

  return (
    <div data-logger-hud className="fixed bottom-4 right-4 z-50 font-sans text-xs">
      {!isOpen ? (
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          className="flex items-center gap-2 rounded-full border border-neutral-200 bg-white/95 px-3.5 py-2 shadow-lg shadow-neutral-900/10 backdrop-blur-md transition hover:bg-neutral-50 hover:shadow-xl active:scale-95"
        >
          <span className="flex size-2 rounded-full bg-emerald-500 animate-pulse" />
          <span className="font-semibold text-neutral-800">Event Logger</span>
          <span className="rounded-full bg-neutral-900 px-2 py-0.5 text-[10px] font-bold text-white">
            {logs.length}
          </span>
        </button>
      ) : (
        <div className="flex h-96 w-80 sm:w-96 flex-col rounded-2xl border border-neutral-200/90 bg-white shadow-2xl shadow-neutral-900/20 backdrop-blur-md">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-neutral-100 px-4 py-3">
            <div className="flex items-center gap-2">
              <span className="size-2 rounded-full bg-emerald-500 animate-pulse" />
              <h3 className="font-semibold text-neutral-900">Interaction Telemetry</h3>
              <span className="text-[11px] text-neutral-400">({logs.length})</span>
            </div>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => interactionLogger.clear()}
                className="rounded px-2 py-1 text-[11px] font-medium text-neutral-500 hover:bg-neutral-100 hover:text-neutral-900"
              >
                Clear
              </button>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="rounded p-1 text-neutral-400 hover:bg-neutral-100 hover:text-neutral-900"
              >
                ✕
              </button>
            </div>
          </div>

          {/* Filter Pills */}
          <div className="flex gap-1 overflow-x-auto border-b border-neutral-100 px-3 py-2 bg-neutral-50/50">
            {["all", "click", "focus", "change", "submit"].map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setFilter(f)}
                className={`rounded-full px-2.5 py-0.5 text-[10px] font-medium transition ${
                  filter === f
                    ? "bg-neutral-900 text-white"
                    : "bg-white text-neutral-600 border border-neutral-200 hover:bg-neutral-100"
                }`}
              >
                {f.toUpperCase()}
              </button>
            ))}
          </div>

          {/* Log Stream */}
          <div className="flex-1 overflow-y-auto p-3 space-y-2 font-mono text-[11px]">
            {filteredLogs.length === 0 ? (
              <div className="flex h-full flex-col items-center justify-center text-center text-neutral-400">
                <p>No events recorded yet.</p>
                <p className="mt-1 text-[10px]">
                  Click elements, focus inputs, or submit the dialog.
                </p>
              </div>
            ) : (
              filteredLogs.map((log) => (
                <div
                  key={log.id}
                  className="rounded-lg border border-neutral-100 bg-neutral-50/80 p-2 transition hover:bg-white hover:border-neutral-200"
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={`rounded px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wider border ${getBadgeColor(
                        log.type
                      )}`}
                    >
                      {log.type}
                    </span>
                    <span className="text-[10px] text-neutral-400">{log.timestamp}</span>
                  </div>
                  <div className="mt-1.5 font-sans font-medium text-neutral-800 break-words">
                    {log.label}
                  </div>
                  {log.value !== undefined && (
                    <div className="mt-1 rounded bg-neutral-100 px-1.5 py-0.5 text-[10px] text-neutral-600">
                      value: &quot;{log.value}&quot;
                    </div>
                  )}
                  {log.details && Object.keys(log.details).length > 0 && (
                    <div className="mt-1 text-[10px] text-neutral-400">
                      {JSON.stringify(log.details)}
                    </div>
                  )}
                </div>
              ))
            )}
          </div>

          {/* Footer note mentioning recommended packages */}
          <div className="border-t border-neutral-100 bg-neutral-50 px-3 py-2 text-[10px] text-neutral-500">
            Recommended packages:{" "}
            <span className="font-semibold text-neutral-700">posthog-js</span>,{" "}
            <span className="font-semibold text-neutral-700">@datadog/browser-rum</span>, or{" "}
            <span className="font-semibold text-neutral-700">@openpanel/web</span>
          </div>
        </div>
      )}
    </div>
  );
}
