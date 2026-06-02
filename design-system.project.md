# Skin — TGO DFY (burnt-orange / Archivo Black) · Layer 3 (project)

> Instantiates **the brain** (`/workspace/.claude/design-system.base.md`) for the *7-Day Done-For-You Leads Challenge*. **Standalone/divergent skin** — it does NOT inherit the default wellness skin (green/gold serif); it's TGO's bolder B2B agency voice. Derived from `Hero.html`.
>
> **Precedence:** skin loses to brain. This file may set palette/fonts/CSS and declare *concept-level exceptions* (below), but it cannot violate a concept's intent — only re-express it.

## Brand & voice
- **Offer:** TGO "7-Day Done-For-You Leads Challenge" — apply for ₹97 (refundable).
- **Audience:** coaches/experts/creators already at ≥ ₹2 lakhs/month. B2B, not consumer.
- **Voice:** direct, confident, deliberate — a contract/spec sheet, not hype. Specific claims, no fluff.
- **North-star:** this project's `Hero.html` — editorial confidence + theatrical spotlight, kept calm.

## Concept exceptions & confirmations (how this skin reads the brain)
- **C1 (three-voice type) — RE-EXPRESSED.** Display voice = **Archivo Black** (heavy grotesque, forced `font-weight:400`), *not* serif. Mono voice = **Geist Mono** ("spec-sheet" — eyebrows, `.em`, labels). Body = **Inter**. The rule's *intent* (display never leaks into body) holds: Archivo Black is headings-only; body is always Inter. Archivo Black has no italic, so C1's "italic `<em>` in headlines" is replaced by the **orange shimmer `.em`** as the headline emphasis device.
- **C2/C3 (one accent / value catches light) — RE-EXPRESSED.** Single accent = **burnt orange `#E26321`**. The "lit focal" device is **orange-on-dark glow + a pale-gold shimmer sweep over solid orange** (`heroEmShimmer`), *not* gold gradient-clipped text.
- **C5 (atmosphere) — strong.** Signature = **3-stack radial "spotlight stage"** on warm-near-black `#0A0908`; dark sections get an orange radial bloom.
- **C12 (token theming, local re-theme) — strong.** A **light warm-paper page** with selective **dark stages**; `--ink` is re-themed locally (cream inside the stage, reset to dark inside the cream offer card).
- **C4 holds** with warm-*brown* shadow tint (not green). **C6–C11, C13 hold** as written — expressed in the tokens below.
- **C12 emphasis trade (dfy choice).** Body `.em` highlights use the **bright `--accent` (#E26321)**, not `--accent-deep`. `--accent-deep` is reserved for **tiny mono labels only** (eyebrows, step labels, pills). This knowingly relaxes C12's legibility-max (#E26321 on warm paper is ~3:1): allowed **only** for short, ≥600-weight emphasis spans whose meaning is also carried by the surrounding text. Never on long body copy. Scroll-fill / "energy" elements also stay bright (no dark `--accent-deep` at the start of a fill).

## Tokens
```css
:root {
  --bg: #F7F4EE; --bg-soft: #EEE9DE;              /* warm paper page + alt-section tone */
  --ink: #18171A; --ink-muted: #5B5862; --hairline: #C9C3B6;
  --accent: #E26321; --accent-deep: #A8410C;       /* burnt orange + hover/label */
  --radius-m: 14px; --radius-l: 20px;              /* VSL frame / cards */
  --col: 760px;                                    /* hero + .section-inner */
  --section-pad: clamp(72px, 8.5vw, 120px);
  --font-display: "Archivo Black", "Helvetica Neue", Arial, sans-serif;
  --font-mono:    "Geist Mono", "IBM Plex Mono", ui-monospace, Menlo, monospace;
  --font-body:    "Inter", "Helvetica Neue", Arial, sans-serif;
}
/* Dark "spotlight stage" (hero) — local re-theme to cream ink (C5 + C12) */
.hero-stack {
  background:
    radial-gradient(ellipse 110% 75% at 50% -8%, rgba(226,99,33,.34) 0%, rgba(226,99,33,.12) 24%, rgba(226,99,33,0) 55%),
    radial-gradient(ellipse 70% 40% at 50% 38%, rgba(255,196,130,.07) 0%, rgba(255,196,130,0) 70%),
    radial-gradient(ellipse 90% 50% at 50% 96%, rgba(226,99,33,.10) 0%, rgba(226,99,33,0) 65%),
    #0A0908;
  --ink:#F5F1E6; --ink-muted:#B4ADA1; --hairline:rgba(255,255,255,.14);
}
/* Re-usable dark section (re-theme like the stage, lighter bloom) */
.section--dark { background: radial-gradient(ellipse 95% 60% at 50% 0%, rgba(226,99,33,.12) 0%, rgba(226,99,33,0) 56%), #100E13;
  --ink:#F4F0E5; --ink-muted:#ADA69B; --hairline:rgba(255,255,255,.12); }
```

## Verbatim signature CSS (hero)
```css
.headline { font-family:var(--font-display); font-weight:500; font-size:clamp(26px,3.4vw,40px);
  line-height:1.15; letter-spacing:-0.025em; max-width:32ch; text-wrap:balance; }
.sub { font-family:var(--font-body); font-size:clamp(17px,1.7vw,21px); line-height:1.5; letter-spacing:-0.005em; color:#D6D1C5; max-width:62ch; text-wrap:balance; }
.sub .lede { color:var(--ink); font-weight:500; }
/* Eyebrow pill (Geist Mono) */
.eyebrow { display:inline-block; font-family:var(--font-mono); font-size:12.5px; font-weight:500; letter-spacing:.01em;
  padding:9px 16px 10px; border-radius:999px; background:rgba(226,99,33,.10); color:#F3A879; border:1px solid rgba(243,168,121,.40); }
/* Headline accent word — solid orange UNDER a clipped pale-gold sweep (letters never vanish) */
.headline .em { color:var(--accent); background-color:var(--accent);
  background-image:linear-gradient(100deg, rgba(255,220,180,0) 0%, rgba(255,220,180,0) 42%, rgba(255,230,200,.55) 48%, rgba(255,244,224,.95) 50%, rgba(255,230,200,.55) 52%, rgba(255,220,180,0) 58%, rgba(255,220,180,0) 100%);
  background-size:220% 100%; background-repeat:no-repeat; background-position:-120% center;
  -webkit-background-clip:text; background-clip:text; -webkit-text-fill-color:transparent; animation:heroEmShimmer 5.2s ease-in-out infinite; }
@keyframes heroEmShimmer { 0%,25%{background-position:-120% center} 55%,100%{background-position:220% center} }
@media (prefers-reduced-motion:reduce){ .headline .em { animation:none; background-image:none; -webkit-text-fill-color:var(--accent); } }
/* Primary CTA — restrained solid orange pill (see R3 hook for why no breath/shimmer) */
.cta { display:inline-block; font-family:var(--font-body); background:var(--accent); color:#fff; font-size:clamp(15px,1.3vw,17px);
  font-weight:500; padding:16px 28px; border-radius:999px; text-decoration:none; transition:background .25s ease; }
.cta:hover { background:var(--accent-deep); }
```

## Recipe skin-hooks (how the brain instantiates Layer-2 recipes here)
- **R1 masthead:** `.section`/`.section-inner` (max `--col`, centered). `.section-eyebrow` = Geist Mono, lowercase, `--accent-deep`, `.04em`. `.section-heading` = Archivo Black `clamp(28px,3.6vw,42px)`. Lit word = `.em` orange shimmer (headlines) or an orange `.highlight` marker (body). Alternate `--bg` / `--bg-soft`; use `.section--dark` for spotlight moments.
- **R3 CTA:** the **restrained variant** — solid orange pill → `--accent-deep` on hover + arrow token nudge. *Skin choice:* dfy deliberately drops R3's optional idle-breath/shimmer-sweep; the brand's "calm/confident" voice wants the accent to feel decisive, not animated. (This is a legal within-recipe skin choice, not a concept violation.)
- **R4 FAQ:** `Q.0X` in Geist Mono `--accent`; circular chevron (hairline border) **fills `--accent` + rotates 180°** on open; open row = orange wash `linear-gradient(rgba(226,99,33,.05),transparent)` + 2px left `--accent` stripe + `padding-left` shift; **"Most asked"** pill (orange-tint, Geist Mono, pulsing dot) on the top item, **open by default**.
- **R5 ledger:** offer/deliverables as leading-zero (`01`–`0N`) mono-numeral rows with hairline dividers; the key row gets an orange wash + lit value.
- **R6 comparison:** winner column lifted + orange "RECOMMENDED" pill + warm shadow; loser column muted paper / desaturated (optional diagonal hatch).
- **R7 proof card:** image in a `--hairline` mat/ring; play disc dark `rgba(24,23,26,.92)` → `--accent-deep` on hover; meta in Geist Mono uppercase.
- **R8 sticky bar:** `.sticky-cta` in `FunnelEffects.tsx` — slides up after the hero; dark surface, orange arrow button. (Already wired.)
- **R9 timeline:** big Archivo Black numerals in `--accent` with a warm glow on `.section--dark`; Geist Mono "Day 0X" labels. (Already built — `app/page.tsx` §8b.)
- **R10 announcement:** dfy currently uses only the top `scroll-progress` rail (calm voice — no urgency strip). If one is added: dark strip, Geist Mono, one pulsing dot, specific scarcity copy.
- **Closing statement (section tail, e.g. `.wtf-close`):** a *term sheet*, not a tagline. The focus beat in **Archivo Black** with the key token lit `--accent` (e.g. "**7 days**"); supporting terms as a **Geist Mono clause** (tracked caps); a quiet **mono sign-off framed by hairline rules**. Hierarchy by **focus**, not uniform size. *Anti-slop:* never a stack of big **bold Inter** lines, that reads generic. (dfy §2.)

## Stack / checkout
- Next.js + Razorpay; **₹97 to apply**, fully refunded if not a fit. Reveal-on-scroll via `FunnelEffects.tsx` (`.section`→`.in`).

## Anti-slop posture (concept inversions)
- ¬C1 exception: Archivo Black **display** is intended; "no Inter as *display*" still holds — Inter is **body only**.
- ¬C2: palette is burnt-orange, not green — the banned default purple→blue gradient still applies.
- **Lines:** solid hairlines (`--hairline`) only — no dashed/dotted dividers anywhere in this project.
- **Stat numerals:** bold body sans (Inter 700), not Archivo Black — the ultra-black display cut reads as a slab at large sizes.
- All other inversions (¬C3–¬C13 + process rule: **no self-run dev server**) remain in force.
