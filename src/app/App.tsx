import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, BarChart, Bar,
} from "recharts";
import {
  ChevronLeft, ChevronRight, Shield, Globe, Eye, QrCode, MapPin,
  Check, X, Lock, Monitor, Server, Zap, GraduationCap,
  Briefcase, Building, Smartphone, Database, Cloud, Cpu, Network, Bot,
} from "lucide-react";

// ─── Shared constants ───────────────────────────────────────────────────────
const FONT_DISPLAY = "'Inter', -apple-system, 'SF Pro Display', sans-serif";
const THEME_BG = "#070707";
const THEME_PRIMARY = "#3B82F6";
const THEME_SUCCESS = "#22C55E";

// ─── Animation helpers ──────────────────────────────────────────────────────
const fadeUp = {
  hidden: { opacity: 0, y: 22 },
  visible: (d = 0) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.65, delay: d, ease: [0.22, 1, 0.36, 1] },
  }),
};
const fadeIn = {
  hidden: { opacity: 0 },
  visible: (d = 0) => ({ opacity: 1, transition: { duration: 0.55, delay: d } }),
};
const scaleIn = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: (d = 0) => ({
    opacity: 1, scale: 1,
    transition: { duration: 0.55, delay: d, ease: [0.22, 1, 0.36, 1] },
  }),
};
const blurIn = {
  hidden: { opacity: 0, filter: "blur(14px)" },
  visible: (d = 0) => ({
    opacity: 1, filter: "blur(0px)",
    transition: { duration: 0.75, delay: d },
  }),
};

// ─── Particles ─────────────────────────────────────────────────────────────
function Particles({ count = 40 }) {
  const pts = Array.from({ length: count }, (_, i) => ({
    id: i,
    x: (i * 97 + 13) % 100,
    y: (i * 61 + 27) % 100,
    size: (i % 3) + 0.8,
    dur: 14 + (i % 8),
    delay: (i * 0.37) % 9,
    op: 0.12 + (i % 4) * 0.07,
  }));
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {pts.map(p => (
        <motion.div
          key={p.id}
          className="absolute rounded-full"
          style={{
            left: `${p.x}%`, top: `${p.y}%`,
            width: p.size, height: p.size,
            background: "#3B82F6", opacity: p.op,
          }}
          animate={{ y: [-16, 16, -16], opacity: [p.op, p.op * 2.2, p.op] }}
          transition={{ duration: p.dur, delay: p.delay, repeat: Infinity, ease: "easeInOut" }}
        />
      ))}
    </div>
  );
}

// ─── Logo mark ─────────────────────────────────────────────────────────────
function LogoMark({ size = 80, glow = false }) {
  return (
    <div className="relative" style={{ width: size, height: size }}>
      {glow && (
        <div className="absolute inset-0 rounded-full blur-2xl"
          style={{ background: "rgba(59,130,246,0.45)", transform: "scale(1.6)" }} />
      )}
      <svg viewBox="0 0 80 80" width={size} height={size} className="relative">
        <defs>
          <linearGradient id="lg1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#93C5FD" />
            <stop offset="100%" stopColor="#3B82F6" />
          </linearGradient>
        </defs>
        <polygon points="40,4 72,22 72,58 40,76 8,58 8,22"
          fill="none" stroke="url(#lg1)" strokeWidth="1.8" />
        <circle cx="40" cy="33" r="11" fill="none" stroke="url(#lg1)" strokeWidth="1.5" />
        <line x1="30" y1="33" x2="50" y2="33" stroke="#3B82F6" strokeWidth="1" opacity="0.5" />
        <line x1="40" y1="22" x2="40" y2="44" stroke="#3B82F6" strokeWidth="1" opacity="0.5" />
        <path d="M24,21 L24,27 M24,21 L30,21" stroke="#3B82F6" strokeWidth="1.4" fill="none" />
        <path d="M56,21 L50,21 M56,21 L56,27" stroke="#3B82F6" strokeWidth="1.4" fill="none" />
        <path d="M24,48 L24,54 L30,54" stroke="#3B82F6" strokeWidth="1.4" fill="none" />
        <path d="M56,48 L56,54 L50,54" stroke="#3B82F6" strokeWidth="1.4" fill="none" />
        <circle cx="40" cy="58" r="2.2" fill="#3B82F6" />
        <circle cx="33" cy="58" r="1.4" fill="#3B82F6" opacity="0.55" />
        <circle cx="47" cy="58" r="1.4" fill="#3B82F6" opacity="0.55" />
      </svg>
    </div>
  );
}

// ─── Slide navigation ───────────────────────────────────────────────────────
function SlideNav({ current, total, onPrev, onNext }) {
  return (
    <div className="absolute bottom-6 left-0 right-0 flex items-center justify-center gap-4 z-50 pointer-events-none">
      <button onClick={onPrev} disabled={current === 0}
        className="pointer-events-auto w-9 h-9 rounded-full border border-white/15 flex items-center justify-center text-white/50 hover:text-white hover:border-white/35 transition-all disabled:opacity-20 disabled:cursor-not-allowed"
        style={{ backdropFilter: "blur(8px)", background: "rgba(0,0,0,0.3)" }}>
        <ChevronLeft size={16} />
      </button>
      <div className="pointer-events-auto flex gap-1">
        {Array.from({ length: total }, (_, i) => (
          <div key={i} className="rounded-full transition-all duration-300 cursor-pointer"
            style={{
              width: i === current ? 18 : 5, height: 5,
              background: i === current ? "#3B82F6" : "rgba(255,255,255,0.2)",
            }} />
        ))}
      </div>
      <button onClick={onNext} disabled={current === total - 1}
        className="pointer-events-auto w-9 h-9 rounded-full border border-white/15 flex items-center justify-center text-white/50 hover:text-white hover:border-white/35 transition-all disabled:opacity-20 disabled:cursor-not-allowed"
        style={{ backdropFilter: "blur(8px)", background: "rgba(0,0,0,0.3)" }}>
        <ChevronRight size={16} />
      </button>
    </div>
  );
}

function SlideCounter({ current, total }) {
  return (
    <div className="absolute top-5 right-7 text-white/25 text-xs z-50"
      style={{ fontFamily: "'SF Mono', monospace" }}>
      {String(current + 1).padStart(2, "0")}&nbsp;/&nbsp;{String(total).padStart(2, "0")}
    </div>
  );
}

// ─── Verification feed row data ────────────────────────────────────────────
const ROSTER = [
  { name: "J. Amara", status: "verified", time: "09:12" },
  { name: "T. Novak", status: "verified", time: "09:12" },
  { name: "R. Solis", status: "scanning", time: "" },
  { name: "K. Idowu", status: "queued", time: "" },
  { name: "M. Fontaine", status: "queued", time: "" },
];
const ROSTER_COLORS = ["#3B82F6", "#8B5CF6", "#3B82F6", "#6366F1", "#3B82F6"];

// ─── Live Verification Feed (Slide 01 signature element) ───────────────────
function VerificationFeed() {
  return (
    <motion.div variants={scaleIn} custom={0.35}
      className="relative w-[320px] rounded-2xl overflow-hidden shadow-[0_0_60px_rgba(59,130,246,0.12)] border border-white/10"
      style={{
        background: "linear-gradient(180deg, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0.015) 100%)",
        backdropFilter: "blur(20px)",
      }}>
      {/* Scan sweep */}
      <motion.div
        className="absolute left-0 right-0 h-16 pointer-events-none"
        style={{ background: "linear-gradient(180deg, transparent 0%, rgba(59,130,246,0.12) 50%, transparent 100%)" }}
        animate={{ top: ["-10%", "100%"] }}
        transition={{ duration: 3.2, repeat: Infinity, ease: "linear", delay: 1.2 }}
      />

      {/* Header */}
      <div className="relative flex items-center justify-between px-4 pt-3.5 pb-3 border-b border-white/8">
        <div className="flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-[10px] font-mono tracking-widest text-white/45 uppercase">Session #4471</span>
        </div>
        <span className="text-[9px] font-mono tracking-widest text-blue-400 uppercase px-1.5 py-0.5 rounded border border-blue-500/25 bg-blue-500/10">
          Live
        </span>
      </div>

      {/* Roster rows */}
      <div className="relative flex flex-col">
        {ROSTER.map((r, i) => (
          <motion.div key={r.name} variants={fadeUp} custom={0.55 + i * 0.09}
            className="flex items-center gap-2.5 px-4 py-2.5 border-b border-white/[0.04] last:border-b-0">
            <div className="w-6 h-6 rounded-full flex items-center justify-center text-[9px] font-semibold text-white shrink-0"
              style={{ background: ROSTER_COLORS[i] }}>
              {r.name.split(" ").map(p => p[0]).join("")}
            </div>
            <span className="text-xs text-white/70 flex-1 truncate" style={{ fontFamily: FONT_DISPLAY }}>
              {r.name}
            </span>
            {r.status === "verified" && (
              <span className="flex items-center gap-1 text-[10px] font-mono text-emerald-400/90">
                <Check size={11} /> {r.time}
              </span>
            )}
            {r.status === "scanning" && (
              <span className="flex items-center gap-1.5 text-[10px] font-mono text-blue-400/80">
                <motion.span className="w-1.5 h-1.5 rounded-full bg-blue-400"
                  animate={{ opacity: [0.3, 1, 0.3] }} transition={{ duration: 1.1, repeat: Infinity }} />
                scanning
              </span>
            )}
            {r.status === "queued" && (
              <span className="flex items-center gap-1.5 text-[10px] font-mono text-white/25">
                <span className="w-1.5 h-1.5 rounded-full bg-white/20" />
                queued
              </span>
            )}
          </motion.div>
        ))}
      </div>

      {/* Progress footer */}
      <motion.div variants={fadeIn} custom={1.1} className="relative px-4 py-3 flex flex-col gap-1.5">
        <div className="flex items-center justify-between text-[10px] font-mono text-white/35">
          <span>214 / 240 VERIFIED</span>
          <span className="text-blue-400">89%</span>
        </div>
        <div className="h-[3px] w-full rounded-full bg-white/8 overflow-hidden">
          <motion.div className="h-full rounded-full bg-gradient-to-r from-blue-500 to-indigo-400"
            initial={{ width: 0 }} animate={{ width: "89%" }}
            transition={{ duration: 1.4, delay: 1.3, ease: [0.22, 1, 0.36, 1] }} />
        </div>
      </motion.div>
    </motion.div>
  );
}

// ─── Grain / noise overlay (design reference: subtle film-grain texture) ───
function GrainOverlay({ opacity = 0.05 }) {
  return (
    <svg className="absolute inset-0 w-full h-full pointer-events-none mix-blend-overlay"
      style={{ opacity }}>
      <filter id="grainFilter">
        <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" stitchTiles="stitch" result="noise" />
        <feColorMatrix in="noise" type="matrix"
          values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.9 0" />
      </filter>
      <rect width="100%" height="100%" filter="url(#grainFilter)" />
    </svg>
  );
}

function NodeGlowLine({ d, delay = 0, dashed = false }) {
  return (
    <motion.path
      d={d}
      fill="none"
      stroke="rgba(34,197,94,0.42)"
      strokeWidth={4}
      strokeLinecap="round"
      strokeLinejoin="round"
      style={{ filter: "url(#nodeGlow)" }}
      strokeDasharray={dashed ? "10 8" : undefined}
      initial={{ pathLength: 0, opacity: 0 }}
      animate={{ pathLength: 1, opacity: 1 }}
      transition={{ duration: 1.1, delay, ease: [0.22, 1, 0.36, 1] }}
    />
  );
}

// ─── Shared ambient background (Slide 01 theme, reused across every slide) ─
// Blue + green blurred blobs, fine grid, and film grain — this is the single
// visual signature that ties the whole deck together.
function AmbientBackground({ variant = "default", grain = 0.045 }) {
  const layouts = {
    // corner blobs, matching the opening slide exactly
    default: (
      <>
        <div className="absolute -top-32 -left-24 w-[55%] h-[60%] rounded-full blur-[120px] opacity-[0.20] pointer-events-none"
          style={{ background: "radial-gradient(circle, #22C55E 0%, transparent 70%)" }} />
        <div className="absolute top-[6%] -right-24 w-[46%] h-[55%] rounded-full blur-[120px] opacity-[0.22] pointer-events-none"
          style={{ background: "radial-gradient(circle, #3B82F6 0%, transparent 70%)" }} />
        <div className="absolute -bottom-28 left-[6%] w-[40%] h-[46%] rounded-full blur-[100px] opacity-[0.12] pointer-events-none"
          style={{ background: "radial-gradient(circle, #22C55E 0%, transparent 70%)" }} />
      </>
    ),
    // centered glow, for statement / focal slides
    center: (
      <>
        <div className="absolute top-[10%] left-[8%] w-[38%] h-[46%] rounded-full blur-[120px] opacity-[0.14] pointer-events-none"
          style={{ background: "radial-gradient(circle, #22C55E 0%, transparent 70%)" }} />
        <div className="absolute -bottom-24 -right-16 w-[46%] h-[52%] rounded-full blur-[120px] opacity-[0.22] pointer-events-none"
          style={{ background: "radial-gradient(circle, #3B82F6 0%, transparent 70%)" }} />
      </>
    ),
    // mirrored corners, for two-column slides
    split: (
      <>
        <div className="absolute -top-24 -right-20 w-[42%] h-[50%] rounded-full blur-[120px] opacity-[0.20] pointer-events-none"
          style={{ background: "radial-gradient(circle, #3B82F6 0%, transparent 70%)" }} />
        <div className="absolute -bottom-24 -left-20 w-[38%] h-[46%] rounded-full blur-[110px] opacity-[0.15] pointer-events-none"
          style={{ background: "radial-gradient(circle, #22C55E 0%, transparent 70%)" }} />
      </>
    ),
  };
  return (
    <>
      <GrainOverlay opacity={grain} />
      {layouts[variant]}
      <div className="absolute inset-0 opacity-[0.02] pointer-events-none"
        style={{
          backgroundImage: "linear-gradient(rgba(255,255,255,0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.15) 1px, transparent 1px)",
          backgroundSize: "44px 44px",
        }} />
    </>
  );
}

// ─── SLIDE 01 · Opening ─────────────────────────────────────────────────────
function Slide01() {
  const features = [
    { top: "Face", bottom: "Verification" },
    { top: "Dynamic", bottom: "QR Codes" },
    { top: "Live", bottom: "Geofencing" },
    { top: "Realtime", bottom: "Analytics" },
  ];

  return (
    <div className="relative w-full h-full flex flex-col justify-between overflow-hidden bg-[#070707]">
      {/* Grain texture */}
      <GrainOverlay opacity={0.06} />

      {/* Blurred organic color blobs */}
      <div className="absolute -top-32 -left-24 w-[55%] h-[60%] rounded-full blur-[120px] opacity-[0.32] pointer-events-none"
        style={{ background: "radial-gradient(circle, #22C55E 0%, transparent 70%)" }} />
      <div className="absolute top-[6%] -right-24 w-[46%] h-[55%] rounded-full blur-[120px] opacity-[0.26] pointer-events-none"
        style={{ background: "radial-gradient(circle, #3B82F6 0%, transparent 70%)" }} />
      <div className="absolute -bottom-28 left-[6%] w-[40%] h-[46%] rounded-full blur-[100px] opacity-[0.16] pointer-events-none"
        style={{ background: "radial-gradient(circle, #22C55E 0%, transparent 70%)" }} />

      {/* Fine grid overlay */}
      <div className="absolute inset-0 opacity-[0.025] pointer-events-none"
        style={{
          backgroundImage: "linear-gradient(rgba(255,255,255,0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.15) 1px, transparent 1px)",
          backgroundSize: "44px 44px",
        }} />

      {/* Geofence perimeter ring — grounds the abstract bg in the product's own vocabulary */}
      <motion.div
        className="absolute -bottom-24 -right-24 w-[420px] h-[420px] rounded-full border border-dashed border-white/[0.06] pointer-events-none"
        animate={{ rotate: 360 }} transition={{ duration: 90, repeat: Infinity, ease: "linear" }} />

      <div className="relative z-10 flex flex-col h-full justify-between px-10 md:px-16 py-9 md:py-12">

        {/* Top row: small label + tiny cross mark, logo chip on the right */}
        <motion.div initial="hidden" animate="visible" variants={fadeUp} custom={0}
          className="flex items-center justify-between">
          <div className="flex items-center gap-2.5 text-white/50 text-base font-light"
            style={{ fontFamily: FONT_DISPLAY }}>
            Introducing
            <svg width="13" height="13" viewBox="0 0 14 14" className="text-white/35">
              <path d="M2,2 L12,12 M12,2 L2,12" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
            </svg>
          </div>
          <div className="flex items-center gap-2 text-white/30 text-[10px] font-mono uppercase tracking-widest">
            <LogoMark size={18} />
            Watchman&nbsp;v2.0
          </div>
        </motion.div>

        {/* Giant headline — signature typographic moment */}
        <motion.div initial="hidden" animate="visible" variants={fadeUp} custom={0.15}
          className="relative flex-1 flex items-center py-4">
          <svg width="22" height="22" viewBox="0 0 22 22" className="absolute -top-1 left-[38%] text-white/25 hidden md:block">
            <circle cx="11" cy="11" r="8" fill="none" stroke="currentColor" strokeWidth="1.2" />
          </svg>
          <h1 className="text-white font-extrabold w-full"
            style={{
              fontFamily: FONT_DISPLAY,
              fontSize: "clamp(4.2rem, 12.5vw, 10.5rem)",
              lineHeight: 0.86,
              letterSpacing: "-0.03em",
            }}>
            Watchman
            <span className="text-white/25 align-super" style={{ fontSize: "0.22em" }}>&deg;</span>
          </h1>
        </motion.div>

        {/* Divider columns */}
        <motion.div initial="hidden" animate="visible" variants={fadeUp} custom={0.4}
          className="flex flex-wrap gap-y-3 border-t border-white/10 pt-5">
          {features.map((f, i) => (
            <div key={i}
              className="flex items-center pr-7 mr-7 border-r border-white/10 last:border-r-0 last:mr-0 last:pr-0">
              <span className="text-white/40 text-sm font-light leading-snug" style={{ fontFamily: FONT_DISPLAY }}>
                {f.top}<br />
                <span className="text-white font-semibold">{f.bottom}</span>
              </span>
            </div>
          ))}
        </motion.div>

        {/* Bottom: tagline + contact chip */}
        <motion.div initial="hidden" animate="visible" variants={fadeIn} custom={0.75}
          className="flex flex-col items-center gap-5 mt-9 text-center">
          <p className="text-white/45 text-sm max-w-lg">
            Reach out — let&apos;s replace guesswork with{" "}
            <span className="text-emerald-400">verified presence</span> across your institution.
          </p>

        </motion.div>
      </div>
    </div>
  );
}

// ─── SLIDE 02 · The Challenge ───────────────────────────────────────────────
function Slide02() {
  const problems = [
    { label: "Proxy Attendance", desc: "Students mark peers as present without attending" },
    { label: "Shared QR Codes", desc: "A single static code forwarded to absent students" },
    { label: "Manual Registers", desc: "Paper-based records — inaccurate, forgeable, slow" },
  ];
  return (
    <div className="relative w-full h-full flex flex-col items-center justify-center overflow-hidden bg-[#070707]">
      <AmbientBackground variant="split" />
      <div className="relative w-full max-w-5xl px-16 flex flex-col gap-10">
        <motion.div initial="hidden" animate="visible" variants={fadeUp} custom={0}>
          <div className="text-blue-500 text-[11px] font-semibold tracking-[0.3em] uppercase mb-3">The Problem</div>
          <h1 className="text-white font-bold"
            style={{ fontFamily: FONT_DISPLAY, fontSize: "clamp(2.8rem,6vw,4.5rem)" }}>
            Attendance is&nbsp;<span style={{ color: "#3B82F6" }}>Broken.</span>
          </h1>
        </motion.div>
        <div className="grid grid-cols-3 gap-5">
          {problems.map((p, i) => (
            <motion.div key={i} initial="hidden" animate="visible" variants={fadeUp} custom={0.25 + i * 0.14}
              className="rounded-2xl p-6"
              style={{ background: "rgba(255,255,255,0.025)", border: "1px solid rgba(255,255,255,0.07)" }}>
              <div className="w-10 h-10 rounded-full flex items-center justify-center mb-5"
                style={{ background: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.25)" }}>
                <X size={16} className="text-red-400" />
              </div>
              <div className="text-white font-semibold text-base mb-2">{p.label}</div>
              <div className="text-white/35 text-sm leading-relaxed">{p.desc}</div>
            </motion.div>
          ))}
        </div>
        <motion.div initial="hidden" animate="visible" variants={fadeUp} custom={0.75}
          className="pt-5 border-t text-center" style={{ borderColor: "rgba(255,255,255,0.05)" }}>
          <span className="text-white font-semibold text-2xl">Millions</span>
          <span className="text-white/45 text-xl"> of attendance records are inaccurate every year.</span>
        </motion.div>
      </div>
    </div>
  );
}

// ─── SLIDE 03 · Why It Matters ──────────────────────────────────────────────
function Slide03() {
  const chain = ["Institution", "Attendance", "Analytics", "Decisions", "Performance"];
  return (
    <div className="relative w-full h-full flex flex-col items-center justify-center overflow-hidden bg-[#070707]">
      <AmbientBackground variant="center" />
      <div className="relative w-full max-w-5xl px-16 grid grid-cols-2 gap-20 items-center">
        <motion.div initial="hidden" animate="visible" variants={fadeUp} custom={0}>
          <div className="text-blue-500 text-[11px] font-semibold tracking-[0.3em] uppercase mb-3">Impact Chain</div>
          <h1 className="text-white font-bold mb-5"
            style={{ fontFamily: FONT_DISPLAY, fontSize: "clamp(2rem,4.5vw,3.2rem)" }}>
            Why It Matters
          </h1>
          <p className="text-white/40 text-base leading-relaxed">
            Poor attendance data cascades into every institutional decision — from resource allocation to student and lecturer welfare .
          </p>
        </motion.div>
        <div className="flex flex-col items-center">
          {chain.map((item, i) => (
            <motion.div key={i} initial="hidden" animate="visible" variants={fadeUp} custom={0.15 + i * 0.1}
              className="flex flex-col items-center">
              <div className="px-9 py-2.5 rounded-xl text-center font-medium text-sm"
                style={{
                  minWidth: 170,
                  background: i === 0 ? "rgba(59,130,246,0.14)" : i === chain.length - 1 ? "rgba(239,68,68,0.1)" : "rgba(255,255,255,0.04)",
                  border: `1px solid ${i === 0 ? "rgba(59,130,246,0.35)" : i === chain.length - 1 ? "rgba(239,68,68,0.3)" : "rgba(255,255,255,0.08)"}`,
                  color: i === 0 ? "#60A5FA" : i === chain.length - 1 ? "#F87171" : "rgba(255,255,255,0.75)",
                }}>
                {item}
              </div>
              {i < chain.length - 1 && (
                <div className="w-px h-5" style={{ background: "linear-gradient(to bottom, rgba(59,130,246,0.4), rgba(59,130,246,0.1))" }} />
              )}
            </motion.div>
          ))}
        </div>
      </div>
      <motion.p initial="hidden" animate="visible" variants={fadeIn} custom={1.1}
        className="absolute bottom-20 left-0 right-0 text-center text-white/25 text-sm">
        Poor attendance data leads to poor decisions.
      </motion.p>
    </div>
  );
}

// ─── SLIDE 04 · Statement ───────────────────────────────────────────────────
function Slide04() {
  return (
    <div className="relative w-full h-full flex flex-col items-center justify-center overflow-hidden bg-[#070707]">
      <AmbientBackground variant="center" grain={0.055} />
      <div className="relative text-center max-w-4xl px-14 flex flex-col gap-7">
        <motion.h1 initial="hidden" animate="visible" variants={fadeUp} custom={0}
          className="font-semibold leading-tight text-white"
          style={{ fontFamily: FONT_DISPLAY, fontSize: "clamp(2rem,4.8vw,3.6rem)" }}>
          Attendance should never rely on trust.
        </motion.h1>
        <motion.div initial="hidden" animate="visible" variants={fadeUp} custom={0.65}
          className="flex flex-col items-center gap-5">
          <div className="w-14 h-px" style={{ background: "#3B82F6" }} />
          <h1 className="font-semibold leading-tight"
            style={{ fontFamily: FONT_DISPLAY, fontSize: "clamp(2rem,4.8vw,3.6rem)", color: "#3B82F6" }}>
            It should rely on verification.
          </h1>
        </motion.div>
      </div>
    </div>
  );
}

// ─── SLIDE 05 · Product Reveal (n8n-style agent node canvas) ───────────────
// Coordinate system: a 1000×600 logical canvas. SVG uses preserveAspectRatio
// "none" so it fills the slide exactly; HTML nodes are positioned with the
// matching percentages (x/1000, y/600) so everything lines up.
function Slide05() {
  const pct = (x, y) => ({ left: `${x / 10}%`, top: `${y / 6}%` });
  return (
    <div className="relative w-full h-full flex items-center justify-center overflow-hidden"
      style={{ background: "#050505" }}>
      {/* Dotted canvas texture — matches the node-editor reference */}
      <div className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: "radial-gradient(rgba(255,255,255,0.14) 1px, transparent 1px)",
          backgroundSize: "26px 26px",
        }} />
      {/* Vignette to keep focus on the central node */}
      <div className="absolute inset-0 pointer-events-none z-20"
        style={{ background: "radial-gradient(ellipse 60% 62% at 50% 34%, transparent 0%, #050505 82%)" }} />
      <GrainOverlay opacity={0.045} />

      {/* Ambient green wash, echoes the wire glow bouncing off the dark canvas */}
      <div className="absolute top-[8%] left-1/2 -translate-x-1/2 w-[46%] h-[40%] rounded-full blur-[130px] opacity-[0.1] pointer-events-none"
        style={{ background: "radial-gradient(circle, #22C55E 0%, transparent 70%)" }} />

      <div className="absolute inset-0 flex items-center justify-center" style={{ perspective: "1700px", perspectiveOrigin: "50% 20%" }}>
        <motion.div
          className="relative"
          style={{ width: "104%", height: "104%", transformStyle: "preserve-3d" }}
          initial={{ rotateX: 40, rotateZ: -7, scale: 0.9, opacity: 0 }}
          animate={{ rotateX: 25, rotateZ: -6, scale: 1, opacity: 1 }}
          transition={{ duration: 1.3, ease: [0.22, 1, 0.36, 1] }}
        >
          <svg viewBox="0 0 1000 600" preserveAspectRatio="none" className="absolute inset-0 w-full h-full pointer-events-none">
            <defs>
              <filter id="nodeGlow" x="-60%" y="-60%" width="220%" height="220%">
                <feGaussianBlur stdDeviation="8" />
              </filter>
            </defs>
            <NodeGlowLine d="M -30,300 C 160,300 190,258 340,246" delay={0.55} />
            <NodeGlowLine d="M 1030,268 C 840,268 800,246 660,246" delay={0.65} />
            <NodeGlowLine d="M 400,330 C 400,375 372,378 372,415" delay={0.95} dashed />
            <NodeGlowLine d="M 520,330 C 520,375 548,378 548,415" delay={1.05} dashed />
            <NodeGlowLine d="M 590,320 C 640,320 650,335 675,352" delay={1.15} dashed />
          </svg>

          <motion.div initial="hidden" animate="visible" variants={fadeIn} custom={1.1}
            className="absolute text-white/35 text-[11px] font-mono -translate-x-1/2" style={pct(150, 288)}>1 item</motion.div>
          <motion.div initial="hidden" animate="visible" variants={fadeIn} custom={1.2}
            className="absolute text-white/35 text-[11px] font-mono -translate-x-1/2" style={pct(850, 256)}>1 item</motion.div>

          {/* Central node card, with two stacked layers peeking out behind/above for depth */}
          <motion.div initial="hidden" animate="visible" variants={scaleIn} custom={0.35}
            className="absolute -translate-x-1/2 -translate-y-1/2 z-10" style={pct(500, 290)}>
            <div className="relative">
              {/* stack shifts up + right, since further-back layers read as receding upward on this tilted plane */}
              <div className="absolute rounded-2xl"
                style={{ inset: "-12px -12px 12px 12px", background: "rgba(255,255,255,0.025)", border: "1px solid rgba(255,255,255,0.07)" }} />
              <div className="absolute rounded-2xl"
                style={{ inset: "-6px -6px 6px 6px", background: "rgba(255,255,255,0.035)", border: "1px solid rgba(255,255,255,0.09)" }} />
              <div className="relative w-[340px] rounded-2xl px-6 py-5 flex items-center gap-4"
                style={{
                  background: "rgba(12,12,12,0.94)",
                  border: "1px solid rgba(255,255,255,0.1)",
                  borderLeft: "1px solid rgba(74,222,128,0.35)",
                  boxShadow: "0 0 70px rgba(34,197,94,0.16), -6px 0 30px rgba(34,197,94,0.08), 0 25px 50px rgba(0,0,0,0.55)",
                }}>
                <div className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)" }}>
                  <Bot size={22} className="text-white/80" />
                </div>
                <div className="flex-1 min-w-0 pr-4">
                  <div className="text-white font-semibold text-[15px] leading-tight">Watchman</div>
                  <div className="text-white/35 text-xs mt-0.5">Attendance Agent</div>
                </div>
                {/* corner check — no filled badge, just a small glowing glyph like the reference */}
                <div className="absolute top-3.5 right-4">
                  <Check size={14} className="text-green-400" strokeWidth={3}
                    style={{ filter: "drop-shadow(0 0 5px rgba(74,222,128,0.7))" }} />
                </div>
              </div>
              {/* bottom connector nub, centered under the card where the sub-wires fork */}
              <div className="absolute w-4 h-4 rounded-full flex items-center justify-center text-white/50 text-[10px]"
                style={{ left: 162, bottom: -8, background: "#0d0d0d", border: "1px solid rgba(255,255,255,0.18)" }}>+</div>
            </div>
          </motion.div>

          <motion.div initial="hidden" animate="visible" variants={fadeUp} custom={1.25}
            className="absolute text-white/40 text-xs -translate-x-1/2 text-center" style={pct(372, 425)}>Chat model</motion.div>
          <motion.div initial="hidden" animate="visible" variants={fadeUp} custom={1.3}
            className="absolute text-white/40 text-xs -translate-x-1/2 text-center" style={pct(548, 425)}>Memory</motion.div>
          <motion.div initial="hidden" animate="visible" variants={fadeUp} custom={1.35}
            className="absolute text-white/28 text-xs -translate-x-1/2 flex items-center gap-1.5" style={pct(700, 358)}>
            Tool
            <span className="w-4 h-4 rounded-full flex items-center justify-center text-white/40 text-[10px]"
              style={{ background: "#0d0d0d", border: "1px solid rgba(255,255,255,0.18)" }}>+</span>
          </motion.div>

          <motion.div initial="hidden" animate="visible" variants={fadeUp} custom={1.4}
            className="absolute -translate-x-1/2" style={pct(300, 555)}>
            <div className="w-[190px] rounded-t-2xl px-4 pt-4 pb-8 flex items-center gap-3"
              style={{ background: "rgba(13,13,13,0.92)", border: "1px solid rgba(255,255,255,0.08)", borderBottom: "none" }}>
              <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)" }}>
                <Eye size={15} className="text-white/60" />
              </div>
              <div className="text-white/55 text-xs font-medium">Face Model</div>
            </div>
          </motion.div>
          <motion.div initial="hidden" animate="visible" variants={fadeUp} custom={1.45}
            className="absolute -translate-x-1/2" style={pct(680, 555)}>
            <div className="w-[190px] rounded-t-2xl px-4 pt-4 pb-8 flex items-center gap-3"
              style={{ background: "rgba(13,13,13,0.92)", border: "1px solid rgba(255,255,255,0.08)", borderBottom: "none" }}>
              <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                style={{ background: "rgba(59,130,246,0.1)", border: "1px solid rgba(59,130,246,0.22)" }}>
                <MapPin size={15} className="text-blue-400" />
              </div>
              <div className="text-white/55 text-xs font-medium">Geofence</div>
            </div>
          </motion.div>
        </motion.div>
      </div>

      <motion.div initial="hidden" animate="visible" variants={blurIn} custom={0}
        className="absolute top-[9%] left-1/2 -translate-x-1/2 z-30 text-blue-400/60 text-[11px] font-semibold tracking-[0.45em] uppercase">
        Introducing
      </motion.div>
      <motion.div initial="hidden" animate="visible" variants={fadeUp} custom={1.55}
        className="absolute bottom-[7%] left-1/2 -translate-x-1/2 z-30 text-center">
        <div className="text-white/70 text-sm font-medium">Attendance Intelligence Platform</div>
        <div className="text-white/25 text-xs mt-1">Face AI · Dynamic QR · Geofencing</div>
      </motion.div>
    </div>
  );
}

// ─── SLIDE 06 · Three Pillars ───────────────────────────────────────────────
function Slide06() {
  const pillars = [
    { icon: Eye, label: "Face Verification", desc: "AI-powered biometric identity confirmation in real time" },
    { icon: QrCode, label: "Dynamic QR", desc: "Encrypted, session-unique, time-expiring attendance codes" },
    { icon: MapPin, label: "Geofencing", desc: "Location-bound presence checks at classroom precision" },
  ];
  return (
    <div className="relative w-full h-full flex flex-col items-center justify-center overflow-hidden bg-[#070707]">
      <AmbientBackground variant="default" />
      <div className="relative w-full max-w-5xl px-14 flex flex-col gap-12">
        <motion.div initial="hidden" animate="visible" variants={fadeUp} custom={0} className="text-center">
          <div className="text-blue-500 text-[11px] font-semibold tracking-[0.3em] uppercase mb-3">Core Technology</div>
          <h1 className="text-white font-bold" style={{ fontFamily: FONT_DISPLAY, fontSize: "clamp(2rem,4.5vw,3.4rem)" }}>
            Three Pillars of Trust
          </h1>
        </motion.div>
        <div className="grid grid-cols-3 gap-7 relative">
          <div className="absolute top-1/2 left-[calc(16.67%+1.75rem)] right-[calc(16.67%+1.75rem)] h-px -translate-y-1/2"
            style={{ background: "linear-gradient(to right, rgba(59,130,246,0.3), rgba(59,130,246,0.7), rgba(59,130,246,0.3))" }} />
          {pillars.map((p, i) => (
            <motion.div key={i} initial="hidden" animate="visible" variants={scaleIn} custom={0.25 + i * 0.14}
              className="flex flex-col items-center gap-5 text-center p-8 rounded-2xl relative"
              style={{ background: "rgba(255,255,255,0.025)", border: "1px solid rgba(59,130,246,0.18)" }}>
              <div className="w-16 h-16 rounded-2xl flex items-center justify-center"
                style={{ background: "rgba(59,130,246,0.1)", border: "1px solid rgba(59,130,246,0.28)", boxShadow: "0 0 22px rgba(59,130,246,0.12)" }}>
                <p.icon size={26} style={{ color: "#3B82F6" }} />
              </div>
              <div>
                <div className="text-white font-semibold text-base mb-2">{p.label}</div>
                <div className="text-white/35 text-sm leading-relaxed">{p.desc}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── SLIDE 07 · Face Verification ──────────────────────────────────────────
function Slide07() {
  const features = ["AI Landmark Detection", "Identity Verification", "99%+ Accuracy", "Fast Authentication", "Secure Recognition"];
  return (
    <div className="relative w-full h-full flex flex-col items-center justify-center overflow-hidden bg-[#070707]">
      <AmbientBackground variant="split" />
      <div className="relative w-full max-w-5xl px-16 grid grid-cols-2 gap-16 items-center">
        <motion.div initial="hidden" animate="visible" variants={scaleIn} custom={0}
          className="flex items-center justify-center">
          <div className="relative w-72 h-72">
            <div className="absolute inset-0 rounded-full blur-2xl opacity-15" style={{ background: "#3B82F6" }} />
            <svg viewBox="0 0 280 280" className="w-full h-full relative">
              <ellipse cx="140" cy="128" rx="72" ry="87" fill="none" stroke="rgba(59,130,246,0.25)" strokeWidth="1" />
              {[88, 108, 128, 148, 168, 188].map((y, i) => (
                <line key={`h${i}`} x1="76" y1={y} x2="204" y2={y} stroke="rgba(59,130,246,0.12)" strokeWidth="0.5" />
              ))}
              {[94, 113, 132, 151, 170, 189].map((x, i) => (
                <line key={`v${i}`} x1={x} y1="54" x2={x} y2="218" stroke="rgba(59,130,246,0.12)" strokeWidth="0.5" />
              ))}
              {[[118, 112], [162, 112], [140, 138], [123, 163], [140, 168], [157, 163], [88, 108], [192, 108], [140, 72]].map(([cx, cy], i) => (
                <circle key={i} cx={cx} cy={cy} r="3" fill="#3B82F6" opacity="0.75" />
              ))}
              <motion.line x1="74" x2="206" y1="68" y2="68" stroke="#3B82F6" strokeWidth="1.5" opacity="0.7"
                animate={{ y1: [68, 208, 68], y2: [68, 208, 68] }}
                transition={{ duration: 3.2, repeat: Infinity, ease: "linear" }} />
              <path d="M74,58 L74,74 M74,58 L90,58" stroke="#3B82F6" strokeWidth="1.4" fill="none" />
              <path d="M206,58 L190,58 M206,58 L206,74" stroke="#3B82F6" strokeWidth="1.4" fill="none" />
              <path d="M74,218 L74,202 L90,202" stroke="#3B82F6" strokeWidth="1.4" fill="none" />
              <path d="M206,218 L206,202 L190,202" stroke="#3B82F6" strokeWidth="1.4" fill="none" />
              <motion.circle cx="212" cy="58" r="16" fill="rgba(34,197,94,0.12)" stroke="#22C55E" strokeWidth="1.5"
                initial={{ opacity: 0, scale: 0 }} animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1.1, duration: 0.4 }} />
              <motion.path d="M206,58 L210,62 L219,53" stroke="#22C55E" strokeWidth="2" fill="none"
                initial={{ pathLength: 0 }} animate={{ pathLength: 1 }}
                transition={{ delay: 1.5, duration: 0.4 }} />
            </svg>
          </div>
        </motion.div>
        <div className="flex flex-col gap-6">
          <motion.div initial="hidden" animate="visible" variants={fadeUp} custom={0}>
            <div className="text-blue-500 text-[11px] font-semibold tracking-[0.3em] uppercase mb-3">Pillar One</div>
            <h1 className="text-white font-bold mb-3" style={{ fontFamily: FONT_DISPLAY, fontSize: "clamp(1.8rem,3.5vw,2.8rem)" }}>
              Face Verification
            </h1>
            <p className="text-white/40 text-sm leading-relaxed">
              Real-time AI facial recognition with landmark detection ensures only the registered student can mark attendance — no photos, no proxies.
            </p>
          </motion.div>
          <div className="flex flex-col gap-3 mt-1">
            {features.map((f, i) => (
              <motion.div key={i} initial="hidden" animate="visible" variants={fadeUp} custom={0.3 + i * 0.09}
                className="flex items-center gap-3">
                <div className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0"
                  style={{ background: "rgba(34,197,94,0.12)", border: "1px solid rgba(34,197,94,0.28)" }}>
                  <Check size={10} className="text-green-400" />
                </div>
                <span className="text-white/65 text-sm">{f}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── SLIDE 08 · Session-Based QR ────────────────────────────────────────────
function Slide08() {
  const [tick, setTick] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setTick(t => (t + 1) % 5), 750);
    return () => clearInterval(id);
  }, []);
  const cells = Array.from({ length: 7 }, (_, r) =>
    Array.from({ length: 7 }, (_, c) => {
      const corner = (r < 2 && c < 2) || (r < 2 && c > 4) || (r > 4 && c < 2);
      return corner || ((r + c + tick) % 2 === 0 && Math.random() > 0.3);
    })
  );
  return (
    <div className="relative w-full h-full flex flex-col items-center justify-center overflow-hidden bg-[#070707]">
      <AmbientBackground variant="default" />
      <div className="relative w-full max-w-5xl px-16 grid grid-cols-2 gap-16 items-center">
        <div className="flex flex-col gap-7">
          <motion.div initial="hidden" animate="visible" variants={fadeUp} custom={0}>
            <div className="text-blue-500 text-[11px] font-semibold tracking-[0.3em] uppercase mb-3">Pillar Two</div>
            <h1 className="text-white font-bold mb-3" style={{ fontFamily: FONT_DISPLAY, fontSize: "clamp(1.8rem,3.5vw,2.8rem)" }}>
              Session-Based QR
            </h1>
          </motion.div>
          <div className="grid grid-cols-2 gap-4">
            <motion.div initial="hidden" animate="visible" variants={fadeUp} custom={0.3}
              className="p-5 rounded-2xl"
              style={{ background: "rgba(239,68,68,0.04)", border: "1px solid rgba(239,68,68,0.18)" }}>
              <div className="text-red-400 text-xs font-semibold mb-3 flex items-center gap-1.5">
                <X size={11} /> Static QR
              </div>
              {["Shared freely", "Reusable forever", "Fraud-prone"].map((l, i) => (
                <div key={i} className="text-white/35 text-xs mb-1.5">→ {l}</div>
              ))}
            </motion.div>
            <motion.div initial="hidden" animate="visible" variants={fadeUp} custom={0.42}
              className="p-5 rounded-2xl"
              style={{ background: "rgba(59,130,246,0.05)", border: "1px solid rgba(59,130,246,0.2)" }}>
              <div className="text-blue-400 text-xs font-semibold mb-3 flex items-center gap-1.5">
                <Check size={11} /> Dynamic QR
              </div>
              {["AES-256 encrypted", "Unique per session", "Expires in seconds"].map((l, i) => (
                <div key={i} className="text-white/70 text-xs mb-1.5">→ {l}</div>
              ))}
            </motion.div>
          </div>
        </div>
        <motion.div initial="hidden" animate="visible" variants={scaleIn} custom={0.2}
          className="flex flex-col items-center gap-6">
          <div className="relative w-48 h-48 rounded-2xl flex items-center justify-center"
            style={{ background: "rgba(59,130,246,0.04)", border: "1px solid rgba(59,130,246,0.25)" }}>
            <svg viewBox="0 0 140 140" width="160" height="160">
              <rect x="4" y="4" width="38" height="38" rx="4" fill="none" stroke="#3B82F6" strokeWidth="2" />
              <rect x="10" y="10" width="26" height="26" rx="2" fill="#3B82F6" opacity="0.85" />
              <rect x="98" y="4" width="38" height="38" rx="4" fill="none" stroke="#3B82F6" strokeWidth="2" />
              <rect x="104" y="10" width="26" height="26" rx="2" fill="#3B82F6" opacity="0.85" />
              <rect x="4" y="98" width="38" height="38" rx="4" fill="none" stroke="#3B82F6" strokeWidth="2" />
              <rect x="10" y="104" width="26" height="26" rx="2" fill="#3B82F6" opacity="0.85" />
              {cells.map((row, r) =>
                row.map((filled, c) => {
                  if ((r < 2 && c < 2) || (r < 2 && c > 4) || (r > 4 && c < 2)) return null;
                  return filled ? (
                    <rect key={`${r}-${c}`} x={c * 18 + 4} y={r * 18 + 4} width={14} height={14} rx={2}
                      fill="#3B82F6" opacity={0.7} />
                  ) : null;
                })
              )}
            </svg>
          </div>
          <div className="flex items-center gap-2.5">
            <motion.div className="w-3.5 h-3.5 rounded-full border-2 border-blue-500"
              animate={{ rotate: 360 }}
              transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
              style={{ borderTopColor: "transparent" }} />
            <span className="text-white/40 text-xs">Regenerates every 3 seconds</span>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

// ─── SLIDE 09 · Geofencing ──────────────────────────────────────────────────
function Slide09() {
  return (
    <div className="relative w-full h-full flex flex-col items-center justify-center overflow-hidden bg-[#070707]">
      <AmbientBackground variant="split" />
      <div className="relative w-full max-w-5xl px-16 grid grid-cols-2 gap-16 items-center">
        <motion.div initial="hidden" animate="visible" variants={scaleIn} custom={0}
          className="relative h-72 rounded-2xl overflow-hidden"
          style={{ background: "rgba(59,130,246,0.025)", border: "1px solid rgba(59,130,246,0.15)" }}>
          <svg viewBox="0 0 320 240" className="w-full h-full">
            {Array.from({ length: 13 }, (_, i) => (
              <line key={`hg${i}`} x1="0" y1={i * 20} x2="320" y2={i * 20} stroke="rgba(59,130,246,0.07)" strokeWidth="0.5" />
            ))}
            {Array.from({ length: 17 }, (_, i) => (
              <line key={`vg${i}`} x1={i * 20} y1="0" x2={i * 20} y2="240" stroke="rgba(59,130,246,0.07)" strokeWidth="0.5" />
            ))}
            <rect x="60" y="40" width="200" height="160" rx="8"
              fill="rgba(59,130,246,0.04)" stroke="rgba(59,130,246,0.35)" strokeWidth="1.5" strokeDasharray="6 3" />
            <rect x="100" y="70" width="120" height="100" rx="4"
              fill="rgba(59,130,246,0.06)" stroke="rgba(59,130,246,0.25)" strokeWidth="1" />
            <rect x="130" y="100" width="60" height="45" rx="2"
              fill="rgba(59,130,246,0.1)" stroke="#3B82F6" strokeWidth="1.5" />
            <motion.path d="M160,122 L160,84 A38,38 0 0,1 196,140 Z"
              fill="rgba(59,130,246,0.07)" stroke="rgba(59,130,246,0.25)" strokeWidth="0.5"
              animate={{ rotate: [0, 360] }}
              transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
              style={{ transformOrigin: "160px 122px" }} />
            <circle cx="152" cy="116" r="6" fill="#22C55E" />
            <circle cx="152" cy="116" r="12" fill="rgba(34,197,94,0.15)" stroke="rgba(34,197,94,0.4)" strokeWidth="0.8" />
            <circle cx="32" cy="125" r="6" fill="#EF4444" />
            <circle cx="32" cy="125" r="12" fill="rgba(239,68,68,0.15)" stroke="rgba(239,68,68,0.4)" strokeWidth="0.8" />
          </svg>
          <div className="absolute bottom-3 left-4 flex flex-col gap-1">
            <div className="flex items-center gap-1.5 text-xs text-green-400">
              <div className="w-2.5 h-2.5 rounded-full bg-green-400" /> Inside boundary — approved
            </div>
            <div className="flex items-center gap-1.5 text-xs text-red-400">
              <div className="w-2.5 h-2.5 rounded-full bg-red-400" /> Outside boundary — denied
            </div>
          </div>
        </motion.div>
        <div className="flex flex-col gap-6">
          <motion.div initial="hidden" animate="visible" variants={fadeUp} custom={0}>
            <div className="text-blue-500 text-[11px] font-semibold tracking-[0.3em] uppercase mb-3">Pillar Three</div>
            <h1 className="text-white font-bold mb-3" style={{ fontFamily: FONT_DISPLAY, fontSize: "clamp(1.8rem,3.5vw,2.8rem)" }}>
              Geofencing
            </h1>
            <p className="text-white/40 text-sm leading-relaxed">
              GPS and network-based location verification confirms students are physically present within the authorized classroom boundary.
            </p>
          </motion.div>
          {[{ icon: Globe, label: "Satellite-grade precision" }, { icon: MapPin, label: "Classroom-level accuracy" }, { icon: Zap, label: "Real-time boundary enforcement" }].map(({ icon: Icon, label }, i) => (
            <motion.div key={i} initial="hidden" animate="visible" variants={fadeUp} custom={0.35 + i * 0.1}
              className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{ background: "rgba(59,130,246,0.08)", border: "1px solid rgba(59,130,246,0.18)" }}>
                <Icon size={14} style={{ color: "#3B82F6" }} />
              </div>
              <span className="text-white/65 text-sm">{label}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── SLIDE 10 · How It Works ────────────────────────────────────────────────
function Slide10() {
  const steps = [
    { icon: Smartphone, label: "Student", sub: "Opens app" },
    { icon: Eye, label: "Face Scan", sub: "AI verifies" },
    { icon: QrCode, label: "QR Scan", sub: "Dynamic code" },
    { icon: MapPin, label: "Location", sub: "Geofence OK" },
    { icon: Check, label: "Recorded", sub: "Confirmed" },
    { icon: Monitor, label: "Dashboard", sub: "Live update" },
  ];
  return (
    <div className="relative w-full h-full flex flex-col items-center justify-center overflow-hidden bg-[#070707]">
      <AmbientBackground variant="center" />
      <div className="relative w-full max-w-5xl px-10 flex flex-col gap-12">
        <motion.div initial="hidden" animate="visible" variants={fadeUp} custom={0} className="text-center">
          <div className="text-blue-500 text-[11px] font-semibold tracking-[0.3em] uppercase mb-3">The Process</div>
          <h1 className="text-white font-bold" style={{ fontFamily: FONT_DISPLAY, fontSize: "clamp(2rem,4.5vw,3.4rem)" }}>
            How It Works
          </h1>
        </motion.div>
        <div className="flex items-center justify-between relative">
          <div className="absolute top-8 left-[calc(8.3%+0.5rem)] right-[calc(8.3%+0.5rem)] h-px"
            style={{ background: "linear-gradient(to right, transparent, rgba(59,130,246,0.5), rgba(59,130,246,0.9), rgba(59,130,246,0.9), rgba(59,130,246,0.5), transparent)" }} />
          {steps.map((step, i) => (
            <motion.div key={i} initial="hidden" animate="visible" variants={fadeUp} custom={0.2 + i * 0.1}
              className="flex flex-col items-center gap-3 z-10" style={{ width: "16.66%" }}>
              <div className="w-16 h-16 rounded-2xl flex items-center justify-center"
                style={{
                  background: i === steps.length - 1 ? "rgba(59,130,246,0.18)" : "rgba(255,255,255,0.04)",
                  border: `1px solid ${i === steps.length - 1 ? "rgba(59,130,246,0.45)" : "rgba(255,255,255,0.08)"}`,
                  boxShadow: i === steps.length - 1 ? "0 0 18px rgba(59,130,246,0.18)" : "none",
                }}>
                <step.icon size={22} style={{ color: i === steps.length - 1 ? "#3B82F6" : "rgba(255,255,255,0.55)" }} />
              </div>
              <div className="text-center">
                <div className="text-white text-xs font-semibold">{step.label}</div>
                <div className="text-white/30 text-xs">{step.sub}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── SLIDE 11 · Security ────────────────────────────────────────────────────
function Slide11() {
  const layers = [
    { label: "Identity", desc: "Who you are", color: "#3B82F6" },
    { label: "Session", desc: "When & what", color: "#8B5CF6" },
    { label: "Location", desc: "Where you are", color: "#06B6D4" },
  ];
  return (
    <div className="relative w-full h-full flex flex-col items-center justify-center overflow-hidden bg-[#070707]">
      <AmbientBackground variant="split" />
      <div className="relative w-full max-w-5xl px-16 grid grid-cols-2 gap-16 items-center">
        <motion.div initial="hidden" animate="visible" variants={scaleIn} custom={0}
          className="flex items-center justify-center">
          <div className="relative w-72 h-72 flex items-center justify-center">
            {[124, 92, 60].map((r, i) => (
              <motion.div key={i} className="absolute rounded-full border"
                style={{ width: r * 2, height: r * 2, borderColor: layers[i].color + "28", background: layers[i].color + "06" }}
                initial={{ scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.15 + i * 0.18, duration: 0.5 }} />
            ))}
            <motion.div className="w-20 h-20 rounded-2xl flex items-center justify-center z-10"
              style={{ background: "rgba(59,130,246,0.14)", border: "1px solid rgba(59,130,246,0.38)", boxShadow: "0 0 32px rgba(59,130,246,0.2)" }}
              initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.7, type: "spring" }}>
              <Shield size={32} style={{ color: "#3B82F6" }} />
            </motion.div>
            {layers.map((layer, i) => {
              const a = (i * 120 - 90) * (Math.PI / 180);
              const r = 112;
              const x = Math.cos(a) * r; const y = Math.sin(a) * r;
              return (
                <motion.div key={i} className="absolute flex flex-col items-center"
                  style={{ left: "50%", top: "50%", transform: `translate(calc(-50% + ${x}px), calc(-50% + ${y}px))` }}
                  initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.55 + i * 0.1 }}>
                  <div className="text-xs font-semibold" style={{ color: layer.color }}>{layer.label}</div>
                  <div className="text-white/30 text-[10px]">{layer.desc}</div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
        <div className="flex flex-col gap-6">
          <motion.div initial="hidden" animate="visible" variants={fadeUp} custom={0}>
            <div className="text-blue-500 text-[11px] font-semibold tracking-[0.3em] uppercase mb-3">Security Model</div>
            <h1 className="text-white font-bold mb-3" style={{ fontFamily: FONT_DISPLAY, fontSize: "clamp(1.8rem,3.5vw,2.8rem)" }}>
              Triple-Layer<br />Security
            </h1>
            <p className="text-white/40 text-sm leading-relaxed">
              Three independent verification layers must all pass before any attendance record is written. Zero single points of failure.
            </p>
          </motion.div>
          <motion.div initial="hidden" animate="visible" variants={fadeUp} custom={0.5}
            className="p-4 rounded-2xl text-center"
            style={{ background: "rgba(59,130,246,0.07)", border: "1px solid rgba(59,130,246,0.18)" }}>
            <div className="text-blue-300 font-semibold">Trusted Attendance</div>
            <div className="text-white/30 text-sm mt-1">Identity × Session × Location</div>
          </motion.div>
          <motion.div initial="hidden" animate="visible" variants={fadeUp} custom={0.65}
            className="flex items-center gap-3">
            <Lock size={14} className="text-blue-400/60" />
            <span className="text-white/35 text-sm">End-to-end encrypted attendance records</span>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

// ─── SLIDE 12 · Administrator Dashboard ─────────────────────────────────────
function Slide12() {
  const cards = [
    { label: "Attendance Rate", value: "94.2%", delta: "+2.1% this month", color: "#3B82F6" },
    { label: "Active Courses", value: "247", delta: "+12 new", color: "#8B5CF6" },
    { label: "Live Sessions", value: "18", delta: "Running now", color: "#22C55E" },
    { label: "Students", value: "12,450", delta: "Enrolled", color: "#F59E0B" },
    { label: "Lecturers", value: "384", delta: "Active", color: "#06B6D4" },
    { label: "Analytics", value: "Real-time", delta: "Continuously updated", color: "#F97316" },
  ];
  return (
    <div className="relative w-full h-full flex flex-col items-center justify-center overflow-hidden bg-[#070707]">
      <AmbientBackground variant="default" />
      <div className="relative w-full max-w-5xl px-10 flex flex-col gap-8">
        <motion.div initial="hidden" animate="visible" variants={fadeUp} custom={0}>
          <div className="text-blue-500 text-[11px] font-semibold tracking-[0.3em] uppercase mb-2">Management Console</div>
          <h1 className="text-white font-bold" style={{ fontFamily: FONT_DISPLAY, fontSize: "clamp(2rem,4.5vw,3.2rem)" }}>
            Administrator Dashboard
          </h1>
        </motion.div>
        <motion.div initial="hidden" animate="visible" variants={scaleIn} custom={0.2}
          className="rounded-2xl overflow-hidden"
          style={{ background: "rgba(255,255,255,0.018)", border: "1px solid rgba(255,255,255,0.07)" }}>
          <div className="flex items-center gap-2 px-4 py-3 border-b" style={{ borderColor: "rgba(255,255,255,0.05)" }}>
            <div className="w-3 h-3 rounded-full" style={{ background: "rgba(239,68,68,0.5)" }} />
            <div className="w-3 h-3 rounded-full" style={{ background: "rgba(245,158,11,0.5)" }} />
            <div className="w-3 h-3 rounded-full" style={{ background: "rgba(34,197,94,0.5)" }} />
            <div className="flex-1 mx-4 h-5 rounded-md" style={{ background: "rgba(255,255,255,0.04)" }} />
          </div>
          <div className="p-5 grid grid-cols-3 gap-4">
            {cards.map((card, i) => (
              <motion.div key={i} initial="hidden" animate="visible" variants={scaleIn} custom={0.3 + i * 0.07}
                className="p-4 rounded-xl"
                style={{ background: "rgba(255,255,255,0.028)", border: "1px solid rgba(255,255,255,0.055)" }}>
                <div className="text-white/35 text-xs mb-2">{card.label}</div>
                <div className="text-white text-2xl font-bold mb-1"
                  style={{ fontFamily: "'SF Mono', monospace" }}>{card.value}</div>
                <div className="text-xs font-medium" style={{ color: card.color }}>{card.delta}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}

// ─── SLIDE 13 · Analytics ───────────────────────────────────────────────────
function Slide13() {
  const aData = [
    { w: "W1", r: 78 }, { w: "W2", r: 82 }, { w: "W3", r: 85 }, { w: "W4", r: 80 },
    { w: "W5", r: 88 }, { w: "W6", r: 91 }, { w: "W7", r: 87 }, { w: "W8", r: 94 },
  ];
  const bData = [
    { d: "CS", r: 94 }, { d: "ENG", r: 89 }, { d: "BUS", r: 82 },
    { d: "MED", r: 96 }, { d: "LAW", r: 87 },
  ];
  return (
    <div className="relative w-full h-full flex flex-col items-center justify-center overflow-hidden bg-[#070707]">
      <AmbientBackground variant="default" />
      <div className="relative w-full max-w-5xl px-10 flex flex-col gap-7">
        <motion.div initial="hidden" animate="visible" variants={fadeUp} custom={0}>
          <div className="text-blue-500 text-[11px] font-semibold tracking-[0.3em] uppercase mb-2">Intelligence Layer</div>
          <h1 className="text-white font-bold" style={{ fontFamily: FONT_DISPLAY, fontSize: "clamp(2rem,4.5vw,3.2rem)" }}>
            Real-time Analytics
          </h1>
        </motion.div>
        <div className="grid grid-cols-2 gap-5">
          {[
            { title: "Attendance Trend", chart: "area" },
            { title: "Department Comparison", chart: "bar" },
          ].map(({ title, chart }, i) => (
            <motion.div key={i} initial="hidden" animate="visible" variants={fadeUp} custom={0.25 + i * 0.12}
              className="p-5 rounded-2xl"
              style={{ background: "rgba(255,255,255,0.018)", border: "1px solid rgba(255,255,255,0.06)" }}>
              <div className="text-white/40 text-xs mb-4">{title}</div>
              <ResponsiveContainer width="100%" height={130}>
                {chart === "area" ? (
                  <AreaChart data={aData}>
                    <defs>
                      <linearGradient id="ag" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.28} />
                        <stop offset="95%" stopColor="#3B82F6" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                    <XAxis dataKey="w" tick={{ fill: "rgba(255,255,255,0.25)", fontSize: 10 }} axisLine={false} tickLine={false} />
                    <YAxis domain={[70, 100]} tick={{ fill: "rgba(255,255,255,0.25)", fontSize: 10 }} axisLine={false} tickLine={false} />
                    <Tooltip contentStyle={{ background: "#111", border: "1px solid rgba(59,130,246,0.3)", borderRadius: 8, fontSize: 11 }} />
                    <Area type="monotone" dataKey="r" stroke="#3B82F6" strokeWidth={2} fill="url(#ag)" />
                  </AreaChart>
                ) : (
                  <BarChart data={bData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                    <XAxis dataKey="d" tick={{ fill: "rgba(255,255,255,0.25)", fontSize: 10 }} axisLine={false} tickLine={false} />
                    <YAxis domain={[70, 100]} tick={{ fill: "rgba(255,255,255,0.25)", fontSize: 10 }} axisLine={false} tickLine={false} />
                    <Tooltip contentStyle={{ background: "#111", border: "1px solid rgba(59,130,246,0.3)", borderRadius: 8, fontSize: 11 }} />
                    <Bar dataKey="r" fill="#3B82F6" radius={[3, 3, 0, 0]} opacity={0.8} />
                  </BarChart>
                )}
              </ResponsiveContainer>
            </motion.div>
          ))}
        </div>
        <div className="grid grid-cols-3 gap-4">
          {[
            { label: "Peak Hours", value: "9–11 AM", icon: "📈" },
            { label: "Risk Alerts", value: "3 at-risk students", icon: "⚠️" },
            { label: "Avg Accuracy", value: "99.3%", icon: "🎯" },
          ].map((s, i) => (
            <motion.div key={i} initial="hidden" animate="visible" variants={fadeUp} custom={0.55 + i * 0.08}
              className="flex items-center gap-3 p-3 rounded-xl"
              style={{ background: "rgba(59,130,246,0.05)", border: "1px solid rgba(59,130,246,0.1)" }}>
              <span className="text-lg">{s.icon}</span>
              <div>
                <div className="text-white/35 text-xs">{s.label}</div>
                <div className="text-white font-semibold text-sm">{s.value}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── SLIDE 14 · Scalability ──────────────────────────────────────────────────
function Slide14() {
  const levels = ["Single Institution", "District", "National", "Global"];
  const worldDots = [
    [60, 68], [75, 63], [82, 73], [70, 78], [88, 83], [96, 78], [64, 88],
    [156, 58], [166, 56], [171, 63], [162, 68], [177, 66], [182, 60],
    [202, 58], [217, 53], [227, 63], [232, 68], [242, 73], [252, 68], [237, 58], [262, 63],
    [166, 88], [172, 98], [177, 108], [167, 113], [177, 118], [162, 103],
    [97, 113], [102, 118], [107, 128], [97, 123], [112, 123],
    [241, 113], [251, 118], [246, 108], [256, 113],
  ];
  return (
    <div className="relative w-full h-full flex flex-col items-center justify-center overflow-hidden bg-[#070707]">
      <AmbientBackground variant="center" />
      <div className="relative w-full max-w-5xl px-16 grid grid-cols-2 gap-16 items-center">
        <motion.div initial="hidden" animate="visible" variants={scaleIn} custom={0}>
          <svg viewBox="0 0 320 195" className="w-full">
            {worldDots.map(([x, y], i) => (
              <motion.circle key={i} cx={x} cy={y} r={2.2} fill="#3B82F6"
                initial={{ opacity: 0 }} animate={{ opacity: 0.55 }}
                transition={{ delay: 0.4 + i * 0.025 }} />
            ))}
            {[[80, 72, 158, 62], [158, 62, 232, 64], [158, 62, 170, 98], [80, 72, 100, 118]].map(([x1, y1, x2, y2], i) => (
              <motion.path key={i} d={`M${x1},${y1} Q${(x1 + x2) / 2},${Math.min(y1, y2) - 20} ${x2},${y2}`}
                stroke="#3B82F6" strokeWidth={0.9} fill="none" opacity={0.25}
                initial={{ pathLength: 0 }} animate={{ pathLength: 1 }}
                transition={{ delay: 1 + i * 0.2, duration: 0.9 }} />
            ))}
          </svg>
        </motion.div>
        <div className="flex flex-col gap-6">
          <motion.div initial="hidden" animate="visible" variants={fadeUp} custom={0}>
            <div className="text-blue-500 text-[11px] font-semibold tracking-[0.3em] uppercase mb-3">Architecture</div>
            <h1 className="text-white font-bold mb-3" style={{ fontFamily: FONT_DISPLAY, fontSize: "clamp(1.8rem,3.5vw,2.8rem)" }}>
              Built for Growth
            </h1>
            <p className="text-white/40 text-sm leading-relaxed">
              Multi-tenant architecture scales from a single campus to national deployments without re-engineering.
            </p>
          </motion.div>
          <div className="flex flex-col gap-3">
            {levels.map((level, i) => (
              <motion.div key={i} initial="hidden" animate="visible" variants={fadeUp} custom={0.3 + i * 0.1}
                className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full flex-shrink-0"
                  style={{ background: `rgba(59,130,246,${0.35 + i * 0.2})` }} />
                <div className="h-8 rounded-xl flex items-center px-4 text-sm"
                  style={{
                    width: `${38 + i * 16}%`,
                    background: `rgba(59,130,246,${0.04 + i * 0.035})`,
                    border: `1px solid rgba(59,130,246,${0.1 + i * 0.07})`,
                    color: `rgba(255,255,255,${0.45 + i * 0.14})`,
                  }}>
                  {level}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── SLIDE 15 · Who Benefits ────────────────────────────────────────────────
function Slide15() {
  const cards = [
    { icon: GraduationCap, label: "Universities", desc: "Campus management, department analytics, compliance reporting" },
    { icon: Building, label: "Schools", desc: "Student safety, parent notifications, district visibility" },
    { icon: Briefcase, label: "Corporate Training", desc: "Employee development tracking, certification management" },
    { icon: Globe, label: "Government", desc: "Civil service training, public sector compliance, audit trails" },
  ];
  return (
    <div className="relative w-full h-full flex flex-col items-center justify-center overflow-hidden bg-[#070707]">
      <AmbientBackground variant="default" />
      <div className="relative w-full max-w-5xl px-10 flex flex-col gap-10">
        <motion.div initial="hidden" animate="visible" variants={fadeUp} custom={0} className="text-center">
          <div className="text-blue-500 text-[11px] font-semibold tracking-[0.3em] uppercase mb-3">Market</div>
          <h1 className="text-white font-bold" style={{ fontFamily: FONT_DISPLAY, fontSize: "clamp(2rem,4.5vw,3.4rem)" }}>
            Who Benefits
          </h1>
        </motion.div>
        <div className="grid grid-cols-4 gap-5">
          {cards.map((card, i) => (
            <motion.div key={i}
              initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + i * 0.12, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -5, borderColor: "rgba(59,130,246,0.32)" }}
              className="flex flex-col gap-4 p-6 rounded-2xl cursor-default"
              style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)" }}>
              <div className="w-12 h-12 rounded-xl flex items-center justify-center"
                style={{ background: "rgba(59,130,246,0.09)", border: "1px solid rgba(59,130,246,0.18)" }}>
                <card.icon size={22} style={{ color: "#3B82F6" }} />
              </div>
              <div>
                <div className="text-white font-semibold mb-2">{card.label}</div>
                <div className="text-white/32 text-xs leading-relaxed">{card.desc}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── SLIDE 16 · Technology Stack ─────────────────────────────────────────────
function Slide16() {
  const layers = [
    { label: "Frontend", items: ["React", "Next.js", "Mobile SDK"] },
    { label: "Backend", items: ["Node.js", "Python", "GraphQL API"] },
    { label: "AI / Recognition", items: ["TensorFlow", "Face API", "Edge ML"] },
    { label: "Database", items: ["PostgreSQL", "Redis", "TimescaleDB"] },
    { label: "Cloud", items: ["AWS / GCP", "CDN", "Edge Nodes"] },
    { label: "Analytics", items: ["Kafka", "Apache Spark", "Grafana"] },
  ];
  const icons = [Monitor, Server, Cpu, Database, Cloud, Network];
  return (
    <div className="relative w-full h-full flex flex-col items-center justify-center overflow-hidden bg-[#070707]">
      <AmbientBackground variant="default" />
      <div className="relative w-full max-w-5xl px-10 flex flex-col gap-8">
        <motion.div initial="hidden" animate="visible" variants={fadeUp} custom={0}>
          <div className="text-blue-500 text-[11px] font-semibold tracking-[0.3em] uppercase mb-2">Architecture</div>
          <h1 className="text-white font-bold" style={{ fontFamily: FONT_DISPLAY, fontSize: "clamp(2rem,4.5vw,3.2rem)" }}>
            Technology Stack
          </h1>
        </motion.div>
        <div className="grid grid-cols-3 gap-4">
          {layers.map((layer, i) => {
            const Icon = icons[i];
            return (
              <motion.div key={i} initial="hidden" animate="visible" variants={fadeUp} custom={0.2 + i * 0.07}
                className="p-5 rounded-2xl"
                style={{ background: "rgba(255,255,255,0.018)", border: "1px solid rgba(255,255,255,0.055)" }}>
                <div className="flex items-center gap-2 mb-3">
                  <Icon size={13} className="text-blue-400/60" />
                  <div className="text-blue-400 text-xs font-semibold tracking-wide uppercase">{layer.label}</div>
                </div>
                <div className="flex flex-wrap gap-2">
                  {layer.items.map((item, j) => (
                    <span key={j} className="text-xs px-2.5 py-1 rounded text-white/55"
                      style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.055)", fontFamily: "'SF Mono', monospace" }}>
                      {item}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// ─── SLIDE 17 · Competitive Advantage ───────────────────────────────────────
function Slide17() {
  const rows = [
    "Face AI Verification", "Dynamic QR Codes", "Geofencing",
    "Real-time Analytics", "Anti-Proxy Protection", "Enterprise Ready",
  ];
  return (
    <div className="relative w-full h-full flex flex-col items-center justify-center overflow-hidden bg-[#070707]">
      <AmbientBackground variant="center" />
      <div className="relative w-full max-w-4xl px-10 flex flex-col gap-8">
        <motion.div initial="hidden" animate="visible" variants={fadeUp} custom={0}>
          <div className="text-blue-500 text-[11px] font-semibold tracking-[0.3em] uppercase mb-2">Comparison</div>
          <h1 className="text-white font-bold" style={{ fontFamily: FONT_DISPLAY, fontSize: "clamp(2rem,4.5vw,3.2rem)" }}>
            Competitive Advantage
          </h1>
        </motion.div>
        <motion.div initial="hidden" animate="visible" variants={scaleIn} custom={0.2}
          className="rounded-2xl overflow-hidden" style={{ border: "1px solid rgba(255,255,255,0.07)" }}>
          <div className="grid grid-cols-4 text-xs font-semibold"
            style={{ background: "rgba(255,255,255,0.035)" }}>
            {["Feature", "Traditional", "Static QR", "Our Platform"].map((h, i) => (
              <div key={i} className="p-4"
                style={{ color: i === 3 ? "#60A5FA" : "rgba(255,255,255,0.35)", textAlign: i > 0 ? "center" : "left", background: i === 3 ? "rgba(59,130,246,0.06)" : undefined }}>
                {h}
              </div>
            ))}
          </div>
          {rows.map((row, i) => (
            <motion.div key={i} initial="hidden" animate="visible" variants={fadeIn} custom={0.3 + i * 0.07}
              className="grid grid-cols-4 text-sm border-t" style={{ borderColor: "rgba(255,255,255,0.04)", background: i % 2 === 0 ? "transparent" : "rgba(255,255,255,0.01)" }}>
              <div className="p-3.5 text-white/65 text-sm">{row}</div>
              <div className="p-3.5 flex justify-center items-center"><X size={14} className="text-red-400/70" /></div>
              <div className="p-3.5 flex justify-center items-center"><X size={14} className="text-red-400/70" /></div>
              <div className="p-3.5 flex justify-center items-center" style={{ background: "rgba(59,130,246,0.05)" }}>
                <Check size={14} className="text-green-400" />
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}

// ─── SLIDE 18 · Business Value ───────────────────────────────────────────────
function CountUp({ target, unit, delay = 0 }) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    const t = setTimeout(() => {
      const dur = 1600, start = Date.now();
      const tick = () => {
        const p = Math.min((Date.now() - start) / dur, 1);
        const e = 1 - Math.pow(1 - p, 3);
        setVal(parseFloat((e * target).toFixed(1)));
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }, delay * 1000);
    return () => clearTimeout(t);
  }, [target, delay]);
  return (
    <div className="font-bold leading-none" style={{ fontFamily: "'SF Mono', monospace", fontSize: "3.5rem", color: "#3B82F6" }}>
      {val}{unit}
    </div>
  );
}

function Slide18() {
  const metrics = [
    { label: "Fraud Reduction", value: 94, unit: "%", desc: "Decrease in proxy attendance incidents" },
    { label: "Data Accuracy", value: 99.3, unit: "%", desc: "Verified and auditable attendance records" },
    { label: "Decision Quality", value: 87, unit: "%", desc: "Improvement in resource allocation decisions" },
  ];
  return (
    <div className="relative w-full h-full flex flex-col items-center justify-center overflow-hidden bg-[#070707]">
      <AmbientBackground variant="default" />
      <div className="relative w-full max-w-5xl px-10 flex flex-col gap-10">
        <motion.div initial="hidden" animate="visible" variants={fadeUp} custom={0} className="text-center">
          <div className="text-blue-500 text-[11px] font-semibold tracking-[0.3em] uppercase mb-3">ROI</div>
          <h1 className="text-white font-bold" style={{ fontFamily: FONT_DISPLAY, fontSize: "clamp(2rem,4.5vw,3.4rem)" }}>
            Business Value
          </h1>
        </motion.div>
        <div className="grid grid-cols-3 gap-7">
          {metrics.map((m, i) => (
            <motion.div key={i} initial="hidden" animate="visible" variants={scaleIn} custom={0.2 + i * 0.14}
              className="flex flex-col items-center gap-4 p-8 rounded-2xl text-center"
              style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(59,130,246,0.14)" }}>
              <CountUp target={m.value} unit={m.unit} delay={0.35 + i * 0.14} />
              <div>
                <div className="text-white font-semibold text-base">{m.label}</div>
                <div className="text-white/32 text-sm mt-1">{m.desc}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── SLIDE 19 · Market Opportunity ──────────────────────────────────────────
function Slide19() {
  const segments = [
    { label: "Global Education", value: "$8.3T", growth: "+12% YoY" },
    { label: "Corporate Training", value: "$370B", growth: "+18% YoY" },
    { label: "EdTech Market", value: "$404B", growth: "+22% YoY" },
    { label: "Gov. Digital Transform.", value: "$650B", growth: "+15% YoY" },
  ];
  return (
    <div className="relative w-full h-full flex flex-col items-center justify-center overflow-hidden bg-[#070707]">
      <AmbientBackground variant="split" />
      <div className="relative w-full max-w-5xl px-16 grid grid-cols-2 gap-16 items-center">
        <motion.div initial="hidden" animate="visible" variants={scaleIn} custom={0}
          className="flex items-center justify-center">
          <div className="relative w-64 h-64">
            <div className="absolute inset-0 rounded-full blur-3xl opacity-[0.09]" style={{ background: "#3B82F6" }} />
            <svg viewBox="0 0 200 200" className="w-full h-full relative">
              <circle cx="100" cy="100" r="92" fill="none" stroke="rgba(59,130,246,0.14)" strokeWidth="0.8" />
              <circle cx="100" cy="100" r="70" fill="none" stroke="rgba(59,130,246,0.1)" strokeWidth="0.8" />
              <circle cx="100" cy="100" r="48" fill="rgba(59,130,246,0.04)" stroke="rgba(59,130,246,0.25)" strokeWidth="0.8" />
              <ellipse cx="100" cy="100" rx="92" ry="34" fill="none" stroke="rgba(59,130,246,0.09)" strokeWidth="0.7" />
              <line x1="8" y1="100" x2="192" y2="100" stroke="rgba(59,130,246,0.09)" strokeWidth="0.7" />
              <line x1="100" y1="8" x2="100" y2="192" stroke="rgba(59,130,246,0.09)" strokeWidth="0.7" />
              <motion.circle cx="100" cy="100" r="9" fill="#3B82F6"
                animate={{ opacity: [1, 0.5, 1], r: [9, 14, 9] }}
                transition={{ duration: 2.2, repeat: Infinity }} />
              {[[38, 58], [162, 63], [152, 118], [53, 128], [100, 38], [162, 130]].map(([x, y], i) => (
                <motion.circle key={i} cx={x} cy={y} r={3.5} fill="#3B82F6" opacity={0.6}
                  initial={{ scale: 0 }} animate={{ scale: 1 }}
                  transition={{ delay: 0.5 + i * 0.1 }} />
              ))}
            </svg>
          </div>
        </motion.div>
        <div className="flex flex-col gap-6">
          <motion.div initial="hidden" animate="visible" variants={fadeUp} custom={0}>
            <div className="text-blue-500 text-[11px] font-semibold tracking-[0.3em] uppercase mb-3">TAM</div>
            <h1 className="text-white font-bold mb-3" style={{ fontFamily: FONT_DISPLAY, fontSize: "clamp(1.8rem,3.5vw,2.8rem)" }}>
              Market Opportunity
            </h1>
          </motion.div>
          <div className="flex flex-col gap-3">
            {segments.map((s, i) => (
              <motion.div key={i} initial="hidden" animate="visible" variants={fadeUp} custom={0.3 + i * 0.1}
                className="flex items-center justify-between p-3.5 rounded-xl"
                style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.055)" }}>
                <span className="text-white/55 text-sm">{s.label}</span>
                <div className="text-right">
                  <div className="text-white font-semibold text-sm">{s.value}</div>
                  <div className="text-green-400 text-xs">{s.growth}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── SLIDE 20 · Vision ───────────────────────────────────────────────────────
function Slide20() {
  return (
    <div className="relative w-full h-full flex flex-col items-center justify-center overflow-hidden bg-[#070707]">
      <AmbientBackground variant="center" grain={0.055} />
      <div className="relative text-center max-w-4xl px-14 flex flex-col gap-8">
        <motion.div initial="hidden" animate="visible" variants={fadeUp} custom={0}>
          <div className="text-blue-500/50 text-[11px] font-semibold tracking-[0.35em] uppercase mb-8">Our Vision</div>
          <blockquote className="font-medium leading-tight text-white"
            style={{ fontFamily: FONT_DISPLAY, fontSize: "clamp(1.6rem,3.8vw,2.8rem)" }}>
            "We&apos;re not building an attendance system.
          </blockquote>
        </motion.div>
        <motion.div initial="hidden" animate="visible" variants={blurIn} custom={0.65}
          className="flex flex-col items-center gap-5">
          <div className="w-12 h-px" style={{ background: "#3B82F6" }} />
          <blockquote className="font-semibold leading-tight"
            style={{ fontFamily: FONT_DISPLAY, fontSize: "clamp(1.6rem,3.8vw,2.8rem)", color: "#3B82F6" }}>
            We&apos;re building trusted presence infrastructure."
          </blockquote>
        </motion.div>
      </div>
    </div>
  );
}

// ─── SLIDE 21 · Roadmap ──────────────────────────────────────────────────────
function Slide21() {
  const milestones = [
    { yr: "Q1 2026", label: "AI Insights", desc: "Predictive analytics and early-warning pattern detection" },
    { yr: "Q2 2026", label: "Biometric Expansion", desc: "Voice recognition and fingerprint verification layers" },
    { yr: "Q3 2026", label: "Predictive Attendance", desc: "ML models that forecast student engagement and risk" },
    { yr: "Q4 2026", label: "Smart Classrooms", desc: "IoT sensor integration and ambient verification" },
    { yr: "2027", label: "Enterprise Integrations", desc: "ERP, LMS, and HR system connectors at scale" },
  ];
  return (
    <div className="relative w-full h-full flex flex-col items-center justify-center overflow-hidden bg-[#070707]">
      <AmbientBackground variant="split" />
      <div className="relative w-full max-w-5xl px-16 flex flex-col gap-10">
        <motion.div initial="hidden" animate="visible" variants={fadeUp} custom={0}>
          <div className="text-blue-500 text-[11px] font-semibold tracking-[0.3em] uppercase mb-2">What&apos;s Next</div>
          <h1 className="text-white font-bold" style={{ fontFamily: FONT_DISPLAY, fontSize: "clamp(2rem,4.5vw,3.2rem)" }}>
            Future Roadmap
          </h1>
        </motion.div>
        <div className="relative flex flex-col">
          <div className="absolute left-[88px] top-3 bottom-3 w-px"
            style={{ background: "linear-gradient(to bottom, rgba(59,130,246,0.6), rgba(59,130,246,0.08))" }} />
          {milestones.map((m, i) => (
            <motion.div key={i} initial="hidden" animate="visible" variants={fadeUp} custom={0.2 + i * 0.11}
              className="flex items-start gap-8 py-4">
              <div className="w-20 text-right flex-shrink-0 pt-0.5">
                <span className="text-blue-400/50 text-xs" style={{ fontFamily: "'SF Mono', monospace" }}>{m.yr}</span>
              </div>
              <div className="w-3 h-3 rounded-full flex-shrink-0 mt-1 z-10"
                style={{ background: "#3B82F6", boxShadow: "0 0 10px rgba(59,130,246,0.6)" }} />
              <div>
                <div className="text-white font-semibold text-sm">{m.label}</div>
                <div className="text-white/32 text-xs mt-0.5 leading-relaxed">{m.desc}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── SLIDE 22 · Closing ──────────────────────────────────────────────────────
function Slide22() {
  return (
    <div className="relative w-full h-full flex flex-col items-center justify-center overflow-hidden"
      style={{ background: "radial-gradient(ellipse 80% 60% at 50% 45%, #091428 0%, #070707 68%)" }}>
      <GrainOverlay opacity={0.045} />
      <div className="absolute -top-24 -right-20 w-[42%] h-[48%] rounded-full blur-[120px] opacity-[0.14] pointer-events-none"
        style={{ background: "radial-gradient(circle, #22C55E 0%, transparent 70%)" }} />
      <Particles count={65} />
      <div className="absolute w-[480px] h-[480px] rounded-full blur-3xl opacity-[0.12]" style={{ background: "#3B82F6" }} />
      <motion.div initial="hidden" animate="visible"
        className="relative flex flex-col items-center gap-8 text-center z-10">
        <motion.div variants={scaleIn} custom={0.1}>
          <LogoMark size={96} glow />
        </motion.div>
        <motion.div variants={fadeUp} custom={0.4} className="flex flex-col gap-1.5">
          <div className="text-white font-semibold"
            style={{ fontFamily: FONT_DISPLAY, fontSize: "clamp(1.8rem,4vw,3rem)" }}>
            Verified Presence.
          </div>
          <div className="text-white/45 font-light"
            style={{ fontFamily: FONT_DISPLAY, fontSize: "clamp(1.8rem,4vw,3rem)" }}>
            Trusted Data.
          </div>
          <div className="font-semibold" style={{ fontFamily: FONT_DISPLAY, fontSize: "clamp(1.8rem,4vw,3rem)", color: "#3B82F6" }}>
            Better Decisions.
          </div>
        </motion.div>
        <motion.div variants={fadeIn} custom={0.9} className="w-14 h-px" style={{ background: "rgba(59,130,246,0.4)" }} />
        <motion.div variants={fadeUp} custom={1.1} className="flex flex-col items-center gap-2">
          <div className="text-white/30 text-sm">attendanceintelligence.ai</div>
          <div className="flex gap-8 text-white/18 text-xs">
            <span>hello@attendanceintelligence.ai</span>
            <span>+1 (800) 000-0000</span>
          </div>
        </motion.div>
        <motion.div variants={scaleIn} custom={1.3}
          className="w-20 h-20 rounded-2xl flex items-center justify-center"
          style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.09)" }}>
          <svg viewBox="0 0 60 60" width="56" height="56">
            {Array.from({ length: 3 }, (_, r) => Array.from({ length: 3 }, (_, c) => (r + c) % 2 === 0 ? (
              <rect key={`${r}-${c}`} x={c * 20 + 2} y={r * 20 + 2} width={16} height={16} rx={2.5} fill="rgba(255,255,255,0.55)" />
            ) : null))}
          </svg>
        </motion.div>
      </motion.div>
    </div>
  );
}

// ─── Slide registry ─────────────────────────────────────────────────────────
const SLIDES = [
  Slide01, Slide02, Slide03, Slide04, Slide05, Slide06,
  Slide07, Slide08, Slide09, Slide10, Slide11, Slide12,
  Slide13, Slide14, Slide15, Slide16, Slide17, Slide18,
  Slide19, Slide20, Slide21, Slide22,
];

const SLIDE_TITLES = [
  "Opening", "The Challenge", "Why It Matters", "Statement",
  "Product Reveal", "Three Pillars", "Face Verification", "Session-Based QR",
  "Geofencing", "How It Works", "Security", "Administrator Dashboard",
  "Real-time Analytics", "Scalability", "Who Benefits", "Technology Stack",
  "Competitive Advantage", "Business Value", "Market Opportunity",
  "Vision", "Future Roadmap", "Closing",
];

// ─── Slide variants ─────────────────────────────────────────────────────────
const slideVariants = {
  enter: (dir) => ({ opacity: 0, x: dir * 36, scale: 0.97, filter: "blur(4px)" }),
  center: { opacity: 1, x: 0, scale: 1, filter: "blur(0px)" },
  exit: (dir) => ({ opacity: 0, x: dir * -36, scale: 0.97, filter: "blur(4px)" }),
};

// ─── App ────────────────────────────────────────────────────────────────────
export default function App() {
  const [current, setCurrent] = useState(0);
  const [dir, setDir] = useState(1);
  const [showMenu, setShowMenu] = useState(false);

  const goTo = useCallback((i) => {
    setDir(i > current ? 1 : -1);
    setCurrent(i);
    setShowMenu(false);
  }, [current]);

  const prev = useCallback(() => { if (current > 0) goTo(current - 1); }, [current, goTo]);
  const next = useCallback(() => { if (current < SLIDES.length - 1) goTo(current + 1); }, [current, goTo]);

  useEffect(() => {
    const handler = (e) => {
      if (e.key === "ArrowRight" || e.key === "ArrowDown" || e.key === " ") { e.preventDefault(); next(); }
      if (e.key === "ArrowLeft" || e.key === "ArrowUp") { e.preventDefault(); prev(); }
      if (e.key === "Escape") setShowMenu(false);
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [next, prev]);

  const CurrentSlide = SLIDES[current];

  return (
    <div className="w-full h-screen overflow-hidden relative select-none"
      style={{ background: THEME_BG, fontFamily: FONT_DISPLAY }}>

      {/* Slide */}
      <AnimatePresence mode="wait" custom={dir}>
        <motion.div
          key={current}
          custom={dir}
          variants={slideVariants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0">
          <CurrentSlide />
        </motion.div>
      </AnimatePresence>

      {/* Slide counter */}
      <SlideCounter current={current} total={SLIDES.length} />

      {/* Slide title chip */}
      <motion.div
        key={`title-${current}`}
        initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25, duration: 0.4 }}
        className="absolute top-5 left-7 text-white/20 text-xs z-50"
        style={{ fontFamily: "'SF Mono', monospace" }}>
        {SLIDE_TITLES[current]}
      </motion.div>

      {/* Navigation */}
      <SlideNav current={current} total={SLIDES.length} onPrev={prev} onNext={next} />

      {/* Slide menu button */}
      <button onClick={() => setShowMenu(v => !v)}
        className="absolute bottom-6 right-7 text-white/20 hover:text-white/50 transition-colors z-50 text-xs"
        style={{ fontFamily: "'SF Mono', monospace" }}>
        ⊞
      </button>

      {/* Slide picker overlay */}
      <AnimatePresence>
        {showMenu && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="absolute inset-0 z-50 flex items-center justify-center"
            style={{ backdropFilter: "blur(16px)", background: "rgba(0,0,0,0.75)" }}
            onClick={() => setShowMenu(false)}>
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.95, opacity: 0 }}
              onClick={e => e.stopPropagation()}
              className="grid grid-cols-4 gap-3 p-6 rounded-3xl max-w-3xl w-full max-h-[80vh] overflow-y-auto"
              style={{ background: "rgba(20,20,30,0.95)", border: "1px solid rgba(255,255,255,0.08)" }}>
              {SLIDE_TITLES.map((title, i) => (
                <button key={i} onClick={() => goTo(i)}
                  className="text-left p-3 rounded-xl transition-all"
                  style={{
                    background: i === current ? "rgba(59,130,246,0.18)" : "rgba(255,255,255,0.03)",
                    border: `1px solid ${i === current ? "rgba(59,130,246,0.35)" : "rgba(255,255,255,0.06)"}`,
                  }}>
                  <div className="text-[10px] font-mono mb-1"
                    style={{ color: i === current ? "#3B82F6" : "rgba(255,255,255,0.25)" }}>
                    {String(i + 1).padStart(2, "0")}
                  </div>
                  <div className="text-xs leading-tight" style={{ color: i === current ? "#fff" : "rgba(255,255,255,0.5)" }}>
                    {title}
                  </div>
                </button>
              ))}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}