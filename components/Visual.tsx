import { existsSync } from "fs";
import { join } from "path";
import type { ReactNode } from "react";
/**
 * Art-directed placeholders for photography. Each is a gradient scene with a line
 * illustration, labelled with the photo that should replace it (see asset brief).
 */
type Kind = "grid" | "port" | "clinic" | "plant" | "steel" | "solar" | "radar" | "office" | "lab";
const scenes: Record<Kind, { bg: string; art: ReactNode; light?: boolean }> = {
  grid: { bg: "linear-gradient(170deg,#ff6b6b 0%,#f2161b 45%,#6d0006 100%)", art: (
    <svg viewBox="0 0 200 200" preserveAspectRatio="xMidYMax slice" fill="none" stroke="rgba(255,255,255,.75)" strokeWidth="1.4">
      <circle cx="150" cy="60" r="26" fill="rgba(255,215,215,.55)" stroke="none" />
      <path d="M60 200L80 60l20 140M68 140h24M72 110h16M76 85h8M50 60h60M56 60l-6 10M104 60l6 10" />
      <path d="M140 200l12-90 12 90M144 160h16M148 130h8M128 110h48" />
      <path d="M0 74c30 6 50 0 50-14M110 60c10 30 30 40 40 50M176 110c10 4 20 6 24 6" strokeDasharray="3 3" />
    </svg>) },
  port: { bg: "linear-gradient(180deg,#c3cdea 0%,#dde3f3 50%,#1a2c7a 50.5%,#0b1a66 100%)", art: (
    <svg viewBox="0 0 200 200" preserveAspectRatio="xMidYMid slice" fill="none" stroke="rgba(255,255,255,.85)" strokeWidth="1.4">
      <path d="M20 100h160l-14 22H34z" fill="rgba(10,20,64,.5)" />
      <g fill="rgba(255,255,255,.18)"><rect x="40" y="82" width="22" height="18" /><rect x="64" y="82" width="22" height="18" /><rect x="88" y="82" width="22" height="18" /><rect x="64" y="64" width="22" height="18" /><rect x="112" y="82" width="22" height="18" /></g>
      <path d="M150 100V30h6v70M156 34h30M180 34v20" />
    </svg>) },
  clinic: { bg: "linear-gradient(160deg,#f3f5fb 0%,#dfe4f3 55%,#a9b5df 100%)", light: true, art: (
    <svg viewBox="0 0 200 200" preserveAspectRatio="xMidYMid slice" fill="none" stroke="rgba(11,26,102,.6)" strokeWidth="1.5">
      <circle cx="100" cy="96" r="46" /><circle cx="100" cy="96" r="30" fill="rgba(255,255,255,.6)" />
      <path d="M40 150h120M60 150v-14h80v14M84 136v-10h32v10" />
    </svg>) },
  plant: { bg: "linear-gradient(170deg,#d4daee 0%,#7d8bc0 50%,#1b2a72 100%)", art: (
    <svg viewBox="0 0 200 200" preserveAspectRatio="xMidYMax slice" fill="none" stroke="rgba(255,255,255,.8)" strokeWidth="1.4">
      <path d="M10 200v-70l30 18v-18l30 18v-18l30 18V60h16v140M140 200v-90h40v90" />
      <path d="M108 50c0-10 14-10 14-20M174 100c0-8 10-8 10-16" strokeDasharray="2 3" />
    </svg>) },
  steel: { bg: "linear-gradient(150deg,#24306a 0%,#0f1a4f 60%,#0a1440 100%)", art: (
    <svg viewBox="0 0 200 200" preserveAspectRatio="xMidYMid slice" fill="none" stroke="rgba(255,255,255,.55)" strokeWidth="1.2">
      {[0,1,2,3,4].map(i => <circle key={i} cx={60 + (i%3)*40} cy={80 + Math.floor(i/3)*42} r="18" fill="rgba(255,255,255,.06)" />)}
      <circle cx="140" cy="122" r="18" fill="rgba(238,1,2,.5)" stroke="rgba(255,190,190,.9)" />
    </svg>) },
  solar: { bg: "linear-gradient(180deg,#ffd2d2 0%,#fff0f0 40%,#dde3f3 100%)", light: true, art: (
    <svg viewBox="0 0 200 200" preserveAspectRatio="xMidYMax slice" fill="none" stroke="rgba(11,26,102,.6)" strokeWidth="1.3">
      <circle cx="150" cy="50" r="18" fill="rgba(238,1,2,.6)" stroke="none" />
      <path d="M20 170l40-40h70l-40 40zM40 150h70M55 135l-30 30M80 130l-40 40M105 130l-40 40" fill="rgba(11,26,102,.15)" />
      <path d="M60 170v20M100 170v20" />
    </svg>) },
  radar: { bg: "radial-gradient(120% 100% at 50% 100%,#2a46a8 0%,#0b1a66 60%,#070f3a 100%)", art: (
    <svg viewBox="0 0 200 200" preserveAspectRatio="xMidYMid slice" fill="none" stroke="rgba(170,185,235,.6)" strokeWidth="1.2">
      <circle cx="100" cy="110" r="70" /><circle cx="100" cy="110" r="46" /><circle cx="100" cy="110" r="22" />
      <path d="M100 110L160 70" stroke="rgba(255,80,80,.9)" strokeWidth="2" />
      <circle cx="140" cy="92" r="3" fill="rgba(255,80,80,1)" stroke="none" />
    </svg>) },
  office: { bg: "linear-gradient(170deg,#f1f3fa 0%,#dce1f1 100%)", light: true, art: (
    <svg viewBox="0 0 200 200" preserveAspectRatio="xMidYMax slice" fill="none" stroke="rgba(11,26,102,.45)" strokeWidth="1.2">
      <path d="M30 200V60h60v140M110 200V30h60v170" />
      {[0,1,2,3,4,5].map(i => <path key={i} d={`M40 ${76+i*20}h40M120 ${46+i*24}h40`} />)}
    </svg>) },
  lab: { bg: "linear-gradient(160deg,#eef1f8 0%,#d9dff0 100%)", light: true, art: (
    <svg viewBox="0 0 200 200" preserveAspectRatio="xMidYMid slice" fill="none" stroke="rgba(10,20,64,.5)" strokeWidth="1.3">
      <path d="M80 50h40M88 50v40l-30 60h84l-30-60V50" /><path d="M66 130h68" stroke="rgba(214,0,6,.7)" />
      <circle cx="96" cy="140" r="3" /><circle cx="110" cy="146" r="2" />
    </svg>) },
};
/** Real photo if /public/images/<photo>.jpg exists (see IMAGE-BRIEF.md), otherwise the illustrated placeholder. */
export function Visual({ kind, tag, cap, photo, alt }: { kind: Kind; tag?: string; cap?: string; photo?: string; alt?: string }) {
  const s = scenes[kind];
  if (photo && existsSync(join(process.cwd(), "public", "images", `${photo}.jpg`))) {
    return (
      <div className="vis photo">
        <img src={`/images/${photo}.jpg`} alt={alt ?? tag ?? ""} loading="lazy" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }} />
        {tag ? <span className="tag">{tag}</span> : <span />}
      </div>
    );
  }
  return (
    <div className={`vis${s.light ? " light" : ""}`} style={{ background: s.bg }} role="img" aria-label={cap ? `${tag ?? ""} ${cap}`.trim() : tag ?? "Illustration"}>
      <div className="art">{s.art}</div>
      {tag ? <span className="tag">{tag}</span> : <span />}
      {cap ? <span className="cap">{cap}</span> : null}
    </div>
  );
}
