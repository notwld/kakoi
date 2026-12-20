"use client";
import { Menu as BaseMenu } from "@base-ui/react/menu";
import { HugeiconsIcon, type IconSvgElement } from "@hugeicons/react";
import { Cancel01Icon, Tick02Icon, ViewIcon, ViewOffSlashIcon } from "@hugeicons/core-free-icons";
import { createContext, useContext, useEffect, useId, useRef, useState, type ButtonHTMLAttributes, type ComponentProps, type InputHTMLAttributes, type ReactElement, type ReactNode, type RefObject } from "react";

export const cx = (...c: (string | false | null | undefined)[]) => c.filter(Boolean).join(" ");
export const pageTitle = "m-0 truncate text-[1.6rem] leading-8 font-medium tracking-title text-foreground";
const ring = "focus-visible:ring-2 focus-visible:ring-ring/35 outline-none";

export function Icon({ icon, size = 18, stroke = 1.8, className }: { icon: IconSvgElement; size?: number; stroke?: number; className?: string }) {
  return <HugeiconsIcon icon={icon} size={size} strokeWidth={stroke} className={cx("flex-none", className)} aria-hidden />;
}

const variants = {
  primary: "bg-primary text-primary-foreground hover:bg-primary/85",
  outline: "border border-(--control-edge) bg-control text-foreground hover:bg-control-hover",
  ghost: "text-muted-foreground hover:bg-control-hover hover:text-foreground",
  inverted: "bg-inverted text-inverted-foreground hover:bg-inverted/85",
  destructive: "bg-destructive text-card hover:bg-destructive/90",
};
export type Variant = keyof typeof variants;
export const buttonClass = (variant: Variant = "primary", extra?: string) =>
  cx("inline-flex h-10 max-lg:h-11 flex-none items-center justify-center gap-2 rounded-full px-[18px] text-sm font-semibold whitespace-nowrap transition-[color,background-color,border-color,opacity,transform] active:translate-y-px disabled:pointer-events-none disabled:border-transparent disabled:bg-muted disabled:text-muted-foreground", ring, variants[variant], extra);
export function Button({ variant, className, icon, children, ...p }: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant; icon?: IconSvgElement }) {
  return <button type="button" className={buttonClass(variant, className)} {...p}>{icon && <Icon icon={icon} size={16} stroke={2} />}{children}</button>;
}

export function Tip({ label, children, side = "bottom", off, className }: { label: string; children: ReactNode; side?: "bottom" | "right"; off?: boolean; className?: string }) {
  return (
    <span className={cx("group/tip relative inline-flex", className)}>
      {children}
      {!off && <span aria-hidden className={cx("pointer-events-none absolute z-50 hidden rounded-xl bg-inverted px-3 py-1.5 text-xs font-medium whitespace-nowrap text-inverted-foreground shadow-dropdown pointer-fine:group-hover/tip:block pointer-fine:group-focus-within/tip:block",
        side === "bottom" ? "top-full left-1/2 mt-2 -translate-x-1/2" : "top-1/2 left-full ml-2.5 -translate-y-1/2")}>{label}</span>}
    </span>
  );
}
export function IconButton({ label, icon, className, badge, tip = true, ...p }: ButtonHTMLAttributes<HTMLButtonElement> & { label: string; icon: IconSvgElement; badge?: number; tip?: boolean }) {
  return (
    <Tip label={label} off={!tip}>
      <button type="button" aria-label={label} className={cx("disabled:pointer-events-none disabled:opacity-45 relative grid size-10 max-lg:size-11 flex-none place-items-center rounded-full border border-border/80 bg-card text-foreground hover:border-border-strong hover:bg-muted/60", ring, className)} {...p}>
        <Icon icon={icon} size={20} stroke={2} />
        {!!badge && <span className="absolute -top-0.5 -right-0.5 grid min-w-5 place-items-center rounded-full bg-destructive px-1 text-xs leading-5 font-bold text-card ring-2 ring-card">{badge}</span>}
      </button>
    </Tip>
  );
}

export function Tile({ className, children, ...p }: React.HTMLAttributes<HTMLElement>) {
  return <section className={cx("min-w-0 rounded-tile border border-edge bg-card p-tile shadow-tile max-sm:rounded-tile-sm", className)} {...p}>{children}</section>;
}
export function Panel({ title, action, className, children }: { title: string; action?: ReactNode; className?: string; children: ReactNode }) {
  return (
    <Tile className={className}>
      <div className="mb-tile flex min-h-9 flex-wrap items-center justify-between gap-tile"><h2 className="m-0 text-[1.3rem] leading-tight font-medium tracking-[-0.03em]">{title}</h2>{action}</div>
      {children}
    </Tile>
  );
}

const tones = {
  success: "bg-success/12 text-success-foreground", warning: "bg-warning/14 text-warning-foreground", danger: "bg-danger/10 text-danger-foreground",
  info: "bg-info/10 text-info-foreground", brand: "bg-primary/10 text-primary", muted: "bg-muted text-foreground/75",
};
export type Tone = keyof typeof tones;
export function Badge({ tone = "muted", children }: { tone?: Tone; children: ReactNode }) {
  return <span className={cx("inline-flex min-h-6 items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-semibold whitespace-nowrap capitalize", tones[tone])}><i className="size-1.5 rounded-full bg-current" />{children}</span>;
}
export const STATUS_TONE = { paid: "success", pending: "warning", overdue: "danger", draft: "muted" } as const;

export function Segmented<T extends string>({ options, value, onChange, label, counts }: { options: readonly T[]; value: T; onChange: (v: T) => void; label: string; counts?: Record<string, number> }) {
  return (
    <div role="group" aria-label={label} className="inline-flex max-w-full gap-0.5 overflow-x-auto rounded-full border border-border bg-card p-1">
      {options.map((o) => (
        <button key={o} type="button" aria-pressed={o === value} onClick={() => onChange(o)}
          className={cx("inline-flex flex-none items-center gap-1.5 rounded-full px-3.5 py-1.5 text-sm font-medium capitalize max-lg:min-h-11", ring, o === value ? "bg-primary text-primary-foreground" : "text-foreground/75 hover:bg-muted")}>
          {o}{counts && <span className={cx("min-w-5 rounded-full px-1.5 text-xs leading-5 font-semibold tabular-nums", o === value ? "bg-primary-foreground/10" : "bg-muted text-foreground")}>{counts[o] ?? 0}</span>}
        </button>
      ))}
    </div>
  );
}

export function Check({ checked, mixed, onChange, label }: { checked: boolean; mixed?: boolean; onChange: (v: boolean) => void; label: string }) {
  const on = checked || mixed;
  return (
    <button type="button" role="checkbox" aria-checked={mixed ? "mixed" : checked} aria-label={label} onClick={() => onChange(!checked)} className={cx("inline-flex size-11 flex-none items-center justify-center rounded-full lg:size-8", ring)}>
      <span className={cx("grid size-[18px] place-items-center rounded-[6px] border", on ? "border-primary bg-primary text-primary-foreground" : "border-input bg-card")}>{mixed ? <i className="h-0.5 w-2 rounded bg-current" /> : checked && <Icon icon={Tick02Icon} size={12} stroke={3} />}</span>
    </button>
  );
}
export function Switch({ checked, onChange, label }: { checked: boolean; onChange: (v: boolean) => void; label: string }) {
  return (
    <button type="button" role="switch" aria-checked={checked} onClick={() => onChange(!checked)} className={cx("flex min-h-11 w-full items-center justify-between gap-4 rounded-xl text-sm font-medium", ring)}>
      {label}<span className={cx("flex h-6 w-10 flex-none rounded-full p-0.5 transition-colors", checked ? "bg-primary" : "bg-input")}><i className={cx("size-5 rounded-full bg-card transition-transform", checked && "translate-x-4")} /></span>
    </button>
  );
}

export const fieldClass = "h-10 max-lg:h-11 w-full min-w-0 rounded-xl border border-(--control-edge) bg-control px-3.5 text-sm text-foreground outline-none placeholder:text-muted-foreground hover:border-input focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/20 aria-invalid:border-destructive aria-invalid:ring-[3px] aria-invalid:ring-destructive/20";
export function Field({ label, error, hint, end, className, ...p }: InputHTMLAttributes<HTMLInputElement> & { label: string; error?: string; hint?: string; /** A button inside the field, at the end. */ end?: ReactNode }) {
  const id = useId();
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-sm font-medium">{label}</label>
      <div className="relative"><input id={id} className={cx(fieldClass, className)} aria-invalid={!!error || undefined} aria-describedby={error || hint ? `${id}-d` : undefined} {...p} />{end}</div>
      {(error || hint) && <p id={`${id}-d`} className={cx("m-0 text-sm", error ? "text-danger-foreground" : "text-muted-foreground")}>{error ?? hint}</p>}
    </div>
  );
}

export function PasswordField(p: Omit<ComponentProps<typeof Field>, "type" | "end">) {
  const [shown, setShown] = useState(false);
  return (
    <Field {...p} type={shown ? "text" : "password"} className="pr-12" autoCapitalize="none" spellCheck={false} end={
      <button type="button" aria-label={shown ? "Hide password" : "Show password"} onClick={() => setShown(!shown)} className={cx("absolute top-1/2 right-0.5 grid size-11 -translate-y-1/2 place-items-center rounded-full text-muted-foreground hover:text-foreground", ring)}><Icon icon={shown ? ViewOffSlashIcon : ViewIcon} size={20} /></button>} />
  );
}

/** Native dialog: focus trap and Esc for free; a bottom sheet on phones. `side` docks it to the right edge instead of the center. */
export function Dialog({ open, onClose, title, text, side, children }: { open: boolean; side?: boolean; onClose: () => void; title: string; text?: string; children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);
  const id = useId();
  useEffect(() => { const d = ref.current; if (!d) return; if (open && !d.open) d.showModal(); if (!open && d.open) d.close(); }, [open]);
  return (
    <dialog ref={ref} onClose={onClose} onClick={(e) => e.target === e.currentTarget && onClose()} aria-labelledby={id}
      className={cx("m-auto w-full overflow-y-auto rounded-tile bg-card p-0 text-foreground ring-1 ring-border/60 shadow-modal max-sm:mt-auto max-sm:mb-0 max-sm:max-h-[92dvh] max-sm:max-w-full max-sm:rounded-b-none sm:w-[calc(100%-2rem)]",
        side ? "sm:my-tile sm:mr-tile sm:h-[calc(100dvh-2*var(--space))] sm:max-h-none sm:max-w-md" : "sm:max-w-lg")}>
      {open && <div className="relative flex min-h-full flex-col p-tile max-sm:pb-[max(var(--space),env(safe-area-inset-bottom))]">
        <button type="button" aria-label="Close" onClick={onClose} className={cx("absolute top-1 right-1 grid size-11 place-items-center rounded-full text-muted-foreground hover:bg-muted", ring)}><Icon icon={Cancel01Icon} /></button>
        <h2 id={id} className="m-0 pr-12 text-[1.3rem] leading-7 font-medium tracking-title">{title}</h2>
        {text && <p className="mt-1 mb-0 text-sm text-muted-foreground">{text}</p>}
        <div className="mt-tile flex flex-1 flex-col">{children}</div>
      </div>}
    </dialog>
  );
}

/** Shared look of every menu, popover and dropdown. */
export const popupClass = "origin-(--transform-origin) overflow-hidden rounded-popup bg-popover text-popover-foreground ring-1 ring-border/70 shadow-dropdown transition-[opacity,scale] duration-150 ease-out data-ending-style:scale-95 data-ending-style:opacity-0 data-starting-style:scale-95 data-starting-style:opacity-0";
export const rowMenuClass = "inline-grid size-9 max-lg:size-11 flex-none place-items-center rounded-full text-muted-foreground outline-none hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring/35 data-popup-open:bg-muted data-popup-open:text-foreground";

const AfterClose = createContext<RefObject<(() => void) | null> | null>(null);

/** Opens in a portal, so a scrolling table or card never cuts it off. */
export function Menu({ trigger, children, align = "end" }: { trigger: ReactElement; children: ReactNode; align?: "start" | "end" }) {
  const after = useRef<(() => void) | null>(null);
  return (
    <BaseMenu.Root modal={false} onOpenChangeComplete={(open) => { if (!open) { after.current?.(); after.current = null; } }}>
      <BaseMenu.Trigger render={trigger} />
      <BaseMenu.Portal><BaseMenu.Positioner align={align} sideOffset={6} collisionPadding={12} className="z-50"><BaseMenu.Popup className={cx(popupClass, "min-w-48 p-1.5 outline-none")}><AfterClose value={after}>{children}</AfterClose></BaseMenu.Popup></BaseMenu.Positioner></BaseMenu.Portal>
    </BaseMenu.Root>
  );
}
/** `navigates`: waits for the menu to close first, or it can be left open over the next page. */
export function MenuItem({ icon, danger, disabled, navigates, onClick, children }: { navigates?: boolean; icon?: IconSvgElement; danger?: boolean; disabled?: boolean; onClick?: () => void; children: ReactNode }) {
  const afterRef = useContext(AfterClose);
  return (
    <BaseMenu.Item disabled={disabled} onClick={() => { if (navigates && afterRef) afterRef.current = onClick ?? null; else onClick?.(); }} className={cx("flex min-h-10 w-full cursor-pointer items-center gap-2.5 rounded-xl px-3 py-2 text-left text-sm outline-none select-none data-disabled:cursor-default data-disabled:text-muted-foreground max-lg:min-h-11", danger ? "text-destructive data-highlighted:bg-destructive/10" : "data-highlighted:bg-muted")}>
      {icon && <Icon icon={icon} size={16} />}{children}
    </BaseMenu.Item>
  );
}
