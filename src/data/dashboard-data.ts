export interface StatCardData {
  id: string;
  title: string;
  value: string;
  change: string;
  trend: "up" | "down" | "neutral";
  description: string;
}

export interface DeploymentItem {
  id: string;
  service: string;
  branch: string;
  commit: string;
  environment: "Production" | "Staging" | "Preview";
  status: "Live" | "Building" | "Failed";
  updatedAt: string;
}

export interface ResourceMetric {
  name: string;
  used: string;
  total: string;
  percent: number;
}

export const statsData: StatCardData[] = [
  {
    id: "requests",
    title: "Total Invocations",
    value: "14.82M",
    change: "+12.4%",
    trend: "up",
    description: "vs. previous 7-day period",
  },
  {
    id: "latency",
    title: "Median Latency",
    value: "22ms",
    change: "-4ms",
    trend: "up",
    description: "p95 is stable at 46ms",
  },
  {
    id: "nodes",
    title: "Edge Clusters",
    value: "32 / 32",
    change: "100%",
    trend: "neutral",
    description: "All worldwide nodes healthy",
  },
  {
    id: "uptime",
    title: "Service Reliability",
    value: "99.98%",
    change: "+0.04%",
    trend: "up",
    description: "Zero outages in past 30 days",
  },
];

export const deploymentsData: DeploymentItem[] = [
  {
    id: "dep-1",
    service: "edge-api-gateway",
    branch: "main",
    commit: "d41fa90",
    environment: "Production",
    status: "Live",
    updatedAt: "3m ago",
  },
  {
    id: "dep-2",
    service: "auth-oauth-service",
    branch: "feat/pkce-flow",
    commit: "91b8a21",
    environment: "Production",
    status: "Live",
    updatedAt: "22m ago",
  },
  {
    id: "dep-3",
    service: "payments-engine",
    branch: "fix/stripe-webhooks",
    commit: "6ef43a0",
    environment: "Staging",
    status: "Building",
    updatedAt: "45m ago",
  },
  {
    id: "dep-4",
    service: "realtime-websocket-hub",
    branch: "main",
    commit: "b802a4e",
    environment: "Production",
    status: "Live",
    updatedAt: "2h ago",
  },
  {
    id: "dep-5",
    service: "worker-telemetry-ingest",
    branch: "main",
    commit: "14a098c",
    environment: "Production",
    status: "Live",
    updatedAt: "4h ago",
  },
];

export const resourceMetrics: ResourceMetric[] = [
  {
    name: "CPU Compute",
    used: "7.6 Cores",
    total: "16 Cores",
    percent: 48,
  },
  {
    name: "Memory Footprint",
    used: "23.4 GB",
    total: "32 GB",
    percent: 73,
  },
  {
    name: "Global NVMe Storage",
    used: "182 GB",
    total: "500 GB",
    percent: 36,
  },
];
