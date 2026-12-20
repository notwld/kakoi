"use client";
import Link from "next/link";
import { useState, type CSSProperties } from "react";
import { ArrowDown01Icon } from "@hugeicons/core-free-icons";
import type { IconSvgElement } from "@hugeicons/react";
import { cx, Icon } from "./ui";
import "./branched-menu.css";

export type MenuLink = { href: string; label: string; icon: IconSvgElement };
/** A row that opens a second level instead of a page. */
export type MenuGroup = { label: string; icon: IconSvgElement; items: MenuLink[] };
export type MenuSection = { title: string; items: (MenuLink | MenuGroup)[] };

const PAD = 4, RADIUS = 8;
/** Per level: x of the vertical line, x where a branch ends, x where the row's highlight starts. */
const LEVELS = [{ trunk: 8, end: 23, indent: 26 }, { trunk: 42, end: 53, indent: 56 }];

const holds = (it: MenuLink | MenuGroup, path: string) => ("items" in it ? it.items.some((x) => x.href === path) : it.href === path);
const groupKey = (title: string, label: string) => `${title}/${label}`;
/** Keys of the section and group around the current page. */
function around(sections: MenuSection[], path: string) {
  const s = sections.find((x) => x.items.some((it) => holds(it, path))), it = s?.items.find((x) => holds(x, path));
  return s ? [s.title, ...(it && "items" in it ? [groupKey(s.title, it.label)] : [])] : [];
}

/** Collapsible page groups, up to two levels deep, joined by branch lines. The line to the current page draws itself in the accent color. */
export function BranchedMenu({ sections, path, onNavigate, rowHeight = 32 }: { sections: MenuSection[]; path: string; onNavigate?: () => void; rowHeight?: number }) {
  // Only the groups around the current page start open. Arriving on a page inside a closed one opens it.
  const [open, setOpen] = useState(() => new Set(around(sections, path)));
  const [seen, setSeen] = useState(path);
  if (seen !== path) { setSeen(path); setOpen(new Set([...open, ...around(sections, path)])); }
  const toggle = (key: string) => setOpen((o) => { const next = new Set(o); if (!next.delete(key)) next.add(key); return next; });

  const tree = (items: (MenuLink | MenuGroup)[], level: 0 | 1, title: string) => {
    const { trunk, end, indent } = LEVELS[level]!;
    // Middle of each row. Open groups push the rows below them down.
    const mid = items.map((_, k) => PAD + rowHeight * (k + 0.5) + items.slice(0, k).reduce((h, it) => h + ("items" in it && open.has(groupKey(title, it.label)) ? PAD * 2 + it.items.length * rowHeight : 0), 0));
    const line = (from: number, k: number) => `M ${trunk} ${from} V ${mid[k]! - RADIUS} A ${RADIUS} ${RADIUS} 0 0 0 ${trunk + RADIUS} ${mid[k]!} H ${end}`;
    // The same shape as attribute and CSS: the CSS one can animate while a group opens.
    const shape = (d: string) => ({ d, style: { d: `path("${d}")` } as CSSProperties });
    return (
      <div className="branched-menu__tree" style={{ "--bm-indent": `${indent}px` } as CSSProperties}>
        <svg className="branched-menu__lines" width={end} height="100%" aria-hidden>
          {items.map((it, k) => <path key={it.label} className="branched-menu__base" {...shape(line(k ? mid[k - 1]! - RADIUS : 0, k))} />)}
          {items.map((it, k) => <path key={it.label} className="branched-menu__reach" pathLength={1} data-on={holds(it, path) ? "" : undefined} {...shape(line(0, k))} />)}
        </svg>
        {items.map((it) => {
          const body = <><span className="branched-menu__icon"><Icon icon={it.icon} size={16} /></span><span className="branched-menu__label">{it.label}</span></>;
          if (!("items" in it)) return (
            <Link key={it.href} href={it.href} onClick={onNavigate} className="branched-menu__item" aria-current={it.href === path ? "page" : undefined}>{body}</Link>
          );
          const key = groupKey(title, it.label), on = open.has(key);
          return (
            <div key={key} className="branched-menu__group" data-open={on ? "" : undefined}>
              <button type="button" aria-expanded={on} onClick={() => toggle(key)} className={cx("branched-menu__item", holds(it, path) && "branched-menu__item--within")}>{body}<span className="branched-menu__chevron"><Icon icon={ArrowDown01Icon} size={16} stroke={2} /></span></button>
              <div className="branched-menu__body"><div className="branched-menu__fold" inert={!on}>{tree(it.items, 1, key)}</div></div>
            </div>
          );
        })}
      </div>
    );
  };

  return (
    <nav aria-label="Main" className="branched-menu" style={{ "--bm-row": `${rowHeight}px` } as CSSProperties}>
      {sections.map((s) => {
        const on = open.has(s.title);
        return (
          <div key={s.title} className="branched-menu__section" data-open={on ? "" : undefined}>
            <button type="button" className="branched-menu__head" aria-expanded={on} onClick={() => toggle(s.title)}>
              {s.title}<span className="branched-menu__chevron"><Icon icon={ArrowDown01Icon} size={16} stroke={2} /></span>
            </button>
            <div className="branched-menu__body"><div className="branched-menu__fold" inert={!on}>{tree(s.items, 0, s.title)}</div></div>
          </div>
        );
      })}
    </nav>
  );
}
