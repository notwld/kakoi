"use client";
import { Popover } from "@base-ui/react/popover";
import { useRouter } from "next/navigation";
import { useState, useSyncExternalStore } from "react";
import { Logout03Icon, Moon02Icon, Notification03Icon, PaintBoardIcon, Sun03Icon } from "@hugeicons/core-free-icons";
import { NOTICES, type Notice } from "@/lib/data";
import { setMode, watchTheme } from "@/lib/theme";
import { cx, IconButton, Menu, MenuItem, popupClass } from "./ui";

const PAGES: Record<string, { name: string; note?: string }> = {
  "/": { name: "Overview" },
  "/projects": { name: "Projects", note: "Drag a card to another column, or use its menu." },
  "/invoices": { name: "Invoices" },
  "/components": { name: "Components", note: "Buttons, fields and states built from the skill's recipes." },
  "/charts": { name: "Charts", note: "Every chart the skill ships, drawn from the live file." },
  "/tables": { name: "Tables", note: "Sort, filter, pick columns and act on many rows." },
};

/** The page's only h1. Pages don't repeat their name below it. */
export function PageName({ path, compact }: { path: string; compact?: boolean }) {
  const page = PAGES[path] ?? { name: "Kakoi" };
  return (
    <div className="min-w-0">
      <h1 className={cx("m-0 truncate font-medium tracking-title", compact ? "text-base leading-6 sm:text-[1.1rem]" : "text-[1.6rem] leading-8")}>{page.name}</h1>
      {!compact && page.note && <p className="m-0 truncate text-[13px] leading-4 text-muted-foreground">{page.note}</p>}
    </div>
  );
}

export type HeaderProps = { notices: Notice[]; onRead: (ids: string[]) => void; onOpen: (n: Notice) => void; onAppearance: () => void };

/** Light or dark, notifications and account, in that order. Used by the desktop header and by the bar on small screens. */
export function HeaderActions({ notices, onRead, onOpen, onAppearance }: HeaderProps) {
  const router = useRouter();
  const dark = useSyncExternalStore(watchTheme, () => document.documentElement.classList.contains("dark"), () => false);
  const [bell, setBell] = useState(false);
  const unread = notices.filter((n) => n.unread);
  return (
    <div className="flex flex-none items-center gap-1 sm:gap-2">
      <IconButton label={dark ? "Switch to light mode" : "Switch to dark mode"} icon={dark ? Sun03Icon : Moon02Icon} onClick={() => setMode(dark ? "light" : "dark")} />
      <Popover.Root open={bell} onOpenChange={setBell}>
        <span className="relative inline-flex">
          <Popover.Trigger render={<IconButton label={unread.length ? `Notifications, ${unread.length} unread` : "Notifications"} icon={Notification03Icon} tip={!bell} className="data-popup-open:bg-muted" />} />
          {unread.length > 0 && <i aria-hidden className="pointer-events-none absolute top-2 right-2 size-2.5 rounded-full bg-destructive ring-2 ring-card max-lg:top-2.5 max-lg:right-2.5" />}
        </span>
        <Popover.Portal><Popover.Positioner align="end" sideOffset={6} collisionPadding={12} className="z-50">
          <Popover.Popup className={cx(popupClass, "flex max-h-(--available-height) w-[min(calc(100vw-1.5rem),23rem)] flex-col outline-none")}>
            <div className="flex min-h-11 flex-none items-center justify-between gap-tile py-1 pr-1.5 pl-[calc(0.375rem+var(--space))]">
              <Popover.Title className="m-0 text-[15px] font-medium">Notifications</Popover.Title>
              {unread.length > 0 && <button type="button" onClick={() => onRead(unread.map((n) => n.id))} className="h-9 rounded-full px-3 text-[13px] font-medium text-primary outline-none hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring/35 max-lg:h-11">Mark all as read</button>}
            </div>
            <ul className="m-0 min-h-0 flex-1 list-none overflow-y-auto border-t border-border/60 p-1.5">
              {notices.map((n) => (
                <li key={n.id}>
                  <button type="button" onClick={() => { setBell(false); onOpen(n); }} className="flex w-full items-start gap-2.5 rounded-xl p-tile text-left outline-none hover:bg-muted focus-visible:bg-muted">
                    <i aria-hidden className={cx("mt-1.5 size-2 flex-none rounded-full", n.unread ? "bg-primary" : "bg-transparent")} />
                    <span className="min-w-0 flex-1 text-sm leading-snug">
                      <span className={cx("block", n.unread && "font-medium")}>{n.title}{n.unread && <span className="sr-only"> (unread)</span>}</span>
                      <span className="block text-[13px] text-muted-foreground">{n.text}</span>
                    </span>
                    <span className="flex-none text-xs leading-5 whitespace-nowrap text-muted-foreground">{n.time}</span>
                  </button>
                </li>
              ))}
            </ul>
          </Popover.Popup>
        </Popover.Positioner></Popover.Portal>
      </Popover.Root>
      <Menu trigger={<button type="button" aria-label="Account, Alex Kim" className="grid size-10 flex-none cursor-pointer place-items-center rounded-full bg-primary text-sm font-bold text-primary-foreground outline-none hover:bg-primary/85 focus-visible:ring-[3px] focus-visible:ring-ring/35 max-lg:size-11">AK</button>}>
        <div className="mb-1.5 flex w-56 items-center gap-2.5 border-b border-border/60 px-3 pt-1.5 pb-tile">
          <span aria-hidden className="grid size-9 flex-none place-items-center rounded-full bg-primary text-sm font-bold text-primary-foreground">AK</span>
          <span className="min-w-0 leading-tight"><b className="block truncate text-sm font-medium">Alex Kim</b><span className="block truncate text-[13px] text-muted-foreground">alex@example.com</span></span>
        </div>
        <MenuItem icon={PaintBoardIcon} navigates onClick={onAppearance}>Appearance</MenuItem>
        <MenuItem icon={Logout03Icon} navigates onClick={() => router.push("/sign-in")}>Log out</MenuItem>
      </Menu>
    </div>
  );
}

/** What the bell shows, and which of it has been read. */
export function useNotices() {
  const [read, setRead] = useState<string[]>([]);
  return { notices: NOTICES.map((n) => ({ ...n, unread: n.unread && !read.includes(n.id) })), onRead: (ids: string[]) => setRead((r) => [...r, ...ids]) };
}
