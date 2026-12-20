"use client";
import { DonutBreakdown, Gauge, Heatmap, Legend, ProgressBar, ProgressRing, RankList, SegmentBar, Sparkline, TrendChart } from "@/kakoi/kakoi-charts";
import { ACTIVITY, PLANS, REVENUE, SOURCES, STAGES, TASKS, TOP, usd, usdShort, YEARS } from "@/lib/data";
import { pageTitle, Panel, Tile } from "../ui";

const int = (n: number) => n.toLocaleString("en-US");

/** Every export of kakoi-charts.tsx, so a change to the skill can be judged in one place. */
export function Charts() {
  return (
    <>
      <Tile className="flex-none"><h1 className={pageTitle}>Charts</h1><p className="mt-1 mb-0 text-sm text-muted-foreground">Every chart the skill ships, drawn from the live file.</p></Tile>
      <div className="@container/dash grid grid-cols-1 gap-[var(--page-gap)] md:grid-cols-2 xl:grid-cols-3">
        <Panel title="Bars" className="md:col-span-2"><TrendChart kind="bars" series={[{ key: "revenue", label: "Revenue" }]} points={REVENUE.Weekly} format={usd} tickFormat={usdShort} ariaLabel="Weekly revenue" /></Panel>
        <Panel title="Gauge"><Gauge value={72} label="Quarterly goal" sub="8 points to target" /></Panel>
        <Panel title="Grouped bars"><TrendChart kind="bars" {...YEARS} format={usd} tickFormat={usdShort} ariaLabel="Monthly revenue, this year and last" /><div className="mt-tile"><Legend items={[{ key: "a", label: "This year", color: "var(--primary)" }, { key: "b", label: "Last year", color: "var(--chart-7)" }]} /></div></Panel>
        <Panel title="Line" className="xl:col-span-2"><TrendChart kind="line" {...YEARS} format={usd} tickFormat={usdShort} height={248} ariaLabel="Revenue trend, this year and last" /></Panel>
        <Panel title="Donut breakdown"><DonutBreakdown rows={PLANS} sub="accounts" format={int} /></Panel>
        <Panel title="Rank list"><RankList rows={TOP} format={usd} /></Panel>
        <Panel title="Task status"><SegmentBar parts={STAGES.map((s) => ({ key: s.key, label: s.label, color: s.color, value: TASKS.filter((t) => t.stage === s.key).length }))} /></Panel>
        <Panel title="Segment bar" className="xl:col-span-2"><SegmentBar parts={SOURCES} /></Panel>
        <Panel title="Small marks"><div className="flex items-center gap-tile"><ProgressRing value={68} size={64} /><ProgressRing value={100} size={64} /><div className="min-w-0 flex-1"><ProgressBar value={68} /><ProgressBar value={35} className="mt-tile" /></div></div><Sparkline data={REVENUE.Daily.map((p) => p.values.revenue)} className="mt-tile" /></Panel>
        <Panel title="Heatmap" className="md:col-span-2 xl:col-span-3"><Heatmap days={ACTIVITY} unit="updates" ariaLabel="Team activity" /></Panel>
      </div>
    </>
  );
}
