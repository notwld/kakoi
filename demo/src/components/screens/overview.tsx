"use client";
import Link from "next/link";
import { useState } from "react";
import { Analytics01Icon, ArrowDownRight01Icon, ArrowUpRight01Icon, Money03Icon, PlusSignIcon, UserMultipleIcon, UserRemove01Icon } from "@hugeicons/core-free-icons";
import { DonutBreakdown, Heatmap, Legend, RankList, SegmentBar, TrendChart } from "@/kakoi/kakoi-charts";
import { ACTIVITY, PLANS, REVENUE, STAGES, STATUSES, TASKS, TOP, usd, usdShort, YEARS } from "@/lib/data";
import { useApp } from "../shell";
import { Badge, Button, cx, Icon, Panel, Segmented, STATUS_TONE, Tile } from "../ui";
import { COLUMNS } from "./invoices";

const KPIS = [
  { label: "Revenue", value: "$48,240", delta: "12.4%", up: true, good: true, icon: Money03Icon }, { label: "Active users", value: "12,480", delta: "6.1%", up: true, good: true, icon: UserMultipleIcon },
  { label: "Conversion", value: "3.84%", delta: "0.6 pts", up: true, good: true, icon: Analytics01Icon }, { label: "Churn", value: "1.2%", delta: "0.3 pts", up: false, good: true, icon: UserRemove01Icon },
];
const chip = "rounded-full bg-muted px-3.5 py-1.5 text-xs font-semibold text-foreground outline-none hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring/35 max-lg:inline-flex max-lg:min-h-11 max-lg:items-center";

export function Overview() {
  const { openNew } = useApp();
  const [period, setPeriod] = useState<keyof typeof REVENUE>("Daily");
  const points = REVENUE[period];
  const total = points.reduce((s, p) => s + p.values.revenue, 0);
  return (
    <div className="@container/dash flex flex-col gap-[var(--page-gap)]">
      <div className="flex flex-col gap-tile sm:flex-row sm:items-center sm:justify-between">
        <h2 className="m-0 text-[1.75rem] leading-tight font-medium tracking-[-0.035em] lg:text-[1.3rem] lg:tracking-[-0.03em]">Good morning, Alex</h2>
        <Button icon={PlusSignIcon} onClick={openNew} className="max-sm:hidden">New invoice</Button>
      </div>
      <div className="grid grid-cols-2 gap-[var(--page-gap)] @min-[900px]/dash:grid-cols-4">
        {KPIS.map((k) => (
          <Tile key={k.label}>
            <div className="flex items-center gap-2.5"><span className="grid size-8 flex-none place-items-center rounded-full bg-primary/10 text-primary sm:size-9"><Icon icon={k.icon} /></span><span className="text-[13px] leading-snug font-medium sm:text-[0.95rem]">{k.label}</span></div>
            <div className="mt-tile text-[1.3rem] leading-none font-medium tracking-[-0.04em] tabular-nums sm:text-[1.85rem]">{k.value}</div>
            <div className="mt-tile flex items-center gap-2 text-xs"><span className={cx("inline-flex items-center gap-1 rounded-full px-2 py-0.5 font-medium", k.good ? "bg-success/12 text-success-foreground" : "bg-danger/10 text-danger-foreground")}><Icon icon={k.up ? ArrowUpRight01Icon : ArrowDownRight01Icon} size={12} stroke={2.2} />{k.delta}</span><span className="text-muted-foreground max-sm:hidden">vs last month</span></div>
          </Tile>
        ))}
      </div>
      <div className="grid gap-[var(--page-gap)] @min-[900px]/dash:grid-cols-3">
        <Panel title="Revenue" className="@min-[900px]/dash:col-span-2" action={<Segmented label="Revenue period" options={["Daily", "Weekly", "Monthly"] as const} value={period} onChange={setPeriod} />}>
          <p className="mt-0 mb-tile text-sm text-muted-foreground"><b className="text-[1.6rem] font-medium tracking-[-0.035em] text-foreground tabular-nums">{usd(total)}</b> in this range</p>
          <TrendChart kind="bars" series={[{ key: "revenue", label: "Revenue" }]} points={points} format={usd} tickFormat={usdShort} height={240} ariaLabel={`${period} revenue`} />
        </Panel>
        <Goal />
      </div>
      <div className="grid gap-[var(--page-gap)] @min-[900px]/dash:grid-cols-3">
        <Panel title="Team activity" className="@min-[900px]/dash:col-span-2" action={<span className="text-sm text-muted-foreground"><b className="font-medium text-foreground tabular-nums">{ACTIVITY.reduce((s, d) => s + d.value, 0).toLocaleString("en-US")}</b> updates</span>}><Heatmap days={ACTIVITY} unit="updates" ariaLabel="Team activity" /></Panel>
        <Panel title="Top customers" action={<Link href="/invoices" className={chip}>View all</Link>}><RankList rows={TOP} format={usd} /></Panel>
      </div>
      <div className="grid gap-[var(--page-gap)] @min-[900px]/dash:grid-cols-3">
        <Panel title="Accounts by plan"><DonutBreakdown rows={PLANS} sub="accounts" format={(n) => n.toLocaleString("en-US")} /></Panel>
        <Panel title="Year over year">
          <TrendChart kind="line" {...YEARS} format={usd} tickFormat={usdShort} height={180} ariaLabel="Monthly revenue, this year and last" />
          <div className="mt-tile"><Legend items={[{ key: "now", label: "This year", color: "var(--primary)" }, { key: "before", label: "Last year", color: "var(--chart-7)" }]} /></div>
        </Panel>
        <Panel title="Task status"><SegmentBar parts={STAGES.map((s) => ({ ...s, value: TASKS.filter((t) => t.stage === s.key).length }))} /></Panel>
      </div>
      <RecentInvoices />
    </div>
  );
}

/** A short, read-only table. The full one, with filters and actions, is on the Invoices page. */
function RecentInvoices() {
  const { invoices } = useApp();
  const rows = [...invoices].sort((a, b) => (a.issued < b.issued ? 1 : -1)).slice(0, 6);
  const wide = (key: string) => ["plan", "owner", "due"].includes(key) && "max-lg:hidden";
  const open = STATUSES.filter((s) => s === "pending" || s === "overdue").reduce((n, s) => n + invoices.filter((i) => i.status === s).length, 0);
  return (
    <Panel title="Recent invoices" action={<div className="flex items-center gap-tile"><span className="text-sm text-muted-foreground max-sm:hidden">{open} waiting for payment</span><Link href="/invoices" className={chip}>View all</Link></div>}>
      <table className="w-full border-separate border-spacing-0 text-sm max-sm:hidden">
        <thead><tr className="text-left text-[11px] font-semibold tracking-[0.05em] text-muted-foreground uppercase">{COLUMNS.map((c) => <th key={c.key} scope="col" className={cx("h-10 bg-muted px-3.5 whitespace-nowrap first:rounded-l-xl last:rounded-r-xl", wide(c.key))}>{c.header}</th>)}</tr></thead>
        <tbody>{rows.map((r) => <tr key={r.id} className="group hover:bg-muted/50">{COLUMNS.map((c) => <td key={c.key} className={cx("h-11 border-b border-border/45 px-3.5 whitespace-nowrap group-last:border-0", wide(c.key))}>{c.cell(r)}</td>)}</tr>)}</tbody>
      </table>
      <ul className="m-0 list-none p-0 sm:hidden">{rows.map((r) => (
        <li key={r.id} className="flex items-center gap-tile border-b border-border/45 py-tile first:pt-0 last:border-0 last:pb-0">
          <div className="min-w-0 flex-1"><b className="block truncate text-base font-semibold">{r.customer}</b><span className="text-sm text-muted-foreground tabular-nums">{r.id}</span></div>
          <div className="flex flex-col items-end gap-1"><span className="font-medium tabular-nums">{usd(r.amount)}</span><Badge tone={STATUS_TONE[r.status]}>{r.status}</Badge></div>
        </li>))}</ul>
    </Panel>
  );
}

/** The one cobalt feature tile on the page. */
function Goal() {
  const value = 72, goal = 80, ticks = 36;
  return (
    <Tile className="flex flex-col justify-between gap-tile border-transparent bg-primary text-primary-foreground">
      <div><h2 className="m-0 text-[1.3rem] leading-tight font-medium tracking-[-0.03em]">Quarterly goal</h2><div className="mt-tile text-[2.75rem] leading-none font-medium tracking-[-0.04em] tabular-nums">{value}%</div><p className="mt-tile mb-0 text-sm">{goal - value} points to the {goal}% target</p></div>
      <div className="flex h-12 items-end gap-[3px]" role="img" aria-label={`${value}% of goal reached, target ${goal}%`}>
        {Array.from({ length: ticks }, (_, i) => { const at = ((i + 0.5) / ticks) * 100; return <i key={i} className={cx("flex-1 rounded-full", at <= value ? "h-full bg-primary-foreground" : "h-[70%] bg-primary-foreground/25")} />; })}
      </div>
      <dl className="m-0 grid grid-cols-2 gap-tile">{[["Closed", "184"], ["Open", "70"]].map(([k, v]) => <div key={k} className="rounded-inner bg-primary-foreground/10 p-tile"><dt className="text-sm">{k}</dt><dd className="m-0 text-xl font-medium tabular-nums">{v}</dd></div>)}</dl>
    </Tile>
  );
}
