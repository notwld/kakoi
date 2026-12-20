"use client";
import { useEffect, useRef } from "react";
import { watchTheme } from "@/lib/theme";

/** Light to dense. A cell's brightness picks the character. */
const RAMP = ".,:;-=+*xoahkbd#MW&8%B@$";
const CELL_W = 4, CELL_H = 7, FONT = 7;
const REACH = 120, PUSH = 16; // px around the pointer that react, and how far characters move away
const FPS = 30, INTRO = 1100;

/** The logo in its own 688 x 688 space: the frame, then the 井 inside it. */
function drawLogo(c: CanvasRenderingContext2D, part: "frame" | "grid") {
  const path = new Path2D(part === "grid" ? "M140 262H548M140 416H548M426 144V544M262 144V392C262 464 230 512 172 544" : undefined);
  if (part === "frame") path.roundRect(34, 34, 620, 620, 96);
  c.lineCap = c.lineJoin = "round";
  c.lineWidth = part === "frame" ? 68 : 58;
  c.stroke(path);
}

type Cell = { x: number; y: number; cover: number; ink: 0 | 1; seed: number };

/** The Kakoi logo in small characters. They shimmer, and scatter around the pointer. Colors come from --art-mark and --art-foreground. */
export function AsciiLogo({ className }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current, ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const still = matchMedia("(prefers-reduced-motion: reduce)");
    const pointer = { x: 0, y: 0, tx: 0, ty: 0, on: 0, want: 0 };
    let cells: Cell[] = [], width = 0, height = 0, ratio = 1, frame = 0, last = 0;
    let glyphs: Uint8ClampedArray[] = [], gw = 0, gh = 0, colors = [0, 0], image: ImageData | null = null, pixels = new Uint32Array();
    const born = performance.now();

    /** Every character once as a mask, and the two theme colors as numbers. A frame then only copies pixels, which is fast
     *  even without a graphics card. */
    function ink() {
      const style = getComputedStyle(canvas!), m = document.createElement("canvas");
      gw = Math.ceil((CELL_W + 1) * ratio); gh = Math.ceil((CELL_H + 1) * ratio);
      m.width = gw; m.height = gh;
      const c = m.getContext("2d", { willReadFrequently: true })!;
      c.font = `700 ${FONT * ratio}px ${style.fontFamily}`;
      c.textAlign = "center";
      c.textBaseline = "middle";
      glyphs = [...RAMP].map((ch) => {
        c.clearRect(0, 0, gw, gh);
        c.fillText(ch, gw / 2, gh / 2);
        return c.getImageData(0, 0, gw, gh).data.filter((_, i) => i % 4 === 3);
      });
      colors = ["--art-mark", "--art-foreground"].map((name) => {
        c.fillStyle = style.getPropertyValue(name);
        c.fillRect(0, 0, gw, gh);
        const [red, green, blue] = c.getImageData(0, 0, 1, 1).data;
        return (blue! << 16) | (green! << 8) | red!;
      });
    }

    /** Samples the logo under each cell. Partly covered cells get lighter characters, which keeps the curves smooth. */
    function layout() {
      width = canvas!.clientWidth; height = canvas!.clientHeight;
      cells = [];
      if (!width || !height) return;
      ratio = Math.min(devicePixelRatio || 1, 2);
      canvas!.width = Math.round(width * ratio); canvas!.height = Math.round(height * ratio);
      image = ctx!.createImageData(canvas!.width, canvas!.height);
      pixels = new Uint32Array(image.data.buffer);
      const cols = Math.floor(width / CELL_W), rows = Math.floor(height / CELL_H), sub = 4;
      const size = Math.min(width, height) * 0.86;
      const cover = (["frame", "grid"] as const).map((part) => {
        const m = document.createElement("canvas");
        m.width = cols * sub; m.height = rows * sub;
        const c = m.getContext("2d", { willReadFrequently: true })!;
        c.scale(sub / CELL_W, sub / CELL_H);
        c.translate((width - size) / 2, (height - size) / 2);
        c.scale(size / 688, size / 688);
        drawLogo(c, part);
        return c.getImageData(0, 0, m.width, m.height).data;
      });
      for (let r = 0; r < rows; r++) for (let q = 0; q < cols; q++) {
        const sum = cover.map((data) => {
          let s = 0;
          for (let y = 0; y < sub; y++) for (let x = 0; x < sub; x++) s += data[((r * sub + y) * cols * sub + q * sub + x) * 4 + 3]!;
          return s / (sub * sub * 255);
        });
        const k = sum[1]! > sum[0]! ? 1 : 0;
        if (sum[k]! > 0.06) cells.push({ x: (q + 0.5) * CELL_W, y: (r + 0.5) * CELL_H, cover: sum[k]!, ink: k, seed: Math.random() });
      }
      ink();
    }

    function draw(now: number) {
      if (!image || !cells.length) return;
      const t = still.matches ? 0 : now / 1000, intro = still.matches ? 1 : Math.min((now - born) / INTRO, 1);
      const n = RAMP.length, w = image.width, h = image.height, tick = Math.floor(t * 12);
      pixels.fill(0);
      for (const c of cells) {
        if (c.seed > intro * 1.1) continue;
        // Two slow waves cross the logo, and each character twinkles a little on its own.
        const wave = Math.sin(c.x * 0.012 + c.y * 0.009 - t * 1.5) * 0.5 + Math.sin(c.x * 0.021 - c.y * 0.016 + t * 0.9) * 0.3 + Math.sin(t * 2.4 + c.seed * 40) * 0.2;
        let light = c.cover * (0.66 + 0.34 * wave), row = c.ink, x = c.x, y = c.y;
        const dx = x - pointer.x, dy = y - pointer.y, d = Math.hypot(dx, dy);
        if (pointer.on > 0.01 && d < REACH) {
          const near = (1 - d / REACH) ** 2 * pointer.on, push = still.matches ? 0 : near * PUSH * (0.6 + c.seed) / (d || 1);
          x += dx * push; y += dy * push;
          const scramble = Math.abs(Math.sin(c.seed * 999 + tick * 1.7));
          light = Math.min(1, light + near * (0.3 + scramble * 0.7));
          if (near > 0.12 + c.seed * 0.3) row = c.ink ? 0 : 1;
        }
        const i = Math.max(0, Math.min(n - 1, Math.floor(light * n)));
        const mask = glyphs[i]!, color = colors[row]!, strength = Math.min(1, 0.5 + light * 0.6);
        const left = Math.round(x * ratio - gw / 2), top = Math.round(y * ratio - gh / 2);
        if (left < 0 || top < 0 || left + gw > w || top + gh > h) continue;
        for (let v = 0, k = 0; v < gh; v++) for (let u = 0, at = (top + v) * w + left; u < gw; u++, k++, at++) {
          const alpha = (mask[k]! * strength) | 0;
          if (alpha > pixels[at]! >>> 24) pixels[at] = (alpha << 24) | color;
        }
      }
      ctx!.putImageData(image, 0, 0);
    }

    function loop(now: number) {
      frame = requestAnimationFrame(loop);
      if (now - last < 1000 / FPS - 2) return;
      last = now;
      pointer.x += (pointer.tx - pointer.x) * 0.3; pointer.y += (pointer.ty - pointer.y) * 0.3;
      pointer.on += (pointer.want - pointer.on) * 0.15;
      draw(now);
    }
    /** With reduced motion nothing runs on its own: it redraws only for the pointer, size and theme. */
    function start() {
      cancelAnimationFrame(frame);
      if (still.matches) draw(0); else if (cells.length) frame = requestAnimationFrame(loop);
    }
    function move(e: PointerEvent) {
      const box = canvas!.getBoundingClientRect();
      pointer.tx = e.clientX - box.left; pointer.ty = e.clientY - box.top;
      if (pointer.on < 0.05 || still.matches) { pointer.x = pointer.tx; pointer.y = pointer.ty; }
      pointer.want = 1;
      if (still.matches) { pointer.on = 1; draw(0); }
    }
    function leave() { pointer.want = 0; if (still.matches) { pointer.on = 0; draw(0); } }

    const size = new ResizeObserver(() => { layout(); start(); });
    size.observe(canvas);
    const unwatch = watchTheme(() => { if (cells.length) { ink(); start(); } });
    still.addEventListener("change", start);
    canvas.addEventListener("pointermove", move);
    canvas.addEventListener("pointerleave", leave);
    return () => {
      cancelAnimationFrame(frame); size.disconnect(); unwatch();
      still.removeEventListener("change", start);
      canvas.removeEventListener("pointermove", move);
      canvas.removeEventListener("pointerleave", leave);
    };
  }, []);

  return <canvas ref={ref} aria-hidden className={className} />;
}
