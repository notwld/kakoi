"use client";
import { ComputerIcon, Moon02Icon, Sun03Icon } from "@hugeicons/core-free-icons";
import type { IconSvgElement } from "@hugeicons/react";
import { useSyncExternalStore } from "react";
import { MODES, PRESETS, setMode, setPreset, watchTheme } from "@/lib/theme";
import { Button, Dialog, Icon } from "./ui";

const MODE_ICONS: Record<string, IconSvgElement> = { light: Sun03Icon, dark: Moon02Icon, system: ComputerIcon };
const useRoot = (key: "mode" | "theme", server: string) => useSyncExternalStore(watchTheme, () => document.documentElement.dataset[key] ?? server, () => server);

/** Native radios, so arrow keys move between the choices. */
function Choices({ legend, name, options, value, onChange, icons }: { legend: string; name: string; options: readonly (readonly [string, string])[]; value: string; onChange: (v: string) => void; icons?: Record<string, IconSvgElement> }) {
  return (
    <fieldset className="m-0 min-w-0 border-0 p-0">
      <legend className="mb-tile p-0 text-sm font-medium text-muted-foreground">{legend}</legend>
      <div className="grid grid-cols-3 gap-tile">
        {options.map(([id, label]) => (
          <label key={id} className="flex min-h-11 items-center justify-center gap-2 rounded-xl border border-(--control-edge) bg-control px-2 text-sm font-medium hover:bg-control-hover has-checked:border-primary has-checked:ring-1 has-checked:ring-primary has-focus-visible:ring-[3px] has-focus-visible:ring-ring/35">
            <input type="radio" name={name} value={id} checked={id === value} onChange={() => onChange(id)} className="sr-only" />
            {icons && <Icon icon={icons[id]} size={18} />}{label}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export function Appearance({ open, onClose }: { open: boolean; onClose: () => void }) {
  const mode = useRoot("mode", "system"), preset = useRoot("theme", "default");
  return (
    <Dialog open={open} onClose={onClose} title="Appearance" text="Choose color mode and theme preset.">
      <div className="flex flex-col gap-[calc(2*var(--space))]">
        <Choices legend="Color mode" name="mode" options={MODES} value={mode} onChange={setMode} icons={MODE_ICONS} />
        <Choices legend="Theme preset" name="preset" options={PRESETS} value={preset} onChange={setPreset} />
        <Button onClick={onClose} className="self-end max-sm:self-stretch">Done</Button>
      </div>
    </Dialog>
  );
}
