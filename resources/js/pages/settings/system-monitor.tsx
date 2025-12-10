import React, { useEffect, useMemo, useState } from "react";
import { Head, usePage } from "@inertiajs/react";
import AppLayout from "@/layouts/app-layout";
import { Header } from "@/components/header";
import { PageProps } from "@/types";
import {
    Card,
    CardHeader,
    CardTitle,
    CardDescription,
    CardContent,
} from "@/components/ui/card";

import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    Tooltip,
    ResponsiveContainer,
    CartesianGrid,
} from "recharts";
import axios from "axios";
import { Activity, HardDrive, MemoryStick, Network } from "lucide-react";

/**
 * Types
 */
interface MetricSnapshot {
    timestamp: string; // ISO string
    load1: number | null;
    cpu_count: number | null;
    memory: {
        total: number | null; // bytes
        available: number | null; // bytes
        used: number | null; // bytes
        used_percent: number | null;
    };
    disk: {
        total: number | null; // bytes
        free: number | null; // bytes
        used: number | null; // bytes
        used_percent: number | null;
    };
    processes: number | null;
    uptime: string | null; // e.g., "up 2 days, 19 hours"
    network: Record<string, { rx_bytes: number; tx_bytes: number }>; // raw counters
    server?: {
        hostname?: string;
        os?: string;
        kernel?: string;
        loadAverage?: [number, number, number];
    };
}

interface ServerInfo {
    hostname?: string;
    os?: string;
    kernel?: string;
    uptime?: string | null;
    loadAverage?: [number, number, number];
    processes?: number | null;
}

interface Props extends PageProps {
    // Optional SSR bootstrap (can be empty). Client will continue polling.
    initialMetrics?: MetricSnapshot | null;
    serverInfo?: ServerInfo;
}

/**
 * Utils
 */
const bytes = (n?: number | null) => (n ?? 0);
const toGB = (n?: number | null) => (bytes(n) / (1024 ** 3));
const fmtGB = (n?: number | null) => `${toGB(n).toFixed(2)} GB`;
const pct = (n?: number | null) => (n ?? 0);
const fmtNumber = (n?: number | null) => (n ?? 0).toLocaleString();

function usePolling(url: string, intervalMs = 5000, enabled = true) {
    const [data, setData] = useState<MetricSnapshot | null>(null);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        let mounted = true;
        let timer: number | undefined;

        const fetcher = async () => {
            try {
                const res = await axios.get(url, {
                    headers: { Accept: "application/json" },
                });
                if (!mounted) return;
                setData(res.data);
                setError(null);
                setLoading(false);
            } catch (e: any) {
                if (!mounted) return;
                setError(e?.message ?? "Gagal memuat data");
                setLoading(false);
            }
        };

        if (enabled) {
            fetcher();
            timer = window.setInterval(fetcher, intervalMs);
        }

        return () => {
            mounted = false;
            if (timer) window.clearInterval(timer);
        };
    }, [url, intervalMs, enabled]);

    return { data, loading, error } as const;
}

// Convert ring buffer
function pushHistory<T>(arr: T[], item: T, max = 60): T[] {
    const next = [...arr, item];
    if (next.length > max) next.shift();
    return next;
}

export default function SystemMonitor() {
    const { serverInfo, initialMetrics } = usePage<Props>().props;

    const { data: live, loading, error } = usePolling("/api/v1/server-stats", 5000, true);
    const latest = live ?? initialMetrics ?? null;
    const server = latest?.server ?? serverInfo;
    // Build histories in component state
    const [cpuHistory, setCpuHistory] = useState<{ ts: string; value: number }[]>([]);
    const [memHistory, setMemHistory] = useState<{ ts: string; value: number }[]>([]);

    useEffect(() => {
        if (!latest?.timestamp) return;
        const cpuVal = Math.min(100, Math.max(0, (latest.load1 ?? 0) / Math.max(latest.cpu_count ?? 1, 1) * 100));
        const memVal = latest.memory.used_percent ?? 0;
        setCpuHistory((prev) => pushHistory(prev, { ts: latest.timestamp, value: Number(cpuVal.toFixed(1)) }, 60));
        setMemHistory((prev) => pushHistory(prev, { ts: latest.timestamp, value: Number(memVal.toFixed(1)) }, 60));
    }, [latest?.timestamp]);

    const cpuPercent = useMemo(() => {
        if (!latest) return 0;
        return Math.min(100, Math.max(0, (latest.load1 ?? 0) / Math.max(latest.cpu_count ?? 1, 1) * 100));
    }, [latest]);

    const memPercent = pct(latest?.memory.used_percent);
    const diskPercent = pct(latest?.disk.used_percent);

    // Network instantaneous (approx.) — compute from last two points in histories via local cache in ref
    const [netPrev, setNetPrev] = useState<{ ts?: string; rx: number; tx: number }>({ rx: 0, tx: 0 });
    const [netSpeed, setNetSpeed] = useState<{ rxBps: number; txBps: number }>({ rxBps: 0, txBps: 0 });

    useEffect(() => {
        if (!latest) return;
        const iface = Object.keys(latest.network || {}).find((k) => !k.startsWith("lo"));
        if (!iface) return;
        const now = latest.timestamp;
        const rx = latest.network[iface]?.rx_bytes ?? 0;
        const tx = latest.network[iface]?.tx_bytes ?? 0;

        if (netPrev.ts && netPrev.ts !== now) {
            const dt = (new Date(now).getTime() - new Date(netPrev.ts).getTime()) / 1000;
            if (dt > 0) {
                setNetSpeed({ rxBps: Math.max(0, (rx - netPrev.rx) / dt), txBps: Math.max(0, (tx - netPrev.tx) / dt) });
            }
        }
        setNetPrev({ ts: now, rx, tx });
    }, [latest?.timestamp]);

    const fmtBps = (n: number) => {
        if (n >= 1024 ** 3) return `${(n / 1024 ** 3).toFixed(2)} GB/s`;
        if (n >= 1024 ** 2) return `${(n / 1024 ** 2).toFixed(2)} MB/s`;
        if (n >= 1024) return `${(n / 1024).toFixed(2)} KB/s`;
        return `${n.toFixed(0)} B/s`;
    };

    return (
        <>
        <Head title="System Monitor" />
        <div className="w-full">
            <Header title="System Monitor" subtitle="Real-time monitoring dashboard untuk server performance" />

            <div className="p-6 space-y-6">
                {/* Top metrics cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
                    <StatCard
                        icon={<Activity className="w-5 h-5" />}
                        title="CPU Usage"
                        value={`${cpuPercent.toFixed(1)}%`}
                        subtitle={`Cores: ${latest?.cpu_count ?? "-"} | Load: ${latest?.load1?.toFixed(2) ?? "-"}`}
                        progress={cpuPercent}
                        loading={loading}
                        error={!!error}
                    />

                    <StatCard
                        icon={<MemoryStick className="w-5 h-5" />}
                        title="Memory Usage"
                        value={`${memPercent.toFixed(1)}%`}
                        subtitle={`Used: ${fmtGB(latest?.memory.used)} / ${fmtGB(latest?.memory.total)}`}
                        progress={memPercent}
                        loading={loading}
                        error={!!error}
                    />

                    <StatCard
                        icon={<HardDrive className="w-5 h-5" />}
                        title="Disk Usage"
                        value={`${diskPercent.toFixed(1)}%`}
                        subtitle={`Used: ${fmtGB(latest?.disk.used)} / ${fmtGB(latest?.disk.total)}`}
                        progress={diskPercent}
                        loading={loading}
                        error={!!error}
                    />

                    <StatCard
                        icon={<Network className="w-5 h-5" />}
                        title="Network"
                        value={`${fmtBps(netSpeed.rxBps)} ↓ | ${fmtBps(netSpeed.txBps)} ↑`}
                        subtitle={`iface: ${Object.keys(latest?.network || {}).find((k) => !k.startsWith("lo")) ?? "-"}`}
                        progress={0}
                        loading={loading}
                        error={!!error}
                        hideProgress
                    />
                </div>

                {/* Charts */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <ChartCard title="CPU Usage History" note={error ? "Gagal memuat data sistem" : undefined}>
                        <ResponsiveContainer width="100%" height={260}>
                            <LineChart data={cpuHistory} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis dataKey="ts" hide/>
                                <YAxis domain={[0, 100]} tickFormatter={(v) => `${v}%`} />
                                <Tooltip formatter={(v: any) => `${v}%`} labelFormatter={(l) => new Date(l).toLocaleTimeString()} />
                                <Line type="monotone" dataKey="value" dot={false} strokeWidth={2} />
                            </LineChart>
                        </ResponsiveContainer>
                    </ChartCard>

                    <ChartCard title="Memory Usage History" note={error ? "Gagal memuat data sistem" : undefined}>
                        <ResponsiveContainer width="100%" height={260}>
                            <LineChart data={memHistory} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis dataKey="ts" hide/>
                                <YAxis domain={[0, 100]} tickFormatter={(v) => `${v}%`} />
                                <Tooltip formatter={(v: any) => `${v}%`} labelFormatter={(l) => new Date(l).toLocaleTimeString()} />
                                <Line type="monotone" dataKey="value" dot={false} strokeWidth={2} />
                            </LineChart>
                        </ResponsiveContainer>
                    </ChartCard>
                </div>


                    <Card className="">
                    <CardHeader className="pb-2">
                    <CardTitle>System Information</CardTitle>
                    <CardDescription>Ringkasan informasi server</CardDescription>
                    </CardHeader>
                    <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-6 gap-3">
                    <InfoTile label="Hostname" value={server?.hostname ?? "-"} />
            <InfoTile label="Operating System" value={server?.os ?? "-"} />
            <InfoTile label="Kernel Version" value={server?.kernel ?? "-"} />
            <InfoTile label="Uptime" value={latest?.uptime ?? server?.uptime ?? "-"} />
            <InfoTile label="Load Average" value={(server as any)?.loadAverage ? (server as any).loadAverage.join(", ") : "-"} />
            <InfoTile label="Processes" value={fmtNumber(latest?.processes ?? server?.processes ?? 0)} />
        </div>
        </CardContent>
</Card>

    <div className="flex items-center justify-between">
        <div className="text-sm text-muted-foreground">Terakhir diperbarui: {latest?.timestamp ? new Date(latest.timestamp).toLocaleTimeString() : "-"}</div>
        <div className="flex gap-2">
            <Button size="sm" onClick={() => window.location.reload()}>Refresh</Button>
            <Badge variant={error ? "destructive" : "secondary"}>{error ? "Disconnected" : loading ? "Loading" : "Live"}</Badge>
        </div>
    </div>
</div>
</div>
</>
);
}

SystemMonitor.layout = (page: React.ReactNode) => <AppLayout children={page} />;

/**
 * UI Subcomponents
 */
function StatCard({
                      icon,
                      title,
                      value,
                      subtitle,
                      progress,
                      loading,
                      error,
                      hideProgress,
                  }: {
    icon: React.ReactNode;
    title: string;
    value: string;
    subtitle?: string;
    progress: number;
    loading?: boolean;
    error?: boolean;
    hideProgress?: boolean;
}) {
    return (
        <Card className="relative overflow-hidden">
            <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <div className="p-2 rounded-xl bg-muted/60">{icon}</div>
                        <CardTitle className="text-base">{title}</CardTitle>
                    </div>
                    <Badge variant={error ? "destructive" : "secondary"}>{error ? "Error" : loading ? "Loading" : "OK"}</Badge>
                </div>
            </CardHeader>
            <CardContent className="pt-0">
                <div className="text-3xl font-semibold leading-tight">{value}</div>
                {subtitle && <div className="text-sm text-muted-foreground mt-1">{subtitle}</div>}
                {!hideProgress && (
                    <div className="mt-3">
                        <Progress value={Math.min(100, Math.max(0, Number(progress ?? 0)))} className="h-2" />
                    </div>
                )}
            </CardContent>
            <div className="absolute -bottom-10 -right-10 opacity-10 pointer-events-none select-none">
                {/* Decorative ripple */}
                <div className="w-40 h-40 rounded-full border-8" />
            </div>
        </Card>
    );
}

function ChartCard({ title, note, children }: { title: string; note?: string; children: React.ReactNode }) {
    return (
        <Card>
            <CardHeader className="pb-2">
                <CardTitle>{title}</CardTitle>
                {note && <CardDescription className="text-rose-500">{note}</CardDescription>}
            </CardHeader>
            <CardContent className="pt-0">{children}</CardContent>
        </Card>
    );
}

function InfoTile({ label, value }: { label: string; value?: React.ReactNode }) {
    return (
        <div className="p-4 rounded-2xl border bg-card">
            <div className="text-xs text-muted-foreground">{label}</div>
            <div className="mt-1 font-medium break-all">{value ?? "-"}</div>
        </div>
    );
}
