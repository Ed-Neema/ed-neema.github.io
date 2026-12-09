"use client";
import { useEffect, useRef } from "react";

// A small neural network drawn in 3D: five layers of nodes arranged on rings,
// turning slowly. Signals travel from layer to layer. Now and then one reaches
// the last gate and is stopped there, shown by a brown ring: a nod to runtime
// monitoring. Respects reduced motion and pauses when off screen.

type Node = { x: number; y: number; z: number; layer: number };
type Pulse = { from: number; to: number; t: number; speed: number; blocked: boolean };

const LAYERS = [6, 10, 12, 10, 5];

function buildNodes(): Node[] {
  const nodes: Node[] = [];
  LAYERS.forEach((n, li) => {
    const x = (li - (LAYERS.length - 1) / 2) * 0.62;
    const r = 0.22 + 0.06 * Math.min(n, 10) / 2.2;
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2 + li * 0.4;
      nodes.push({ x, y: Math.cos(a) * r, z: Math.sin(a) * r, layer: li });
    }
  });
  return nodes;
}

export default function NetworkCanvas() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d")!;
    const nodes = buildNodes();
    const byLayer = LAYERS.map((_, li) => nodes.map((n, i) => (n.layer === li ? i : -1)).filter((i) => i >= 0));
    // Connect each node to a few nodes in the next layer (a fixed, seeded pattern).
    let seed = 7;
    const rand = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
    const edges: [number, number][] = [];
    for (let li = 0; li < LAYERS.length - 1; li++) {
      for (const a of byLayer[li]) {
        const next = byLayer[li + 1];
        const k = 3;
        for (let j = 0; j < k; j++) edges.push([a, next[Math.floor(rand() * next.length)]]);
      }
    }
    const pulses: Pulse[] = [];
    const stops: { from: number; to: number; t: number; age: number }[] = [];
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let w = 0, h = 0, dpr = 1, angle = 0.6, tilt = -0.32, targetTilt = -0.32, raf = 0, visible = true, last = performance.now();
    const css = () => {
      const s = getComputedStyle(document.documentElement);
      return { ink: s.getPropertyValue("--ink").trim() || "#111", brown: s.getPropertyValue("--brown").trim() || "#6b4226", mute: s.getPropertyValue("--mute").trim() || "#5b524c" };
    };
    let colors = css();

    const resize = () => {
      const r = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = r.width; h = r.height;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    const project = (n: { x: number; y: number; z: number }) => {
      const ca = Math.cos(angle), sa = Math.sin(angle), ct = Math.cos(tilt), st = Math.sin(tilt);
      const x1 = n.x * ca + n.z * sa;
      const z1 = -n.x * sa + n.z * ca;
      const y1 = n.y * ct - z1 * st;
      const z2 = n.y * st + z1 * ct;
      const f = 4 / (4 + z2);
      const s = Math.min(w, h) * 0.33;
      return { sx: w / 2 + x1 * s * f, sy: h / 2 + y1 * s * f, depth: z2, f };
    };
    const spawn = () => {
      const start = byLayer[0][Math.floor(Math.random() * byLayer[0].length)];
      const e = edges.filter((e) => e[0] === start);
      const pick = e[Math.floor(Math.random() * e.length)];
      pulses.push({ from: pick[0], to: pick[1], t: 0, speed: 0.55 + Math.random() * 0.35, blocked: Math.random() < 0.22 });
    };

    const draw = (dt: number) => {
      ctx.clearRect(0, 0, w, h);
      const P = nodes.map(project);
      ctx.lineWidth = 0.7;
      for (const [a, b] of edges) {
        const pa = P[a], pb = P[b];
        const alpha = 0.12 + 0.12 * ((pa.f + pb.f) / 2 - 0.85);
        ctx.strokeStyle = colors.mute;
        ctx.globalAlpha = Math.max(0.04, alpha);
        ctx.beginPath(); ctx.moveTo(pa.sx, pa.sy); ctx.lineTo(pb.sx, pb.sy); ctx.stroke();
      }
      // Signals
      for (let i = pulses.length - 1; i >= 0; i--) {
        const p = pulses[i];
        p.t += dt * p.speed;
        const intoGate = nodes[p.to].layer === LAYERS.length - 1;
        if (intoGate && p.blocked && p.t >= 0.6) {
          stops.push({ from: p.from, to: p.to, t: 0.6, age: 0 });
          pulses.splice(i, 1);
          continue;
        }
        if (p.t >= 1) {
          const out = edges.filter((e) => e[0] === p.to);
          if (!out.length) { pulses.splice(i, 1); continue; }
          const nx = out[Math.floor(Math.random() * out.length)];
          p.from = nx[0]; p.to = nx[1]; p.t = 0;
          continue;
        }
        const a = P[p.from], b = P[p.to];
        ctx.globalAlpha = 0.9;
        ctx.fillStyle = colors.ink;
        ctx.beginPath(); ctx.arc(a.sx + (b.sx - a.sx) * p.t, a.sy + (b.sy - a.sy) * p.t, 1.9, 0, Math.PI * 2); ctx.fill();
      }
      // Nodes, far ones first
      const order = P.map((p, i) => i).sort((i, j) => P[j].depth - P[i].depth);
      for (const i of order) {
        const p = P[i];
        const r = 2.1 * p.f + (nodes[i].layer === LAYERS.length - 1 ? 0.9 : 0);
        ctx.globalAlpha = 0.35 + 0.6 * Math.min(1, Math.max(0, (p.f - 0.8) * 2.2));
        ctx.fillStyle = nodes[i].layer === LAYERS.length - 1 ? colors.brown : colors.ink;
        ctx.beginPath(); ctx.arc(p.sx, p.sy, r, 0, Math.PI * 2); ctx.fill();
      }
      // Stopped signals: a ring that fades
      for (let i = stops.length - 1; i >= 0; i--) {
        const s = stops[i]; s.age += dt;
        const a = P[s.from], b = P[s.to];
        const x = a.sx + (b.sx - a.sx) * s.t, y = a.sy + (b.sy - a.sy) * s.t;
        ctx.globalAlpha = Math.max(0, 0.9 - s.age * 0.7);
        ctx.fillStyle = colors.brown;
        ctx.beginPath(); ctx.arc(x, y, 2.2, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = colors.brown; ctx.lineWidth = 1.2;
        ctx.beginPath(); ctx.arc(x, y, 4 + s.age * 9, 0, Math.PI * 2); ctx.stroke();
        if (s.age > 1.4) stops.splice(i, 1);
      }
      ctx.globalAlpha = 1;
    };

    const loop = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000); last = now;
      if (visible) {
        angle += dt * 0.12;
        tilt += (targetTilt - tilt) * 0.04;
        if (pulses.length < 14 && Math.random() < dt * 5) spawn();
        draw(dt);
      }
      raf = requestAnimationFrame(loop);
    };

    resize();
    const ro = new ResizeObserver(resize); ro.observe(canvas);
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting)); io.observe(canvas);
    const mo = new MutationObserver(() => { colors = css(); if (reduce) draw(0); });
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    const onMove = (e: PointerEvent) => { targetTilt = -0.32 + ((e.clientY / window.innerHeight) - 0.5) * 0.3; };
    if (reduce) { draw(0); } else { window.addEventListener("pointermove", onMove); raf = requestAnimationFrame(loop); }

    return () => { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); mo.disconnect(); window.removeEventListener("pointermove", onMove); };
  }, []);

  return <canvas ref={ref} role="img" aria-label="A small neural network, turning slowly, with signals passing through it" />;
}
