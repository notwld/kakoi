"use client";
import { useState } from "react";
import { ArrowRight01Icon, MoreHorizontalIcon } from "@hugeicons/core-free-icons";
import { ProgressBar } from "@/kakoi/kakoi-charts";
import { STAGES, TASKS, type Stage } from "@/lib/data";
import { useApp } from "../shell";
import { cx, Icon, Menu, MenuItem, pageTitle, rowMenuClass, Tile } from "../ui";

export function Projects() {
  const { query } = useApp();
  const [tasks, setTasks] = useState(TASKS);
  const [over, setOver] = useState<Stage | null>(null);
  const q = query.trim().toLowerCase();
  const shown = tasks.filter((t) => `${t.title} ${t.project}`.toLowerCase().includes(q));
  const move = (id: string, stage: Stage) => setTasks((l) => l.map((t) => (t.id === id ? { ...t, stage } : t)));
  return (
    <>
      <Tile className="flex-none"><h1 className={pageTitle}>Projects</h1><p className="mt-1 mb-0 text-sm text-muted-foreground">Drag a card to another column, or use its menu.</p></Tile>
      <div className="grid gap-[var(--page-gap)] sm:grid-cols-2 lg:min-h-[34rem] lg:flex-1 xl:grid-cols-4">
        {STAGES.map((s) => {
          const list = shown.filter((t) => t.stage === s.key);
          return (
            <section key={s.key} aria-label={s.label} onDragOver={(e) => { e.preventDefault(); setOver(s.key); }} onDragLeave={(e) => { if (!e.currentTarget.contains(e.relatedTarget as Node)) setOver(null); }}
              onDrop={(e) => { e.preventDefault(); move(e.dataTransfer.getData("text/plain"), s.key); setOver(null); }}
              className={cx("flex min-w-0 flex-col gap-tile rounded-tile-sm border bg-card p-tile shadow-tile", over === s.key ? "border-primary" : "border-edge")}>
              <h2 className="m-0 flex items-center gap-2 rounded-full bg-muted/60 px-tile py-2 text-sm font-semibold"><i className="size-2.5 rounded-full" style={{ background: s.color }} />{s.label}<span className="ml-auto text-muted-foreground tabular-nums">{list.length}</span></h2>
              {list.map((t) => (
                <article key={t.id} draggable onDragStart={(e) => e.dataTransfer.setData("text/plain", t.id)} className="cursor-grab rounded-inner border border-border bg-card p-tile active:cursor-grabbing">
                  <div className="flex items-start gap-2"><div className="min-w-0 flex-1"><h3 className="m-0 text-sm leading-snug font-semibold">{t.title}</h3><p className="mt-0.5 mb-0 text-sm text-muted-foreground">{t.project}</p></div>
                    <Menu trigger={<button type="button" aria-label={`Move ${t.title}`} className={cx(rowMenuClass, "-mt-1 -mr-1")}><Icon icon={MoreHorizontalIcon} /></button>}>
                      {STAGES.filter((x) => x.key !== t.stage).map((x) => <MenuItem key={x.key} icon={ArrowRight01Icon} onClick={() => move(t.id, x.key)}>Move to {x.label.toLowerCase()}</MenuItem>)}
                    </Menu></div>
                  <div className="mt-tile flex items-center gap-tile text-xs"><ProgressBar value={t.progress} className="flex-1" /><span className="font-medium text-foreground/75">Due {t.due}</span></div>
                </article>
              ))}
              {!list.length && <p className="m-0 grid min-h-24 flex-1 place-items-center rounded-inner border border-dashed border-border-strong text-sm text-muted-foreground">{q ? "No matching tasks" : "Nothing here"}</p>}
            </section>
          );
        })}
      </div>
    </>
  );
}
