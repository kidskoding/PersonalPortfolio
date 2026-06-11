# Lavender Portfolio Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Restyle Harshini's portfolio from blue to a cutesy lavender theme matching the v3 preview.

**Architecture:** All changes are contained in `src/portfolio.jsx` — inline styles + a `<style>` block. Swap font from DM Sans/Fraunces to Nunito, replace blue hex values with lavender palette, replace emoji icons with Lucide SVG icons, add blob SVG backgrounds, wavy section divider, and star sparkle accents.

**Tech Stack:** React 18, react-scripts, Lucide (CDN via Google Fonts + unpkg), Nunito (Google Fonts)

---

## Color Palette Reference

| Token | Old | New |
|---|---|---|
| Hero bg | `#f8faff` | `#c4b5fd` |
| Section bg alt | `#f8faff` | `#f5f3ff` |
| Section bg 2 | `#f8faff` | `#ede9fe` |
| Primary accent | `#3b82f6` | `#8b5cf6` |
| Primary dark | `#2563eb` | `#7c3aed` |
| Primary darker | `#1d4ed8` | `#6d28d9` |
| Heading color | `#0f172a` | `#2e1065` |
| Body text | `#475569` | `#4c1d95` |
| Muted text | `#64748b` | `#5b21b6` |
| Badge/tag bg | `#eff6ff` | `#ede9fe` |
| Badge/tag border | `#bfdbfe` | `#ddd6fe` |
| Bar bg | `#e0eaff` | `#ddd6fe` |
| rgba shadow old | `rgba(59,130,246,…)` | `rgba(109,40,217,…)` |

---

## File Structure

- **Modify:** `src/portfolio.jsx` — all changes live here
- **No new files needed**

---

### Task 1: Install Lucide React + update font import

**Files:**
- Modify: `src/portfolio.jsx` (top of file, imports)
- Modify: `package.json` (add lucide-react)

- [ ] **Step 1: Install lucide-react**

```bash
npm install lucide-react
```

Expected: `lucide-react` appears in `node_modules/` and `package.json` dependencies.

- [ ] **Step 2: Update imports at top of `src/portfolio.jsx`**

Replace the existing imports block:

```jsx
import { useState, useEffect, useRef } from "react";
import { GraduationCap, BookOpen, Calendar, MapPin, Dumbbell, Film, Laptop, Cpu, Coffee, Palette, Sparkles, Mail, Heart } from "lucide-react";
```

- [ ] **Step 3: Remove the old GithubIcon and EmailIcon component functions**

Delete lines defining `const GithubIcon` and `const EmailIcon` (they used inline SVG — Lucide replaces EmailIcon, GitHub needs its own SVG still). Replace `GithubIcon` with an inline SVG component:

```jsx
const GitHubIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/>
  </svg>
);

const StarIcon = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2l1.5 4.5L18 8l-4.5 1.5L12 14l-1.5-4.5L6 8l4.5-1.5z"/>
  </svg>
);
```

- [ ] **Step 4: Verify app still compiles**

```bash
npm start
```

Expected: browser opens, no compile errors in terminal.

- [ ] **Step 5: Commit**

```bash
git add src/portfolio.jsx package.json package-lock.json
git commit -m "feat: add lucide-react, replace icon components"
```

---

### Task 2: Update global styles — font, colors, animations

**Files:**
- Modify: `src/portfolio.jsx` (the `<style>` block inside the JSX return)

- [ ] **Step 1: Replace the `<style>` block font import and base vars**

Find the `<style>{`` ... ``}</style>` block and replace the `@import` line and `*` / `html` rules:

```css
@import url('https://fonts.googleapis.com/css2?family=Nunito:wght@400;500;600;700;800;900&family=DM+Mono:wght@400;500&display=swap');
* { margin: 0; padding: 0; box-sizing: border-box; }
html { scroll-behavior: smooth; }
```

- [ ] **Step 2: Replace nav-link hover/active colors**

```css
.nav-link:hover { color: #7c3aed; background: #ede9fe; }
.nav-link.active { color: #7c3aed; background: #ede9fe; font-weight: 700; }
```

- [ ] **Step 3: Replace btn-primary styles**

```css
.btn-primary {
  background: linear-gradient(135deg, #9333ea, #7c3aed);
  color: white;
  border: none;
  padding: 13px 30px;
  border-radius: 100px;
  font-family: 'Nunito', sans-serif;
  font-size: 15px;
  font-weight: 800;
  cursor: pointer;
  transition: all 0.25s ease;
  box-shadow: 0 6px 20px rgba(124,58,237,0.4), 0 2px 0 #6d28d9;
  letter-spacing: 0.2px;
}
.btn-primary:hover { transform: translateY(-2px); box-shadow: 0 10px 28px rgba(124,58,237,0.45), 0 2px 0 #6d28d9; }
```

- [ ] **Step 4: Replace btn-outline styles**

```css
.btn-outline {
  background: rgba(255,255,255,0.65);
  backdrop-filter: blur(8px);
  color: #7c3aed;
  border: 2px solid rgba(139,92,246,0.55);
  padding: 11px 28px;
  border-radius: 100px;
  font-family: 'Nunito', sans-serif;
  font-size: 15px;
  font-weight: 800;
  cursor: pointer;
  transition: all 0.25s ease;
  text-decoration: none;
  display: inline-block;
}
.btn-outline:hover { background: rgba(255,255,255,0.85); transform: translateY(-2px); }
```

- [ ] **Step 5: Replace contact-card styles**

```css
.contact-card {
  background: rgba(255,255,255,0.75);
  border-radius: 20px;
  padding: 18px 24px;
  display: flex;
  align-items: center;
  gap: 16px;
  box-shadow: 0 4px 20px rgba(109,40,217,0.08);
  border: 2px solid rgba(255,255,255,0.95);
  text-decoration: none;
  color: inherit;
  transition: all 0.25s ease;
}
.contact-card:hover { transform: translateY(-4px); box-shadow: 0 12px 36px rgba(109,40,217,0.15); }
```

- [ ] **Step 6: Replace hobby-tag styles**

```css
.hobby-tag {
  background: #ede9fe;
  color: #6d28d9;
  border: 1.5px solid #ddd6fe;
  border-radius: 100px;
  padding: 5px 13px;
  font-size: 13px;
  font-weight: 700;
  display: inline-flex;
  align-items: center;
  gap: 6px;
}
```

- [ ] **Step 7: Commit**

```bash
git add src/portfolio.jsx
git commit -m "feat: update global styles to lavender palette + Nunito font"
```

---

### Task 3: Update wrapper and nav

**Files:**
- Modify: `src/portfolio.jsx` (Portfolio component return JSX)

- [ ] **Step 1: Update root div font and background**

Find the outermost `<div style={{ fontFamily: ... }}>` and update:

```jsx
<div style={{ fontFamily: "'Nunito', sans-serif", background: "#f5f3ff", minHeight: "100vh", color: "#2e1065" }}>
```

- [ ] **Step 2: Update nav styles**

```jsx
<nav style={{
  position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
  background: "rgba(255,255,255,0.6)",
  backdropFilter: "blur(16px)",
  borderBottom: "2px solid rgba(255,255,255,0.7)",
  padding: "0 24px",
  height: "64px",
  display: "flex", alignItems: "center", justifyContent: "space-between",
}}>
```

- [ ] **Step 3: Update nav logo**

```jsx
<span style={{ fontFamily: "'Nunito', sans-serif", fontWeight: 900, fontSize: "18px", color: "#4c1d95", letterSpacing: "-0.5px" }}>
  Harshini <span style={{ color: "#8b5cf6" }}>Bondila</span>
</span>
```

- [ ] **Step 4: Update nav-link font**

In the nav-link button style, ensure `fontFamily` is `'Nunito', sans-serif` and `fontWeight` is `700`.

- [ ] **Step 5: Commit**

```bash
git add src/portfolio.jsx
git commit -m "feat: update nav to lavender — full name logo, frosted glass"
```

---

### Task 4: Update Hero section

**Files:**
- Modify: `src/portfolio.jsx` (hero section JSX)

- [ ] **Step 1: Update hero section bg**

```jsx
<section id="home" style={{
  minHeight: "100vh",
  display: "flex", alignItems: "center", justifyContent: "center",
  padding: "80px 24px 0px",
  position: "relative",
  overflow: "hidden",
  background: "#c4b5fd",
}}>
```

- [ ] **Step 2: Replace background decoration divs with blob SVGs**

Remove the two `<div>` background decoration elements and replace with:

```jsx
<svg style={{ position:"absolute", top:"-50px", right:"-40px", width:"240px", height:"240px", opacity:0.5, pointerEvents:"none" }} viewBox="0 0 200 200">
  <path fill="#a78bfa" d="M44,-62C56,-52,63,-36,68,-19C73,-2,76,16,70,31C64,46,49,58,33,65C17,72,-1,73,-18,68C-35,63,-51,51,-61,36C-71,21,-75,2,-70,-15C-65,-32,-51,-47,-36,-57C-21,-67,-5,-72,11,-70C27,-68,32,-72,44,-62Z" transform="translate(100 100)"/>
</svg>
<svg style={{ position:"absolute", bottom:"-30px", left:"-20px", width:"180px", height:"180px", opacity:0.4, pointerEvents:"none" }} viewBox="0 0 200 200">
  <path fill="#ddd6fe" d="M38,-54C48,-44,54,-29,58,-13C62,3,64,20,57,33C50,46,35,55,19,61C3,67,-14,70,-28,64C-42,58,-53,43,-59,27C-65,11,-66,-6,-60,-21C-54,-36,-41,-49,-27,-57C-13,-65,2,-68,16,-63C30,-58,28,-64,38,-54Z" transform="translate(100 100)"/>
</svg>
```

- [ ] **Step 3: Add star sparkle SVGs**

After the blobs, add 3 small star accents:

```jsx
<svg style={{ position:"absolute", top:"80px", left:"60px", width:"20px", height:"20px", opacity:0.7, pointerEvents:"none" }} viewBox="0 0 24 24" fill="#7c3aed"><path d="M12 2l1.5 4.5L18 8l-4.5 1.5L12 14l-1.5-4.5L6 8l4.5-1.5z"/></svg>
<svg style={{ position:"absolute", top:"120px", right:"70px", width:"14px", height:"14px", opacity:0.5, pointerEvents:"none" }} viewBox="0 0 24 24" fill="#a78bfa"><path d="M12 2l1.5 4.5L18 8l-4.5 1.5L12 14l-1.5-4.5L6 8l4.5-1.5z"/></svg>
<svg style={{ position:"absolute", bottom:"80px", right:"50px", width:"18px", height:"18px", opacity:0.6, pointerEvents:"none" }} viewBox="0 0 24 24" fill="#8b5cf6"><path d="M12 2l1.5 4.5L18 8l-4.5 1.5L12 14l-1.5-4.5L6 8l4.5-1.5z"/></svg>
```

- [ ] **Step 4: Replace avatar div**

Remove the old avatar div (the one with `👩‍💻` emoji). Replace with a blank blobby frame:

```jsx
<div style={{
  width: "100px", height: "100px",
  background: "linear-gradient(135deg, #ede9fe, #ddd6fe, #c4b5fd)",
  borderRadius: "62% 38% 46% 54% / 60% 44% 56% 40%",
  border: "3px solid rgba(255,255,255,0.9)",
  boxShadow: "0 0 0 6px rgba(255,255,255,0.4), 0 8px 28px rgba(109,40,217,0.25)",
  margin: "0 auto 20px",
  overflow: "hidden",
}} />
```

- [ ] **Step 5: Update status badge**

```jsx
<div style={{
  display: "inline-flex", alignItems: "center", gap: "7px",
  background: "rgba(255,255,255,0.65)",
  backdropFilter: "blur(12px)",
  border: "2px solid rgba(255,255,255,0.85)",
  borderRadius: "100px", padding: "6px 16px",
  marginBottom: "20px",
  animation: "fadeUp 0.8s ease 0.1s both",
}}>
  <span style={{ width:"8px", height:"8px", background:"#4ade80", borderRadius:"50%", boxShadow:"0 0 6px #4ade80", animation:"pulse 2s infinite", flexShrink:0 }} />
  <span style={{ fontSize:"13px", fontWeight:800, color:"#6d28d9" }}>CS Freshman @ UT Dallas</span>
</div>
```

- [ ] **Step 6: Update hero h1**

```jsx
<h1 style={{
  fontFamily: "'Nunito', sans-serif",
  fontWeight: 900,
  fontSize: "clamp(42px, 8vw, 72px)",
  lineHeight: 1.05,
  letterSpacing: "-1.5px",
  color: "#2e1065",
  marginBottom: "16px",
  animation: "fadeUp 0.8s ease 0.2s both",
}}>
  Harshini<br />
  <span style={{ color: "#7c3aed" }}>Bondila</span>
</h1>
```

- [ ] **Step 7: Update hero subtitle**

```jsx
<p style={{
  fontSize: "17px", color: "#5b21b6", lineHeight: 1.7,
  marginBottom: "36px", fontWeight: 600,
  animation: "fadeUp 0.8s ease 0.3s both",
}}>
  Passionate about writing clean code, solving problems,<br />and building things that matter.
</p>
```

- [ ] **Step 8: Add wavy SVG divider at bottom of hero section (inside the section, after the content div)**

```jsx
<svg viewBox="0 0 1440 48" preserveAspectRatio="none" style={{ position:"absolute", bottom:0, left:0, right:0, width:"100%", display:"block" }} xmlns="http://www.w3.org/2000/svg">
  <path d="M0,24 C240,48 480,0 720,24 C960,48 1200,0 1440,24 L1440,48 L0,48 Z" fill="#f5f3ff"/>
</svg>
```

- [ ] **Step 9: Commit**

```bash
git add src/portfolio.jsx
git commit -m "feat: lavender hero — blobs, blobby avatar frame, wavy divider, star accents"
```

---

### Task 5: Update About section

**Files:**
- Modify: `src/portfolio.jsx` (About section)

- [ ] **Step 1: Update Section wrapper bg for about**

The `<Section id="about">` wrapper needs a background. Add `background: "#f5f3ff"` to its style:

```jsx
<Section id="about" style={{ padding: "80px 24px", maxWidth: "860px", margin: "0 auto", background: "#f5f3ff", maxWidth: "100%" }}>
  <div style={{ maxWidth: "860px", margin: "0 auto" }}>
    {/* about content */}
  </div>
</Section>
```

- [ ] **Step 2: Update section label**

Replace the `<span>` label with a pill badge containing a star icon:

```jsx
<div style={{ textAlign:"center", marginBottom:"48px" }}>
  <span style={{
    display:"inline-flex", alignItems:"center", gap:"6px",
    background:"rgba(139,92,246,0.12)", color:"#7c3aed",
    fontSize:"12px", fontWeight:800, letterSpacing:"2px",
    textTransform:"uppercase", borderRadius:"100px",
    padding:"4px 14px", border:"1.5px solid rgba(139,92,246,0.25)",
    marginBottom:"10px",
  }}>
    <StarIcon /> Who I am
  </span>
  <h2 style={{ fontFamily:"'Nunito', sans-serif", fontWeight:900, fontSize:"clamp(32px, 5vw, 48px)", letterSpacing:"-1px", marginTop:"8px", color:"#2e1065" }}>
    About Me
  </h2>
</div>
```

- [ ] **Step 3: Update glass card styles**

```jsx
<div style={{
  background: "rgba(255,255,255,0.75)",
  borderRadius: "24px",
  padding: "clamp(28px, 5vw, 48px)",
  boxShadow: "0 8px 32px rgba(109,40,217,0.1)",
  border: "2px solid rgba(255,255,255,0.95)",
  display: "grid", gridTemplateColumns: "1fr 1fr", gap: "40px",
}}>
```

- [ ] **Step 4: Update bio text style**

```jsx
<p style={{ fontSize:"15px", lineHeight:1.85, color:"#4c1d95", opacity:0.85, marginBottom:"24px", fontWeight:500 }}>
```

- [ ] **Step 5: Update hobby tags with Lucide icons**

```jsx
<div style={{ display:"flex", flexWrap:"wrap", gap:"8px" }}>
  {portfolioData.hobbies.map((h, i) => {
    const icons = [<Dumbbell size={13} />, <Film size={13} />, <Laptop size={13} />];
    return (
      <span key={i} className="hobby-tag">
        {icons[i]} {h}
      </span>
    );
  })}
</div>
```

- [ ] **Step 6: Update info row icon boxes**

For each info row `<div>` icon box:

```jsx
<div style={{
  width:"40px", height:"40px",
  background:"linear-gradient(135deg, #ede9fe, #ddd6fe)",
  borderRadius:"14px",
  display:"flex", alignItems:"center", justifyContent:"center",
  fontSize:"20px", flexShrink:0,
  border:"1.5px solid rgba(196,181,253,0.5)",
  color:"#7c3aed",
}}>
```

- [ ] **Step 7: Replace info row emojis with Lucide icons**

```jsx
{ icon: <GraduationCap size={18} />, label: "University", value: "UT Dallas" },
{ icon: <BookOpen size={18} />, label: "Major", value: "Computer Science" },
{ icon: <Calendar size={18} />, label: "Year", value: "Freshman (2024–2028)" },
{ icon: <MapPin size={18} />, label: "Location", value: "Dallas, TX" },
```

Update the info label and value text styles:
```jsx
<div style={{ fontSize:"10px", fontWeight:800, color:"#a78bfa", letterSpacing:"1.5px", textTransform:"uppercase" }}>{item.label}</div>
<div style={{ fontSize:"14px", fontWeight:700, color:"#2e1065" }}>{item.value}</div>
```

- [ ] **Step 8: Commit**

```bash
git add src/portfolio.jsx
git commit -m "feat: lavender about section — glass card, Lucide info icons, star label"
```

---

### Task 6: Update Skills section

**Files:**
- Modify: `src/portfolio.jsx` (Skills section + SkillBar component)

- [ ] **Step 1: Update SkillBar card styles**

In the `SkillBar` component, update the card div style:

```jsx
<div ref={ref} style={{
  background: "rgba(255,255,255,0.75)",
  borderRadius: "20px",
  padding: "20px 24px",
  boxShadow: "0 4px 20px rgba(109,40,217,0.08)",
  border: "2px solid rgba(255,255,255,0.95)",
  animationDelay: `${index * 0.12}s`,
  animation: "fadeUp 0.6s ease both",
}}>
```

- [ ] **Step 2: Update skill bar track and fill colors**

```jsx
<div style={{ background: "#ddd6fe", borderRadius: "100px", height: "9px", overflow: "hidden" }}>
  <div style={{
    width: animated ? `${skill.level}%` : "0%",
    height: "100%",
    background: "linear-gradient(90deg, #c4b5fd, #8b5cf6, #7c3aed)",
    borderRadius: "100px",
    transition: `width 1.1s cubic-bezier(0.4,0,0.2,1) ${index * 0.15}s`,
  }} />
</div>
```

- [ ] **Step 3: Update skill name and percentage text colors**

```jsx
<span style={{ fontFamily:"'Nunito', sans-serif", fontWeight:800, fontSize:"15px", color:"#2e1065", display:"flex", alignItems:"center", gap:"8px" }}>
  {skill.icon} {skill.name}
</span>
<span style={{ fontFamily:"'DM Mono', monospace", fontSize:"13px", color:"#7c3aed", fontWeight:800, background:"#ede9fe", padding:"2px 10px", borderRadius:"100px" }}>
  {skill.level}%
</span>
```

- [ ] **Step 4: Update skills data to use Lucide icons**

In `portfolioData`, change the `icon` field from emoji strings to Lucide components:

```jsx
skills: [
  { name: "C / C++", level: 75, icon: <Cpu size={17} color="#8b5cf6" /> },
  { name: "Java", level: 70, icon: <Coffee size={17} color="#8b5cf6" /> },
  { name: "HTML / CSS", level: 80, icon: <Palette size={17} color="#8b5cf6" /> },
],
```

- [ ] **Step 5: Update section label for Skills**

Same pill badge pattern as About:

```jsx
<span style={{
  display:"inline-flex", alignItems:"center", gap:"6px",
  background:"rgba(139,92,246,0.12)", color:"#7c3aed",
  fontSize:"12px", fontWeight:800, letterSpacing:"2px",
  textTransform:"uppercase", borderRadius:"100px",
  padding:"4px 14px", border:"1.5px solid rgba(139,92,246,0.25)",
  marginBottom:"10px",
}}>
  <StarIcon /> What I know
</span>
```

- [ ] **Step 6: Update Skills Section wrapper bg**

```jsx
<Section id="skills" style={{ padding: "80px 24px", background: "#ede9fe", maxWidth: "100%" }}>
  <div style={{ maxWidth: "860px", margin: "0 auto" }}>
```

- [ ] **Step 7: Update learning banner**

```jsx
<div style={{
  marginTop: "32px",
  background: "linear-gradient(135deg, rgba(255,255,255,0.8), rgba(255,255,255,0.6))",
  border: "2px solid rgba(255,255,255,0.9)",
  borderRadius: "20px",
  padding: "18px 22px",
  display: "flex", alignItems: "center", gap: "16px",
  boxShadow: "0 4px 16px rgba(109,40,217,0.1)",
}}>
  <Sparkles size={22} color="#7c3aed" style={{ flexShrink:0 }} />
  <div>
    <div style={{ fontWeight:800, color:"#4c1d95", fontSize:"14px", marginBottom:"3px" }}>Always learning</div>
    <div style={{ color:"#6d28d9", fontSize:"13px", fontWeight:500 }}>Exploring data structures, algorithms, and more as a CS freshman — just getting started!</div>
  </div>
</div>
```

- [ ] **Step 8: Commit**

```bash
git add src/portfolio.jsx
git commit -m "feat: lavender skills section — updated cards, Lucide skill icons, learning banner"
```

---

### Task 7: Update Contact section

**Files:**
- Modify: `src/portfolio.jsx` (Contact section)

- [ ] **Step 1: Update Contact Section wrapper bg**

```jsx
<Section id="contact" style={{ padding: "80px 24px 100px", background: "#f5f3ff", maxWidth: "100%" }}>
  <div style={{ maxWidth: "660px", margin: "0 auto" }}>
```

- [ ] **Step 2: Update section label**

```jsx
<span style={{
  display:"inline-flex", alignItems:"center", gap:"6px",
  background:"rgba(139,92,246,0.12)", color:"#7c3aed",
  fontSize:"12px", fontWeight:800, letterSpacing:"2px",
  textTransform:"uppercase", borderRadius:"100px",
  padding:"4px 14px", border:"1.5px solid rgba(139,92,246,0.25)",
  marginBottom:"10px",
}}>
  <StarIcon /> Say hello
</span>
```

- [ ] **Step 3: Update contact card icon boxes**

```jsx
<div style={{
  width:"48px", height:"48px",
  background:"linear-gradient(135deg, #ede9fe, #ddd6fe)",
  borderRadius:"16px",
  display:"flex", alignItems:"center", justifyContent:"center",
  color:"#7c3aed", flexShrink:0,
  border:"1.5px solid rgba(196,181,253,0.5)",
}}>
```

- [ ] **Step 4: Replace email icon with Lucide Mail**

```jsx
<Mail size={22} />
```

- [ ] **Step 5: Replace GitHub icon**

Use the `GitHubIcon` component defined in Task 1:

```jsx
<GitHubIcon />
```

- [ ] **Step 6: Update contact label and value styles**

```jsx
<div style={{ fontSize:"11px", fontWeight:800, color:"#a78bfa", letterSpacing:"1.5px", textTransform:"uppercase", marginBottom:"2px" }}>Email</div>
<div style={{ fontWeight:700, color:"#2e1065", fontSize:"15px" }}>{portfolioData.contact.email}</div>
```

- [ ] **Step 7: Update footer**

```jsx
<p style={{ textAlign:"center", color:"#9333ea", fontSize:"13px", marginTop:"40px", fontWeight:700, display:"flex", alignItems:"center", justifyContent:"center", gap:"6px" }}>
  Made with <Heart size={14} style={{ fill:"#9333ea", stroke:"#9333ea" }} /> by Harshini Bondila
</p>
```

- [ ] **Step 8: Commit**

```bash
git add src/portfolio.jsx
git commit -m "feat: lavender contact section — updated cards, Lucide icons, footer heart"
```

---

### Task 8: Fix Section component and full-width section backgrounds

**Files:**
- Modify: `src/portfolio.jsx` (Section component)

The `Section` component currently applies `maxWidth` and `margin: auto` — but for full-width section backgrounds (skills/contact), we need the bg to go edge-to-edge while keeping content centred.

- [ ] **Step 1: Update Section component to support fullWidth**

```jsx
function Section({ id, children, style = {}, innerStyle = {} }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setVisible(true); },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id={id} ref={ref} style={{
      opacity: visible ? 1 : 0,
      transform: visible ? "translateY(0)" : "translateY(32px)",
      transition: "opacity 0.7s ease, transform 0.7s ease",
      ...style
    }}>
      <div style={innerStyle}>
        {children}
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Update Section usages in About, Skills, Contact**

About:
```jsx
<Section id="about"
  style={{ background: "#f5f3ff" }}
  innerStyle={{ padding: "80px 24px", maxWidth: "860px", margin: "0 auto" }}
>
```

Skills:
```jsx
<Section id="skills"
  style={{ background: "#ede9fe" }}
  innerStyle={{ padding: "80px 24px", maxWidth: "860px", margin: "0 auto" }}
>
```

Contact:
```jsx
<Section id="contact"
  style={{ background: "#f5f3ff" }}
  innerStyle={{ padding: "80px 24px 100px", maxWidth: "660px", margin: "0 auto" }}
>
```

- [ ] **Step 3: Verify layout looks correct in browser — sections should have full-width bg colors with centred content**

- [ ] **Step 4: Commit**

```bash
git add src/portfolio.jsx
git commit -m "feat: full-width section backgrounds via Section innerStyle prop"
```

---

### Task 9: Final polish + push

- [ ] **Step 1: Check all sections in browser at http://localhost:3000**

Verify:
- Nav is frosted glass, shows "Harshini Bondila" in full
- Hero is `#c4b5fd` bg with blobs, star accents, blank blob avatar, wavy bottom
- About is `#f5f3ff` bg with glass card, Lucide icons, pill tags
- Skills is `#ede9fe` bg with glass skill cards, Lucide icons
- Contact is `#f5f3ff` bg with glass cards, Mail + GitHub icons
- Scroll animations work
- Skill bars animate on scroll

- [ ] **Step 2: Check mobile layout (DevTools → responsive mode at 375px width)**

Ensure the about grid doesn't overflow on mobile. If it does, add a media query:

```css
@media (max-width: 600px) {
  .about-grid { grid-template-columns: 1fr !important; }
}
```

Add this to the `<style>` block in `portfolio.jsx`.

- [ ] **Step 3: Push to origin**

```bash
git push origin dev
```

- [ ] **Step 4: Done — share the URL with Harshini to add her photo to the avatar blob**

The avatar `div` has `overflow: hidden` — she can add `<img src="..." style={{ width:"100%", height:"100%", objectFit:"cover" }} />` inside it when ready.
