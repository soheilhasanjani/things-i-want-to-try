import { useEffect, useState } from "react";
import { DashboardBaseUI } from "./pages/dashboard-base-ui";
import { DashboardUISDK } from "./pages/dashboard-ui-sdk";
import { InteractionLoggerHUD } from "./components/interaction-logger-hud";

export function App() {
  const [activeTab, setActiveTab] = useState<"base-ui" | "ui-sdk" | "side-by-side">(() => {
    if (typeof window !== "undefined" && window.location.hash) {
      if (window.location.hash === "#ui-sdk") return "ui-sdk";
      if (window.location.hash === "#side-by-side") return "side-by-side";
    }
    return "base-ui";
  });

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash;
      if (hash === "#ui-sdk") setActiveTab("ui-sdk");
      else if (hash === "#side-by-side") setActiveTab("side-by-side");
      else setActiveTab("base-ui");
    };

    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  const handleSelectTab = (tab: "base-ui" | "ui-sdk" | "side-by-side") => {
    setActiveTab(tab);
    window.location.hash = tab;
  };

  return (
    <div className="relative min-h-screen bg-neutral-100">
      {/* Page Views with in-layout switchers */}
      {activeTab === "base-ui" && (
        <DashboardBaseUI
          activeTab={activeTab}
          onSelectTab={handleSelectTab}
        />
      )}

      {activeTab === "ui-sdk" && (
        <DashboardUISDK
          activeTab={activeTab}
          onSelectTab={handleSelectTab}
        />
      )}

      {activeTab === "side-by-side" && (
        <div className="flex flex-col">
          {/* In-layout global bar for side-by-side */}
          <div className="sticky top-0 z-50 flex items-center justify-between border-b border-neutral-200 bg-white/95 px-6 py-2.5 backdrop-blur-md">
            <div className="flex items-center gap-3">
              <span className="font-bold text-neutral-900 text-sm">SphereOS Comparison</span>
              <span className="rounded bg-neutral-100 px-2 py-0.5 text-xs text-neutral-600 font-medium">
                Dual Workspace Mode
              </span>
            </div>
            <div className="flex items-center rounded-full border border-neutral-200 bg-neutral-100 p-1 text-xs">
              <button
                type="button"
                onClick={() => handleSelectTab("base-ui")}
                className="rounded-full px-3 py-1 font-medium text-neutral-600 hover:text-neutral-900"
              >
                Base UI Fullscreen
              </button>
              <button
                type="button"
                onClick={() => handleSelectTab("ui-sdk")}
                className="rounded-full px-3 py-1 font-medium text-neutral-600 hover:text-neutral-900"
              >
                UI SDK Fullscreen
              </button>
              <button
                type="button"
                onClick={() => handleSelectTab("side-by-side")}
                className="rounded-full bg-white px-3 py-1 font-bold text-neutral-900 shadow-xs"
              >
                Side by Side
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
            <div className="relative border-r border-neutral-200 shadow-sm">
              <div className="sticky top-12 z-30 flex items-center justify-between border-b border-neutral-200 bg-blue-50/90 px-4 py-2 text-xs font-semibold text-blue-900 backdrop-blur-xs">
                <span>PAGE 1: Base UI (@base-ui/react)</span>
                <span className="rounded bg-blue-100 px-2 py-0.5 text-[11px] font-mono">
                  Toolbar + Dialog + Switch + Progress
                </span>
              </div>
              <DashboardBaseUI
                activeTab={activeTab}
                onSelectTab={handleSelectTab}
                hideNavInHeader
              />
            </div>

            <div className="relative shadow-sm">
              <div className="sticky top-12 z-30 flex items-center justify-between border-b border-neutral-200 bg-emerald-50/90 px-4 py-2 text-xs font-semibold text-emerald-900 backdrop-blur-xs">
                <span>PAGE 2: UI SDK (@ui-sdk/react)</span>
                <span className="rounded bg-emerald-100 px-2 py-0.5 text-[11px] font-mono">
                  Toolbar + Dialog + Switch + Progress
                </span>
              </div>
              <DashboardUISDK
                activeTab={activeTab}
                onSelectTab={handleSelectTab}
                hideNavInHeader
              />
            </div>
          </div>
        </div>
      )}

      {/* Floating Interaction Telemetry HUD */}
      <InteractionLoggerHUD />
    </div>
  );
}

export default App;
