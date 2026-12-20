"use client";
import { Combobox } from "@base-ui/react/combobox";
import { useCallback, useMemo, useState, type ReactNode } from "react";
import { ArrowDown01Icon, MinusSignIcon, PlusSignIcon, Search01Icon, Tick02Icon } from "@hugeicons/core-free-icons";
import { cx, fieldClass, Icon, popupClass } from "./ui";

/** `hint` is muted text at the right end of a row, such as a count. */
export type Option = { value: string; label: string; hint?: string; disabled?: boolean };

type Common = {
  options: Option[];
  id?: string;
  "aria-label"?: string;
  "aria-invalid"?: boolean;
  "aria-describedby"?: string;
  /** Text on the closed control when nothing is picked. */
  placeholder?: string;
  searchPlaceholder?: string;
  /** Turns the control into a toolbar pill: "Plan: All". */
  fieldLabel?: string;
  size?: "sm" | "default";
  className?: string;
  /** Adds a "Create new" button fixed below the list. It creates what is typed in the search, or asks for a name. */
  onCreate?: (text: string) => void;
  createLabel?: string;
};
type Single = Common & { multiple?: false; value: string | null; onChange: (value: string) => void };
type Multi = Common & { multiple: true; value: string[]; onChange: (value: string[]) => void };

function Tick({ state }: { state: "on" | "mixed" | "off" }) {
  return (
    <span aria-hidden className={cx("grid size-4 flex-none place-items-center rounded-[5px] border", state === "off" ? "border-border-strong bg-card" : "border-primary bg-primary text-primary-foreground")}>
      {state !== "off" && <Icon icon={state === "on" ? Tick02Icon : MinusSignIcon} size={12} stroke={3} />}
    </span>
  );
}

export function SearchableSelect(props: Single | Multi) {
  const { options, id, placeholder = "Select…", searchPlaceholder = "Search…", fieldLabel, size = "default", className, onCreate, createLabel = "Create new" } = props;
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [naming, setNaming] = useState<string | null>(null);
  // A modal <dialog> makes the rest of the page inert, so a popup opened from one has to render inside it.
  const [host, setHost] = useState<HTMLElement | null>(null);
  const findHost = useCallback((el: HTMLElement | null) => { if (el) setHost(el.closest("dialog")); }, []);

  const byValue = useMemo(() => new Map(options.map((o) => [o.value, o])), [options]);
  const items = useMemo(() => options.map((o) => o.value), [options]);
  const labelOf = (v: string) => byValue.get(v)?.label ?? v;

  const chosen = props.multiple ? props.value : props.value === null ? [] : [props.value];
  const names = chosen.map(labelOf);
  const text = names.length > 2 ? `${names.slice(0, 2).join(", ")} +${names.length - 2} more` : names.join(", ") || placeholder;

  const typed = query.trim(), q = typed.toLowerCase();
  const matching = options.filter((o) => !o.disabled && (!q || o.label.toLowerCase().includes(q)));
  const ticked = matching.filter((o) => chosen.includes(o.value)).length;
  const all = matching.length > 0 && ticked === matching.length;
  const toggleAll = () => {
    if (!props.multiple) return;
    const ids = matching.map((o) => o.value);
    props.onChange(all ? chosen.filter((v) => !ids.includes(v)) : [...new Set([...chosen, ...ids])]);
  };
  const exists = (name: string) => options.some((o) => o.label.toLowerCase() === name.trim().toLowerCase());
  const create = (name: string) => {
    if (!name.trim() || exists(name)) return;
    onCreate?.(name.trim());
    setNaming(null);
    setQuery("");
    if (!props.multiple) setOpen(false); // several can be picked, so that list stays open
  };

  const shared = {
    items, open, onOpenChange: (o: boolean) => { setOpen(o); if (!o) setNaming(null); }, inputValue: query, onInputValueChange: setQuery, autoHighlight: true,
    itemToStringLabel: labelOf, itemToStringValue: labelOf,
  };
  const row = "flex min-h-9 max-lg:min-h-11 w-full cursor-pointer items-center gap-2 rounded-xl px-3 py-1.5 text-left text-sm outline-none select-none";

  const body: ReactNode = (
    <>
      <Combobox.Trigger id={id} ref={findHost} aria-label={fieldLabel ? `${fieldLabel}: ${text}` : props["aria-label"]} aria-invalid={props["aria-invalid"] || undefined} aria-describedby={props["aria-describedby"]}
        className={cx("group/select inline-flex min-w-0 cursor-pointer items-center border border-(--control-edge) bg-control text-sm text-foreground outline-none hover:border-input focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/20 aria-invalid:border-destructive aria-invalid:ring-[3px] aria-invalid:ring-destructive/20 max-lg:h-11",
          fieldLabel ? "h-10 max-w-64 flex-none gap-1.5 rounded-full pr-3 pl-4 font-medium" : cx("justify-between gap-2 rounded-xl", size === "sm" ? "h-9 px-3" : "h-10 w-full px-3.5"), className)}>
        {fieldLabel && <span className="flex-none font-normal text-muted-foreground">{fieldLabel}:</span>}
        <span className={cx("truncate", !fieldLabel && !names.length && "text-muted-foreground")}>{text}</span>
        <Icon icon={ArrowDown01Icon} size={16} stroke={2} className="text-muted-foreground transition-transform group-data-popup-open/select:rotate-180" />
      </Combobox.Trigger>
      <Combobox.Portal container={host ?? undefined}>
        <Combobox.Positioner sideOffset={6} align="start" collisionPadding={12} positionMethod="fixed" className="z-50">
          <Combobox.Popup aria-label={fieldLabel ?? props["aria-label"] ?? "Options"} className={cx(popupClass, "w-max max-w-(--available-width) min-w-(--anchor-width)")}>
            <div className="m-1.5 mb-0 flex h-9 max-lg:h-11 items-center gap-2 rounded-full border border-(--control-edge) bg-control px-3 focus-within:border-border-strong">
              <Icon icon={Search01Icon} size={16} className="text-muted-foreground" />
              <Combobox.Input placeholder={searchPlaceholder} aria-label={searchPlaceholder} className="h-full w-0 min-w-20 flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground focus-visible:ring-0" />
            </div>
            {props.multiple && matching.length > 1 && (
              <div className="mt-1.5 border-b border-border/70 px-1.5 pb-1.5">
                <button type="button" role="checkbox" aria-checked={all ? true : ticked ? "mixed" : false} onClick={toggleAll} className={cx(row, "font-medium hover:bg-muted focus-visible:bg-muted")}>
                  <Tick state={all ? "on" : ticked ? "mixed" : "off"} />
                  <span className="flex-1">{q ? "Select all matching" : "Select all"}</span>
                  <span className="pl-3 text-xs font-normal text-muted-foreground tabular-nums">{ticked} / {matching.length}</span>
                </button>
              </div>
            )}
            <Combobox.Empty className="px-3 text-center text-sm text-muted-foreground not-empty:py-3">No results.</Combobox.Empty>
            <Combobox.List className="max-h-60 scroll-py-1.5 overflow-y-auto overscroll-contain p-1.5 data-empty:p-0">
              {(v: string) => (
                <Combobox.Item key={v} value={v} disabled={byValue.get(v)?.disabled} className={cx(row, "data-disabled:pointer-events-none data-disabled:opacity-50 data-highlighted:bg-muted")}>
                  {props.multiple && <Tick state={chosen.includes(v) ? "on" : "off"} />}
                  <span className="min-w-0 flex-1 truncate">{labelOf(v)}</span>
                  {byValue.get(v)?.hint && <span className="pl-3 text-xs text-muted-foreground tabular-nums">{byValue.get(v)!.hint}</span>}
                  {!props.multiple && <span className="grid size-4 flex-none place-items-center text-primary">{chosen.includes(v) && <Icon icon={Tick02Icon} size={16} stroke={2.4} />}</span>}
                </Combobox.Item>
              )}
            </Combobox.List>
            {onCreate && (
              <div className="border-t border-border/70 p-1.5">
                {naming === null ? (
                  <button type="button" onClick={() => (typed && !exists(typed) ? create(typed) : setNaming(""))} className={cx(row, "font-medium hover:bg-muted focus-visible:bg-muted")}>
                    <Icon icon={PlusSignIcon} size={16} stroke={2} className="text-primary" /><span className="truncate">{typed && !exists(typed) ? `Create “${typed}”` : createLabel}</span>
                  </button>
                ) : (
                  <div className="flex items-center gap-1.5">
                    <input autoFocus value={naming} aria-label={`${createLabel}: name`} placeholder="Name" onChange={(e) => setNaming(e.target.value)}
                      onKeyDown={(e) => { e.stopPropagation(); if (e.key === "Enter") { e.preventDefault(); create(naming); } if (e.key === "Escape") { e.preventDefault(); setNaming(null); } }}
                      className={cx(fieldClass, "flex-1 !h-9 max-lg:!h-11")} />
                    <button type="button" disabled={!naming.trim() || exists(naming)} onClick={() => create(naming)} className="h-9 flex-none rounded-full bg-primary px-3.5 text-sm font-semibold text-primary-foreground outline-none hover:bg-primary/85 focus-visible:ring-2 focus-visible:ring-ring/35 disabled:bg-muted disabled:text-muted-foreground max-lg:h-11">{exists(naming) ? "Exists" : "Create"}</button>
                  </div>
                )}
              </div>
            )}
          </Combobox.Popup>
        </Combobox.Positioner>
      </Combobox.Portal>
    </>
  );

  return props.multiple
    ? <Combobox.Root {...shared} multiple value={props.value} onValueChange={(v: string[]) => props.onChange(v)}>{body}</Combobox.Root>
    : <Combobox.Root {...shared} value={props.value} onValueChange={(v: string | null) => { if (v !== null) props.onChange(v); }}>{body}</Combobox.Root>;
}

/** A searchable select with its label, hint and error, matching <Field>. */
export function SelectField({ id, label, error, hint, ...p }: (Single | Multi) & { id: string; label: string; error?: string; hint?: string }) {
  return (
    <div className="flex min-w-0 flex-col gap-1.5">
      <label htmlFor={id} className="text-sm font-medium">{label}</label>
      <SearchableSelect id={id} aria-label={label} aria-invalid={!!error} aria-describedby={error || hint ? `${id}-d` : undefined} {...p} />
      {(error || hint) && <p id={`${id}-d`} className={cx("m-0 text-sm", error ? "text-danger-foreground" : "text-muted-foreground")}>{error ?? hint}</p>}
    </div>
  );
}
