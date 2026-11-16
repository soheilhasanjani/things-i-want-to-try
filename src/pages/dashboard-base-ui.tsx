import { useState } from "react";
import { Button } from "@base-ui/react/button";
import { Switch } from "@base-ui/react/switch";
import { Progress } from "@base-ui/react/progress";
import { Toolbar } from "@base-ui/react/toolbar";
import { Dialog } from "@base-ui/react/dialog";
import {
  DashboardIcon,
  AnalyticsIcon,
  ProjectsIcon,
  SettingsIcon,
  BellIcon,
  ActivityIcon,
  ServerIcon,
  CpuIcon,
  ArrowUpRightIcon,
  CheckCircleIcon,
  LayersIcon,
  ZapIcon,
} from "@/components/icons";
import {
  statsData,
  deploymentsData,
  resourceMetrics,
  type DeploymentItem,
} from "@/data/dashboard-data";
import { interactionLogger } from "@/lib/interaction-logger";

interface DashboardPageProps {
  activeTab?: "base-ui" | "ui-sdk" | "side-by-side";
  onSelectTab?: (tab: "base-ui" | "ui-sdk" | "side-by-side") => void;
  hideNavInHeader?: boolean;
}

export function DashboardBaseUI({
  activeTab = "base-ui",
  onSelectTab,
  hideNavInHeader = false,
}: DashboardPageProps) {
  const [liveSync, setLiveSync] = useState(true);
  const [autoScale, setAutoScale] = useState(true);
  const [edgeCache, setEdgeCache] = useState(false);
  const [isDeployOpen, setIsDeployOpen] = useState(false);

  // Form State
  const [serviceName, setServiceName] = useState("");
  const [environment, setEnvironment] = useState<"Production" | "Staging" | "Preview">("Production");
  const [region, setRegion] = useState("us-east-1");
  const [replicas, setReplicas] = useState(3);
  const [autoRollback, setAutoRollback] = useState(true);
  const [deployments, setDeployments] = useState<DeploymentItem[]>(deploymentsData);

  const handleOpenChange = (open: boolean) => {
    setIsDeployOpen(open);
    interactionLogger.log({
      type: open ? "dialog-open" : "dialog-close",
      element: "dialog",
      label: open ? "Open 'Deploy New Service' Dialog" : "Closed 'Deploy New Service' Dialog",
      details: { library: "Base UI", open },
    });
  };

  const handleDeploySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const finalServiceName = serviceName.trim() || "unnamed-service";

    const newDep: DeploymentItem = {
      id: `dep-${Date.now()}`,
      service: finalServiceName,
      branch: "main",
      commit: Math.random().toString(16).substring(2, 9),
      environment,
      status: "Building",
      updatedAt: "Just now",
    };

    setDeployments([newDep, ...deployments]);
    interactionLogger.log({
      type: "submit",
      element: "form",
      label: `Deploy Service: ${finalServiceName}`,
      details: {
        service: finalServiceName,
        environment,
        region,
        replicas,
        autoRollback,
      },
    });

    // Reset & close
    setServiceName("");
    setIsDeployOpen(false);
  };

  return (
    <div className="relative min-h-screen bg-neutral-50/60 font-sans text-neutral-900 antialiased selection:bg-neutral-900 selection:text-white">
      {/* Top Application Header with In-Layout Switcher */}
      <header className="sticky top-0 z-40 border-b border-neutral-200/80 bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Brand & Platform */}
          <div className="flex items-center gap-3">
            <div className="flex size-9 items-center justify-center rounded-xl bg-neutral-900 text-white shadow-sm">
              <LayersIcon className="size-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-semibold tracking-tight text-neutral-950">SphereOS</span>
                <span className="rounded-md border border-blue-200 bg-blue-50 px-2 py-0.5 text-[11px] font-semibold text-blue-700">
                  Base UI
                </span>
              </div>
              <p className="text-xs text-neutral-500">Cloud Infrastructure Platform</p>
            </div>
          </div>

          {/* In-Layout Page Switcher */}
          {!hideNavInHeader && onSelectTab && (
            <div className="hidden md:flex items-center rounded-full border border-neutral-200 bg-neutral-100/80 p-1 text-xs">
              <button
                type="button"
                onClick={() => onSelectTab("base-ui")}
                className={`flex items-center gap-1.5 rounded-full px-3 py-1 font-semibold transition ${
                  activeTab === "base-ui"
                    ? "bg-white text-blue-700 shadow-xs"
                    : "text-neutral-600 hover:text-neutral-950"
                }`}
              >
                <span className="size-1.5 rounded-full bg-blue-600" />
                Base UI
              </button>
              <button
                type="button"
                onClick={() => onSelectTab("ui-sdk")}
                className={`flex items-center gap-1.5 rounded-full px-3 py-1 font-semibold transition ${
                  activeTab === "ui-sdk"
                    ? "bg-white text-emerald-700 shadow-xs"
                    : "text-neutral-600 hover:text-neutral-950"
                }`}
              >
                <span className="size-1.5 rounded-full bg-emerald-600" />
                UI SDK
              </button>
              <button
                type="button"
                onClick={() => onSelectTab("side-by-side")}
                className={`rounded-full px-3 py-1 font-medium transition ${
                  activeTab === "side-by-side"
                    ? "bg-white text-neutral-950 shadow-xs font-semibold"
                    : "text-neutral-500 hover:text-neutral-900"
                }`}
              >
                Side by Side
              </button>
            </div>
          )}

          {/* Right Header Utilities */}
          <div className="flex items-center gap-4">
            {/* Live Sync Switch Primitive */}
            <div className="hidden items-center gap-2.5 rounded-full border border-neutral-200 bg-neutral-100/60 px-3 py-1 sm:flex">
              <span className="flex items-center gap-1.5 text-xs font-medium text-neutral-600">
                <span
                  className={`size-2 rounded-full ${
                    liveSync ? "bg-emerald-500 animate-pulse" : "bg-neutral-400"
                  }`}
                />
                Live Sync
              </span>
              <Switch.Root
                checked={liveSync}
                onCheckedChange={setLiveSync}
                aria-label="Toggle Live Sync"
                className="relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-full border-2 border-transparent bg-neutral-300 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 data-[checked]:bg-neutral-900"
              >
                <Switch.Thumb className="pointer-events-none inline-block size-4 rounded-full bg-white shadow-sm transition-transform duration-200 data-[checked]:translate-x-4" />
              </Switch.Root>
            </div>

            {/* Notification Button */}
            <Button
              aria-label="Notifications"
              className="relative inline-flex size-9 items-center justify-center rounded-lg border border-neutral-200 bg-white text-neutral-600 shadow-sm transition hover:bg-neutral-50 hover:text-neutral-900"
            >
              <BellIcon className="size-4" />
              <span className="absolute top-1.5 right-1.5 size-2 rounded-full bg-blue-600 ring-2 ring-white" />
            </Button>

            {/* User Profile Avatar */}
            <div className="flex size-9 items-center justify-center rounded-lg bg-neutral-900 text-xs font-semibold text-white shadow-sm">
              SH
            </div>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="mx-auto max-w-7xl px-4 py-8 pb-32 sm:px-6 lg:px-8">
        {/* Page Title & Action Bar with Dialog Trigger */}
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-2xl font-bold tracking-tight text-neutral-950 sm:text-3xl">
                Infrastructure Overview
              </h1>
              <span className="inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-xs font-medium text-emerald-700">
                <span className="size-1.5 rounded-full bg-emerald-500" />
                All Systems Normal
              </span>
            </div>
            <p className="mt-1 text-sm text-neutral-500">
              Real-time metrics, system health, and production deployment pipelines.
            </p>
          </div>

          <div className="flex items-center gap-2.5">
            <Button className="inline-flex items-center gap-2 rounded-lg border border-neutral-200 bg-white px-4 py-2 text-xs font-medium text-neutral-700 shadow-sm transition hover:bg-neutral-50 hover:text-neutral-900 active:scale-[0.98]">
              <ActivityIcon className="size-4" />
              Export Telemetry
            </Button>

            {/* Base UI Dialog Primitive */}
            <Dialog.Root open={isDeployOpen} onOpenChange={handleOpenChange}>
              <Dialog.Trigger
                className="inline-flex items-center gap-2 rounded-lg bg-neutral-900 px-4 py-2 text-xs font-medium text-white shadow-sm transition hover:bg-neutral-800 active:scale-[0.98]"
              >
                <ZapIcon className="size-4" />
                Deploy Service
              </Dialog.Trigger>

              <Dialog.Portal>
                <Dialog.Backdrop className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs transition-opacity duration-200" />
                <Dialog.Popup className="fixed top-1/2 left-1/2 z-50 w-[92vw] max-w-lg -translate-x-1/2 -translate-y-1/2 rounded-2xl border border-neutral-200 bg-white p-6 shadow-2xl transition-all duration-200">
                  <div className="flex items-center justify-between border-b border-neutral-100 pb-3">
                    <div>
                      <Dialog.Title className="text-lg font-bold text-neutral-950">
                        Deploy New Service
                      </Dialog.Title>
                      <Dialog.Description className="mt-0.5 text-xs text-neutral-500">
                        Fill in service specifications and select deployment tier.
                      </Dialog.Description>
                    </div>
                    <Dialog.Close
                      aria-label="Close dialog"
                      className="rounded-lg p-1.5 text-neutral-400 hover:bg-neutral-100 hover:text-neutral-900 transition"
                    >
                      ✕
                    </Dialog.Close>
                  </div>

                  {/* Dialog Form */}
                  <form onSubmit={handleDeploySubmit} className="mt-4 space-y-4 text-xs">
                    <div>
                      <label htmlFor="base-service-name" className="block font-medium text-neutral-700 mb-1">
                        Service Identifier
                      </label>
                      <input
                        id="base-service-name"
                        name="serviceName"
                        type="text"
                        placeholder="e.g. payment-gateway-service"
                        required
                        value={serviceName}
                        onChange={(e) => setServiceName(e.target.value)}
                        className="w-full rounded-lg border border-neutral-200 bg-white px-3 py-2 text-xs text-neutral-900 placeholder:text-neutral-400 focus:border-neutral-900 focus:outline-none focus:ring-1 focus:ring-neutral-900 transition"
                      />
                    </div>

                    <div>
                      <label className="block font-medium text-neutral-700 mb-1.5">
                        Target Environment
                      </label>
                      <div className="grid grid-cols-3 gap-2">
                        {(["Production", "Staging", "Preview"] as const).map((env) => (
                          <button
                            key={env}
                            type="button"
                            onClick={() => setEnvironment(env)}
                            className={`rounded-lg border px-3 py-2 text-center text-xs font-medium transition ${
                              environment === env
                                ? "border-neutral-900 bg-neutral-900 text-white shadow-xs"
                                : "border-neutral-200 bg-neutral-50 text-neutral-600 hover:bg-neutral-100"
                            }`}
                          >
                            {env}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label htmlFor="base-region" className="block font-medium text-neutral-700 mb-1">
                          Primary Region
                        </label>
                        <select
                          id="base-region"
                          name="region"
                          value={region}
                          onChange={(e) => setRegion(e.target.value)}
                          className="w-full rounded-lg border border-neutral-200 bg-white px-3 py-2 text-xs text-neutral-900 focus:border-neutral-900 focus:outline-none focus:ring-1 focus:ring-neutral-900 transition"
                        >
                          <option value="us-east-1">US East (N. Virginia)</option>
                          <option value="us-west-2">US West (Oregon)</option>
                          <option value="eu-central-1">Europe (Frankfurt)</option>
                          <option value="ap-northeast-1">Asia (Tokyo)</option>
                        </select>
                      </div>

                      <div>
                        <label htmlFor="base-replicas" className="block font-medium text-neutral-700 mb-1">
                          Instance Replicas
                        </label>
                        <input
                          id="base-replicas"
                          name="replicas"
                          type="number"
                          min="1"
                          max="20"
                          value={replicas}
                          onChange={(e) => setReplicas(Number(e.target.value))}
                          className="w-full rounded-lg border border-neutral-200 bg-white px-3 py-2 text-xs text-neutral-900 focus:border-neutral-900 focus:outline-none focus:ring-1 focus:ring-neutral-900 transition"
                        />
                      </div>
                    </div>

                    <div className="flex items-center justify-between rounded-lg border border-neutral-100 bg-neutral-50/80 p-3">
                      <div>
                        <span className="font-medium text-neutral-800">Auto-Rollback on Crash</span>
                        <p className="text-[11px] text-neutral-500">
                          Revert instantly if initial health checks fail within 90s
                        </p>
                      </div>
                      <input
                        type="checkbox"
                        name="autoRollback"
                        checked={autoRollback}
                        onChange={(e) => setAutoRollback(e.target.checked)}
                        className="size-4 rounded border-neutral-300 text-neutral-900 focus:ring-neutral-900"
                      />
                    </div>

                    <div className="mt-6 flex items-center justify-end gap-2 border-t border-neutral-100 pt-4">
                      <Dialog.Close
                        type="button"
                        className="rounded-lg border border-neutral-200 bg-white px-4 py-2 text-xs font-medium text-neutral-700 hover:bg-neutral-50 hover:text-neutral-900 transition"
                      >
                        Cancel
                      </Dialog.Close>
                      <button
                        type="submit"
                        className="rounded-lg bg-neutral-900 px-4 py-2 text-xs font-medium text-white shadow-sm hover:bg-neutral-800 active:scale-95 transition"
                      >
                        Deploy Service
                      </button>
                    </div>
                  </form>
                </Dialog.Popup>
              </Dialog.Portal>
            </Dialog.Root>
          </div>
        </div>

        {/* 4 Overview Stat Cards */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {statsData.map((stat) => (
            <div
              key={stat.id}
              className="rounded-2xl border border-neutral-200/80 bg-white p-5 shadow-xs transition hover:shadow-md hover:shadow-neutral-900/5"
            >
              <div className="flex items-center justify-between text-neutral-500">
                <span className="text-xs font-medium uppercase tracking-wider text-neutral-500">
                  {stat.title}
                </span>
                <span
                  className={`inline-flex items-center gap-0.5 text-xs font-semibold ${
                    stat.trend === "up" ? "text-emerald-600" : "text-neutral-600"
                  }`}
                >
                  {stat.change}
                  <ArrowUpRightIcon className="size-3.5" />
                </span>
              </div>
              <div className="mt-3 text-2xl font-bold tracking-tight text-neutral-950">
                {stat.value}
              </div>
              <p className="mt-1 text-xs text-neutral-500">{stat.description}</p>
            </div>
          ))}
        </div>

        {/* 2-Column Dashboard Grid */}
        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-3">
          {/* Left Column (2 cols): Deployments Table */}
          <div className="rounded-2xl border border-neutral-200/80 bg-white p-6 shadow-xs lg:col-span-2">
            <div className="flex items-center justify-between border-b border-neutral-100 pb-4">
              <div>
                <h2 className="text-base font-semibold text-neutral-950">Recent Deployments</h2>
                <p className="text-xs text-neutral-500">Active pipelines across production clusters</p>
              </div>
              <span className="text-xs font-medium text-neutral-500">
                {deployments.length} Services Tracked
              </span>
            </div>

            <div className="mt-4 overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-neutral-100 text-neutral-400">
                    <th className="pb-3 font-medium">SERVICE</th>
                    <th className="pb-3 font-medium">COMMIT / BRANCH</th>
                    <th className="pb-3 font-medium">ENV</th>
                    <th className="pb-3 font-medium">STATUS</th>
                    <th className="pb-3 text-right font-medium">UPDATED</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-100">
                  {deployments.map((item) => (
                    <tr key={item.id} className="group transition hover:bg-neutral-50/60">
                      <td className="py-3.5 font-medium text-neutral-900">
                        <div className="flex items-center gap-2">
                          <ServerIcon className="size-4 text-neutral-400 group-hover:text-neutral-600" />
                          <span>{item.service}</span>
                        </div>
                      </td>
                      <td className="py-3.5 text-neutral-600">
                        <span className="font-mono text-[11px] text-neutral-800">{item.commit}</span>
                        <span className="ml-1 text-neutral-400">({item.branch})</span>
                      </td>
                      <td className="py-3.5">
                        <span className="rounded-md border border-neutral-200 bg-neutral-50 px-2 py-0.5 text-[11px] font-medium text-neutral-700">
                          {item.environment}
                        </span>
                      </td>
                      <td className="py-3.5">
                        {item.status === "Live" ? (
                          <span className="inline-flex items-center gap-1.5 font-medium text-emerald-600">
                            <CheckCircleIcon className="size-3.5" />
                            Live
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1.5 font-medium text-amber-600">
                            <span className="size-1.5 animate-ping rounded-full bg-amber-500" />
                            Building
                          </span>
                        )}
                      </td>
                      <td className="py-3.5 text-right text-neutral-400">{item.updatedAt}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Right Column (1 col): Resource Usage & Feature Toggles */}
          <div className="flex flex-col gap-6">
            {/* Cluster Resources Card */}
            <div className="rounded-2xl border border-neutral-200/80 bg-white p-6 shadow-xs">
              <div className="flex items-center justify-between border-b border-neutral-100 pb-4">
                <div>
                  <h2 className="text-base font-semibold text-neutral-950">Cluster Allocation</h2>
                  <p className="text-xs text-neutral-500">Live compute usage</p>
                </div>
                <CpuIcon className="size-4 text-neutral-400" />
              </div>

              <div className="mt-5 space-y-4">
                {resourceMetrics.map((res) => (
                  <div key={res.name} className="space-y-1.5">
                    <div className="flex justify-between text-xs font-medium">
                      <span className="text-neutral-700">{res.name}</span>
                      <span className="text-neutral-500">
                        {res.used} <span className="text-neutral-400">/ {res.total}</span>
                      </span>
                    </div>

                    {/* Base UI Progress Primitive */}
                    <Progress.Root value={res.percent} className="w-full">
                      <Progress.Track className="h-2 w-full overflow-hidden rounded-full bg-neutral-100">
                        <Progress.Indicator
                          className="h-full rounded-full bg-neutral-900 transition-all duration-300"
                          style={{ width: `${res.percent}%` }}
                        />
                      </Progress.Track>
                    </Progress.Root>
                  </div>
                ))}
              </div>
            </div>

            {/* Platform Controls Card */}
            <div className="rounded-2xl border border-neutral-200/80 bg-white p-6 shadow-xs">
              <h2 className="text-base font-semibold text-neutral-950">Edge Policies</h2>
              <p className="text-xs text-neutral-500">Dynamic routing & infrastructure controls</p>

              <div className="mt-5 space-y-4">
                {/* Switch 1: Auto Scaling */}
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-xs font-medium text-neutral-800">Auto-Scaling Trigger</div>
                    <div className="text-[11px] text-neutral-400">Automatic pod replication on spike</div>
                  </div>
                  <Switch.Root
                    checked={autoScale}
                    onCheckedChange={setAutoScale}
                    aria-label="Toggle Auto-Scaling"
                    className="relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-full border-2 border-transparent bg-neutral-300 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 data-[checked]:bg-neutral-900"
                  >
                    <Switch.Thumb className="pointer-events-none inline-block size-4 rounded-full bg-white shadow-sm transition-transform duration-200 data-[checked]:translate-x-4" />
                  </Switch.Root>
                </div>

                <div className="h-px bg-neutral-100" />

                {/* Switch 2: Edge Caching */}
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-xs font-medium text-neutral-800">Global Edge Caching</div>
                    <div className="text-[11px] text-neutral-400">Cache static responses at CDN tier</div>
                  </div>
                  <Switch.Root
                    checked={edgeCache}
                    onCheckedChange={setEdgeCache}
                    aria-label="Toggle Edge Caching"
                    className="relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-full border-2 border-transparent bg-neutral-300 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 data-[checked]:bg-neutral-900"
                  >
                    <Switch.Thumb className="pointer-events-none inline-block size-4 rounded-full bg-white shadow-sm transition-transform duration-200 data-[checked]:translate-x-4" />
                  </Switch.Root>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Floating Center-Bottom Navigation Bar (Base UI Toolbar Primitive) */}
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50">
        <Toolbar.Root
          aria-label="Floating Navigation Menu"
          className="flex items-center gap-1 rounded-full border border-neutral-200/90 bg-white/95 p-1.5 shadow-xl shadow-neutral-950/10 backdrop-blur-md ring-1 ring-black/5"
        >
          {/* Route 1: Dashboard (Active, Enabled) */}
          <Toolbar.Button
            aria-current="page"
            className="flex items-center gap-2 rounded-full bg-neutral-900 px-4 py-2 text-xs font-semibold text-white shadow-xs transition hover:bg-neutral-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900"
          >
            <DashboardIcon className="size-4" />
            <span>Dashboard</span>
          </Toolbar.Button>

          {/* Route 2: Analytics (Disabled) */}
          <Toolbar.Button
            disabled
            className="flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium text-neutral-400 opacity-50 cursor-not-allowed select-none transition"
          >
            <AnalyticsIcon className="size-4" />
            <span>Analytics</span>
          </Toolbar.Button>

          {/* Route 3: Projects (Disabled) */}
          <Toolbar.Button
            disabled
            className="flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium text-neutral-400 opacity-50 cursor-not-allowed select-none transition"
          >
            <ProjectsIcon className="size-4" />
            <span>Projects</span>
          </Toolbar.Button>

          {/* Route 4: Settings (Disabled) */}
          <Toolbar.Button
            disabled
            className="flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium text-neutral-400 opacity-50 cursor-not-allowed select-none transition"
          >
            <SettingsIcon className="size-4" />
            <span>Settings</span>
          </Toolbar.Button>
        </Toolbar.Root>
      </div>
    </div>
  );
}
