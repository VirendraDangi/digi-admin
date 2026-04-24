"use client";

import { useEffect, useRef, useState } from "react";

const TWEAK_DEFAULTS = {
  accentColor: "#4f8eff",
  heroHeadline: "Build Your Own Enterprise LMS — Faster Than You Think",
  ctaText: "Request Free Demo",
  theme: "dark",
};

const PRODUCT_VISUALS = {
  adminDashboard: {
    variant: "admin",
    alt: "A custom LMS admin dashboard mockup with navigation, KPI cards, and activity blocks",
  },
  adminCustomize: {
    variant: "admin-alt",
    alt: "A configurable LMS admin home screen mockup",
  },
  courseCatalog: {
    variant: "catalog",
    alt: "A branded LMS course catalog mockup with search and course cards",
  },
  courseHubHero: {
    variant: "catalog-alt",
    alt: "An LMS learning hub mockup with featured learning paths",
  },
  coursePlayer: {
    variant: "player",
    alt: "A learner course player mockup with video and lesson navigation",
  },
  assessmentBuilder: {
    variant: "assessment",
    alt: "An LMS assessment builder mockup with question editing and settings",
  },
  aiQuestions: {
    variant: "ai",
    alt: "An AI-powered LMS authoring assistant mockup",
  },
  aiFeedback: {
    variant: "assistant",
    alt: "An LMS learning assistant mockup with chat and recommendations",
  },
  salesFlows: {
    variant: "commerce",
    alt: "An LMS commerce dashboard mockup with bundles, orders, and revenue",
  },
  customReports: {
    variant: "reports",
    alt: "An LMS reporting dashboard mockup with charts and insights",
  },
  scheduledReports: {
    variant: "reports-alt",
    alt: "An LMS scheduled reports mockup with distribution and timeline tracking",
  },
  gradebook: {
    variant: "gradebook",
    alt: "An LMS gradebook mockup with scores and cohort performance",
  },
};

const countryCodeOptions = [
  { id: "IN", label: "🇮🇳 +91 IN" },
  { id: "US", label: "🇺🇸 +1 US" },
  { id: "CA", label: "🇨🇦 +1 CA" },
  { id: "GB", label: "🇬🇧 +44 UK" },
  { id: "AE", label: "🇦🇪 +971 UAE" },
  { id: "AU", label: "🇦🇺 +61 AU" },
  { id: "SG", label: "🇸🇬 +65 SG" },
  { id: "DE", label: "🇩🇪 +49 DE" },
  { id: "FR", label: "🇫🇷 +33 FR" },
  { id: "IT", label: "🇮🇹 +39 IT" },
  { id: "ES", label: "🇪🇸 +34 ES" },
  { id: "NL", label: "🇳🇱 +31 NL" },
  { id: "CH", label: "🇨🇭 +41 CH" },
  { id: "SE", label: "🇸🇪 +46 SE" },
  { id: "NO", label: "🇳🇴 +47 NO" },
  { id: "DK", label: "🇩🇰 +45 DK" },
  { id: "JP", label: "🇯🇵 +81 JP" },
  { id: "KR", label: "🇰🇷 +82 KR" },
  { id: "CN", label: "🇨🇳 +86 CN" },
  { id: "HK", label: "🇭🇰 +852 HK" },
  { id: "MY", label: "🇲🇾 +60 MY" },
  { id: "TH", label: "🇹🇭 +66 TH" },
  { id: "ID", label: "🇮🇩 +62 ID" },
  { id: "PH", label: "🇵🇭 +63 PH" },
  { id: "BD", label: "🇧🇩 +880 BD" },
  { id: "LK", label: "🇱🇰 +94 LK" },
  { id: "NP", label: "🇳🇵 +977 NP" },
  { id: "PK", label: "🇵🇰 +92 PK" },
  { id: "ZA", label: "🇿🇦 +27 ZA" },
  { id: "EG", label: "🇪🇬 +20 EG" },
  { id: "SA", label: "🇸🇦 +966 SA" },
  { id: "QA", label: "🇶🇦 +974 QA" },
  { id: "KW", label: "🇰🇼 +965 KW" },
  { id: "OM", label: "🇴🇲 +968 OM" },
  { id: "BR", label: "🇧🇷 +55 BR" },
  { id: "MX", label: "🇲🇽 +52 MX" },
];

const teamSizeOptions = ["1–50", "51–200", "201–1000", "1000+"];

const requirementOptions = [
  "Corporate Training LMS",
  "Ed-Tech Platform",
  "Compliance Training",
  "E-Commerce Courses",
  "Custom LMS",
];

const styles = `
@import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&family=DM+Sans:ital,wght@0,300;0,400;0,500;0,600;1,400&display=swap');

*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
:root {
  --navy: #060c1a;
  --navy2: #0d1528;
  --navy3: #111d35;
  --blue: #3b82f6;
  --blue-light: #60a5fa;
  --violet: #7c3aed;
  --cyan: #06b6d4;
  --accent: #4f8eff;
  --accent2: #a78bfa;
  --white: #f0f4ff;
  --muted: #8899bb;
  --border: rgba(255,255,255,0.08);
  --card: rgba(255,255,255,0.04);
  --gradient: linear-gradient(135deg, #3b82f6 0%, #7c3aed 100%);
  --gradient2: linear-gradient(135deg, #06b6d4 0%, #3b82f6 60%, #7c3aed 100%);
}
html { scroll-behavior: smooth; }
body {
  font-family: 'DM Sans', sans-serif;
  background: var(--navy);
  color: var(--white);
  line-height: 1.6;
  overflow-x: hidden;
}
.digiflex-lms-page {
  font-family: 'DM Sans', sans-serif;
  background: var(--navy);
  color: var(--white);
  line-height: 1.6;
  overflow-x: hidden;
  position: relative;
  min-height: 100vh;
}
h1,h2,h3,h4,h5 { font-family: 'Space Grotesk', sans-serif; line-height: 1.2; }

::-webkit-scrollbar { width: 6px; }
::-webkit-scrollbar-track { background: var(--navy); }
::-webkit-scrollbar-thumb { background: var(--accent); border-radius: 3px; }

.digiflex-lms-page::before {
  content: '';
  position: fixed; inset: 0;
  background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.03'/%3E%3C/svg%3E");
  pointer-events: none; z-index: 0; opacity: 0.4;
}

.digiflex-lms-page-content { position: relative; z-index: 1; }

.nav {
  position: fixed; top: 0; left: 0; right: 0;
  z-index: 100;
  display: flex; align-items: center; justify-content: space-between;
  padding: 0 5%;
  height: 68px;
  background: rgba(6, 12, 26, 0.85);
  backdrop-filter: blur(20px);
  border-bottom: 1px solid var(--border);
  transition: all 0.3s;
}
.nav-logo {
  display: flex; align-items: center; gap: 10px;
  font-family: 'Space Grotesk', sans-serif;
  font-size: 1.3rem; font-weight: 700;
  letter-spacing: -0.02em;
}
.nav-logo span.dot { color: var(--accent); }
.nav-logo .badge {
  font-size: 0.6rem; font-weight: 600;
  background: var(--gradient);
  padding: 2px 6px; border-radius: 4px;
  color: white; letter-spacing: 0.05em; text-transform: uppercase;
  margin-top: -8px;
}
.nav-links { display: flex; gap: 32px; align-items: center; }
.nav-links a {
  color: var(--muted); text-decoration: none; font-size: 0.9rem; font-weight: 500;
  transition: color 0.2s;
}
.nav-links a:hover { color: var(--white); }
.nav-cta {
  background: var(--gradient); color: white;
  border: none; padding: 10px 22px; border-radius: 8px;
  font-family: 'Space Grotesk', sans-serif; font-weight: 600; font-size: 0.9rem;
  cursor: pointer; transition: opacity 0.2s, transform 0.2s;
}
.nav-cta:hover { opacity: 0.9; transform: translateY(-1px); }

.hero {
  min-height: 100vh;
  display: grid; grid-template-columns: minmax(0, 1fr) minmax(560px, 620px);
  gap: 64px;
  align-items: center;
  padding: 100px 5% 60px;
  position: relative; overflow: hidden;
}
.hero::before {
  content: '';
  position: absolute; top: -200px; left: -100px;
  width: 700px; height: 700px;
  background: radial-gradient(circle, rgba(79,142,255,0.15) 0%, transparent 70%);
  pointer-events: none;
}
.hero::after {
  content: '';
  position: absolute; bottom: -200px; right: 0;
  width: 600px; height: 600px;
  background: radial-gradient(circle, rgba(124,58,237,0.12) 0%, transparent 70%);
  pointer-events: none;
}
.hero-tag {
  display: inline-flex; align-items: center; gap: 8px;
  background: rgba(79,142,255,0.1); border: 1px solid rgba(79,142,255,0.3);
  color: var(--blue-light); padding: 6px 14px; border-radius: 100px;
  font-size: 0.8rem; font-weight: 600; letter-spacing: 0.04em; text-transform: uppercase;
  margin-bottom: 24px;
}
.hero-tag .dot-pulse {
  width: 8px; height: 8px; border-radius: 50%;
  background: var(--cyan);
  animation: pulse 2s infinite;
}
@keyframes pulse {
  0%,100% { opacity: 1; transform: scale(1); }
  50% { opacity: 0.5; transform: scale(0.8); }
}
.hero h1 {
  font-size: clamp(2.5rem, 5vw, 4rem);
  font-weight: 700; letter-spacing: -0.03em;
  line-height: 1.1;
  margin-bottom: 24px;
}
.hero h1 .gradient-text {
  background: linear-gradient(90deg, #06b6d4, #3b82f6, #7c3aed, #3b82f6, #06b6d4);
  background-size: 200% auto;
  -webkit-background-clip: text; -webkit-text-fill-color: transparent;
  background-clip: text;
  animation: shimmer 4s linear infinite;
}
.hero-sub {
  font-size: 1.15rem; color: var(--muted); line-height: 1.7;
  max-width: 560px; margin-bottom: 36px;
}
.hero-bullets {
  display: flex; flex-wrap: wrap; gap: 12px; margin-bottom: 36px;
}
.hero-bullet {
  display: flex; align-items: center; gap: 8px;
  font-size: 0.9rem; color: #c4d0eb;
}
.hero-bullet svg { color: var(--cyan); flex-shrink: 0; }

.form-card {
  background: rgba(255,255,255,0.04);
  border: 1px solid rgba(255,255,255,0.1);
  border-radius: 20px; padding: 36px 32px;
  min-height: 640px;
  backdrop-filter: blur(20px);
  position: relative; z-index: 2;
  box-shadow: 0 40px 80px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.08);
}
.form-card h3 {
  font-size: 1.4rem; font-weight: 700; margin-bottom: 6px;
  letter-spacing: -0.02em;
}
.form-card p { color: var(--muted); font-size: 0.9rem; margin-bottom: 24px; }
.form-group { margin-bottom: 16px; }
.form-group label {
  display: block; font-size: 0.8rem; font-weight: 600;
  color: var(--muted); margin-bottom: 6px; letter-spacing: 0.03em; text-transform: uppercase;
}
.form-group input, .form-group select, .form-group textarea {
  width: 100%;
  background: rgba(255,255,255,0.05);
  border: 1px solid rgba(255,255,255,0.1);
  border-radius: 10px; padding: 12px 16px;
  color: var(--white); font-family: 'DM Sans', sans-serif; font-size: 0.95rem;
  outline: none; transition: border-color 0.2s, background 0.2s;
}
.form-group input:focus, .form-group select:focus, .form-group textarea:focus {
  border-color: var(--accent); background: rgba(79,142,255,0.08);
}
.form-group input::placeholder, .form-group textarea::placeholder { color: rgba(136,153,187,0.6); }
.form-group select { cursor: pointer; }
.form-group select option { background: var(--navy2); }
.form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
.form-row-single { grid-template-columns: 1fr; }
.phone-input-group {
  display: grid;
  grid-template-columns: minmax(180px, 0.48fr) minmax(0, 1fr);
  gap: 10px;
}
.phone-input-group select,
.phone-input-group input {
  min-width: 0;
}
.phone-input-group select {
  padding-left: 12px;
  padding-right: 10px;
  font-size: 0.86rem;
}
.submit-btn {
  width: 100%; padding: 14px;
  background: var(--gradient); border: none;
  color: white; font-family: 'Space Grotesk', sans-serif;
  font-weight: 700; font-size: 1rem; border-radius: 10px;
  cursor: pointer; transition: transform 0.2s, opacity 0.2s;
  margin-top: 8px;
  position: relative; overflow: hidden;
}
.submit-btn::after {
  content: ''; position: absolute; inset: 0;
  background: linear-gradient(to right, transparent, rgba(255,255,255,0.1), transparent);
  transform: translateX(-100%);
  transition: transform 0.5s;
}
.submit-btn:hover::after { transform: translateX(100%); }
.submit-btn:hover { transform: translateY(-2px); }
.form-note { text-align: center; font-size: 0.78rem; color: var(--muted); margin-top: 12px; }

.stats-bar {
  background: var(--navy2);
  border-top: 1px solid var(--border);
  border-bottom: 1px solid var(--border);
  padding: 28px 5%;
  display: grid; grid-template-columns: repeat(5, 1fr);
  gap: 24px;
}
.stat-item { text-align: center; }
.stat-num {
  font-family: 'Space Grotesk', sans-serif;
  font-size: 2.2rem; font-weight: 700; letter-spacing: -0.03em;
  background: var(--gradient2);
  -webkit-background-clip: text; -webkit-text-fill-color: transparent;
  background-clip: text;
}
.stat-label { font-size: 0.85rem; color: var(--muted); margin-top: 4px; }

section { padding: 72px 5%; }
.section-tag {
  display: inline-flex; align-items: center; gap: 8px;
  color: var(--blue-light);
  font-size: 0.8rem; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase;
  margin-bottom: 16px;
}
.section-tag::before {
  content: ''; display: block;
  width: 20px; height: 2px; background: var(--gradient);
}
.section-title {
  font-size: clamp(1.8rem, 3.5vw, 2.8rem);
  font-weight: 700; letter-spacing: -0.03em;
  margin-bottom: 16px;
  text-align: center;
}
.section-title .gradient-text,
.form2-left h2 .gradient-text {
  display: inline-block;
}
.section-sub {
  font-size: 1.05rem; color: var(--muted); max-width: 640px; line-height: 1.7;
  margin-bottom: 40px; text-align: center;
  margin-left: auto; margin-right: auto;
}

section > .section-tag,
section > div > .section-tag { display: block; text-align: center; }
section > .section-tag::before,
section > div > .section-tag::before { display: none; }
section > .section-tag::after,
section > div > .section-tag::after {
  content: ''; display: block;
  width: 32px; height: 2px; background: var(--gradient);
  margin: 6px auto 0;
}
.builder-layout .section-tag,
.commerce-layout .section-tag,
.form2-left .section-tag {
  display: inline-flex; text-align: left;
}
.builder-layout .section-tag::before,
.commerce-layout .section-tag::before,
.form2-left .section-tag::before { display: block; }
.builder-layout .section-tag::after,
.commerce-layout .section-tag::after,
.form2-left .section-tag::after { display: none; }
.builder-layout .section-title,
.commerce-layout .section-title,
.form2-left h2 { text-align: left; }
.builder-layout .section-sub,
.commerce-layout .section-sub { text-align: left; margin-left: 0; margin-right: 0; }

.panels-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; }
.panel-card {
  background: var(--card); border: 1px solid var(--border);
  border-radius: 20px; padding: 36px 30px;
  transition: transform 0.35s cubic-bezier(0.16,1,0.3,1), border-color 0.3s, box-shadow 0.35s;
  position: relative; overflow: hidden;
}
.panel-card::before {
  content: ''; position: absolute; top: 0; left: 0; right: 0;
  height: 3px; background: var(--gradient);
  transform: scaleX(0); transform-origin: left;
  transition: transform 0.3s;
}
.panel-card:hover {
  transform: translateY(-8px);
  border-color: rgba(79,142,255,0.3);
  box-shadow: 0 24px 60px rgba(0,0,0,0.3);
}
.panel-card:hover::before { transform: scaleX(1); }
.panel-icon {
  width: 56px; height: 56px; border-radius: 16px;
  display: flex; align-items: center; justify-content: center;
  margin-bottom: 24px; font-size: 1.5rem;
}
.panel-card h3 { font-size: 1.3rem; font-weight: 700; margin-bottom: 12px; }
.panel-card p { color: var(--muted); font-size: 0.95rem; line-height: 1.7; margin-bottom: 20px; }
.feature-list { list-style: none; }
.feature-list li {
  display: flex; align-items: flex-start; gap: 10px;
  font-size: 0.88rem; color: #c4d0eb; padding: 6px 0;
  border-bottom: 1px solid rgba(255,255,255,0.04);
}
.feature-list li:last-child { border-bottom: none; }
.check { color: var(--cyan); margin-top: 2px; flex-shrink: 0; }

.builder-section {
  background: var(--navy2);
}
.builder-layout {
  display: grid; grid-template-columns: 1fr 1fr; gap: 80px; align-items: center;
}
.builder-mockup {
  background: var(--navy3);
  border: 1px solid var(--border); border-radius: 16px;
  overflow: hidden; position: relative;
}
.mockup-bar {
  background: rgba(255,255,255,0.05);
  border-bottom: 1px solid var(--border);
  padding: 12px 16px;
  display: flex; align-items: center; gap: 8px;
}
.mockup-dot { width: 10px; height: 10px; border-radius: 50%; }
.mockup-title {
  font-size: 0.75rem; color: var(--muted); margin-left: 8px;
  font-family: 'Space Grotesk', sans-serif; font-weight: 600;
}
.mockup-body { padding: 24px; }
.slide-canvas {
  background: #1a2540;
  border: 1px solid var(--border); border-radius: 10px;
  height: 200px; display: flex; align-items: center; justify-content: center;
  flex-direction: column; gap: 12px; margin-bottom: 16px;
  position: relative; overflow: hidden;
}
.slide-canvas-label {
  font-size: 0.7rem; color: var(--muted); text-transform: uppercase;
  letter-spacing: 0.1em; position: absolute; top: 12px; left: 12px;
}
.slide-element {
  background: var(--gradient); border-radius: 6px;
  padding: 8px 20px; font-size: 0.8rem; font-weight: 600;
  color: white; cursor: pointer;
}
.slide-img-block {
  width: 80px; height: 52px;
  background: repeating-linear-gradient(45deg, rgba(255,255,255,0.04) 0px, rgba(255,255,255,0.04) 4px, transparent 4px, transparent 8px);
  border: 1px dashed rgba(255,255,255,0.15); border-radius: 6px;
  display: flex; align-items: center; justify-content: center;
  font-size: 0.65rem; color: var(--muted);
}
.slide-thumbnails { display: flex; gap: 8px; overflow-x: auto; }
.slide-thumb {
  flex-shrink: 0; width: 72px; height: 48px;
  background: var(--navy); border: 1px solid var(--border); border-radius: 6px;
  display: flex; align-items: center; justify-content: center;
  font-size: 0.65rem; color: var(--muted);
  transition: border-color 0.2s;
}
.slide-thumb.active { border-color: var(--accent); }
.builder-workspace {
  display: flex;
  gap: 12px;
  margin-bottom: 16px;
  align-items: stretch;
}
.builder-element-item.is-media {
  position: relative;
  border-color: rgba(79,142,255,0.32) !important;
  background: rgba(79,142,255,0.09) !important;
  box-shadow: 0 0 0 1px rgba(79,142,255,0.08), 0 12px 28px rgba(59,130,246,0.12);
  animation: builderSourcePulse 3.2s ease-in-out infinite;
}
.builder-element-item.is-media::after {
  content: "Drag";
  position: absolute;
  top: 50%;
  right: 8px;
  transform: translateY(-50%);
  font-size: 0.58rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: #8cc7ff;
}
.builder-drag-layer {
  position: absolute;
  inset: 0;
  pointer-events: none;
}
.builder-drag-path {
  position: absolute;
  top: 54px;
  right: 78px;
  width: 198px;
  height: 88px;
  border-top: 2px dashed rgba(96,165,250,0.22);
  border-right: 2px dashed rgba(96,165,250,0.18);
  border-top-right-radius: 90px;
  filter: drop-shadow(0 0 10px rgba(59,130,246,0.22));
  opacity: 0.55;
}
.builder-drag-path::after {
  content: "";
  position: absolute;
  top: -6px;
  left: 22%;
  width: 52px;
  height: 10px;
  border-radius: 999px;
  background: linear-gradient(90deg, rgba(255,255,255,0), rgba(125,211,252,0.95), rgba(255,255,255,0));
  filter: blur(0.2px);
  animation: builderPathFlow 3.2s ease-in-out infinite;
}
.builder-drop-zone {
  position: absolute;
  top: 88px;
  left: 162px;
  width: 116px;
  height: 74px;
  border-radius: 16px;
  border: 1px dashed rgba(125,211,252,0.35);
  background: rgba(6,182,212,0.08);
  box-shadow: inset 0 0 0 1px rgba(96,165,250,0.08);
  animation: builderDropPulse 3.2s ease-in-out infinite;
}
.builder-drop-zone::before {
  content: "Drop media";
  position: absolute;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  white-space: nowrap;
  font-size: 0.62rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: rgba(200,231,255,0.82);
}
.builder-drag-asset {
  position: absolute;
  top: 30px;
  right: 28px;
  width: 132px;
  padding: 10px 12px;
  border-radius: 14px;
  border: 1px solid rgba(96,165,250,0.26);
  background: linear-gradient(135deg, rgba(59,130,246,0.28), rgba(124,58,237,0.22));
  box-shadow: 0 18px 40px rgba(7,12,26,0.38);
  display: flex;
  align-items: center;
  gap: 10px;
  backdrop-filter: blur(12px);
  animation: builderDragLoop 3.2s cubic-bezier(0.22, 1, 0.36, 1) infinite;
  transform-origin: center;
}
.builder-drag-thumb {
  width: 34px;
  height: 34px;
  border-radius: 10px;
  background: linear-gradient(135deg, rgba(255,255,255,0.26), rgba(255,255,255,0.12));
  display: flex;
  align-items: center;
  justify-content: center;
  color: #eef6ff;
  font-size: 0.9rem;
}
.builder-drag-copy {
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.builder-drag-copy strong {
  font-size: 0.72rem;
  line-height: 1.1;
  color: #eef6ff;
  font-family: 'Space Grotesk', sans-serif;
}
.builder-drag-copy span {
  font-size: 0.62rem;
  color: rgba(220,232,255,0.72);
}
.builder-cursor {
  position: absolute;
  right: 8px;
  bottom: -12px;
  font-size: 1rem;
  filter: drop-shadow(0 10px 16px rgba(0,0,0,0.32));
}

@keyframes builderDragLoop {
  0%, 14% {
    transform: translate(0, 0) scale(0.96) rotate(0deg);
    opacity: 0;
  }
  22% {
    opacity: 1;
  }
  48% {
    transform: translate(-64px, 30px) scale(1) rotate(-4deg);
    opacity: 1;
  }
  66% {
    transform: translate(-132px, 84px) scale(0.94) rotate(-7deg);
    opacity: 0.98;
  }
  78% {
    transform: translate(-132px, 84px) scale(0.88) rotate(-7deg);
    opacity: 0;
  }
  100% {
    transform: translate(-132px, 84px) scale(0.88) rotate(-7deg);
    opacity: 0;
  }
}

@keyframes builderPathFlow {
  0%, 16% { opacity: 0; transform: translateX(0); }
  28% { opacity: 1; }
  66% { opacity: 1; transform: translateX(112px); }
  82%, 100% { opacity: 0; transform: translateX(132px); }
}

@keyframes builderDropPulse {
  0%, 24%, 100% {
    border-color: rgba(125,211,252,0.22);
    background: rgba(6,182,212,0.05);
    box-shadow: inset 0 0 0 1px rgba(96,165,250,0.04);
  }
  54%, 70% {
    border-color: rgba(125,211,252,0.52);
    background: rgba(6,182,212,0.12);
    box-shadow: 0 0 0 10px rgba(6,182,212,0.06), inset 0 0 0 1px rgba(96,165,250,0.14);
  }
}

@keyframes builderSourcePulse {
  0%, 100% {
    transform: translateX(0);
    box-shadow: 0 0 0 1px rgba(79,142,255,0.08), 0 12px 28px rgba(59,130,246,0.12);
  }
  50% {
    transform: translateX(2px);
    box-shadow: 0 0 0 1px rgba(79,142,255,0.16), 0 16px 34px rgba(59,130,246,0.18);
  }
}

@media (prefers-reduced-motion: reduce) {
  .builder-element-item.is-media,
  .builder-drag-asset,
  .builder-drag-path::after,
  .builder-drop-zone {
    animation: none !important;
  }
}

.features-list-2col {
  display: grid; grid-template-columns: 1fr 1fr; gap: 0;
}
.feat-item {
  display: flex; align-items: flex-start; gap: 14px;
  padding: 18px 0; border-bottom: 1px solid var(--border);
}
.feat-item:nth-last-child(-n+2) { border-bottom: none; }
.feat-icon {
  width: 36px; height: 36px; border-radius: 10px;
  background: rgba(79,142,255,0.1);
  display: flex; align-items: center; justify-content: center;
  flex-shrink: 0; font-size: 1rem;
}
.feat-title { font-size: 0.9rem; font-weight: 600; margin-bottom: 2px; }
.feat-sub { font-size: 0.8rem; color: var(--muted); line-height: 1.4; }

.question-types {
  display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px;
  margin-bottom: 48px;
}
.q-type {
  background: var(--card); border: 1px solid var(--border);
  border-radius: 14px; padding: 20px;
  transition: all 0.25s;
}
.q-type:hover { border-color: rgba(167,139,250,0.4); background: rgba(167,139,250,0.06); }
.q-type-icon { font-size: 1.4rem; margin-bottom: 10px; }
.q-type-name { font-size: 0.9rem; font-weight: 600; margin-bottom: 4px; }
.q-type-desc { font-size: 0.78rem; color: var(--muted); }

.ai-section { background: linear-gradient(135deg, #060c1a 0%, #0d0a22 50%, #060c1a 100%); }
.ai-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; }
.ai-card {
  background: linear-gradient(135deg, rgba(124,58,237,0.12) 0%, rgba(79,142,255,0.08) 100%);
  border: 1px solid rgba(124,58,237,0.2);
  border-radius: 20px; padding: 32px 28px;
  transition: transform 0.35s cubic-bezier(0.16,1,0.3,1), box-shadow 0.35s, border-color 0.3s;
}
.ai-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 20px 60px rgba(124,58,237,0.2);
  border-color: rgba(124,58,237,0.4);
}
.ai-card-badge {
  display: inline-block;
  background: linear-gradient(135deg, #7c3aed, #3b82f6);
  padding: 4px 10px; border-radius: 20px;
  font-size: 0.7rem; font-weight: 700; letter-spacing: 0.05em;
  text-transform: uppercase; color: white; margin-bottom: 16px;
}
.ai-card h4 { font-size: 1.1rem; font-weight: 700; margin-bottom: 10px; }
.ai-card p { font-size: 0.88rem; color: var(--muted); line-height: 1.7; }

.commerce-layout { display: grid; grid-template-columns: 1fr 1fr; gap: 80px; align-items: center; }
.commerce-features { display: flex; flex-direction: column; gap: 20px; }
.commerce-feat {
  display: flex; gap: 18px;
  padding: 20px; background: var(--card); border: 1px solid var(--border);
  border-radius: 14px; transition: border-color 0.2s;
}
.commerce-feat:hover { border-color: rgba(6,182,212,0.3); }
.commerce-feat-icon {
  width: 44px; height: 44px; border-radius: 12px;
  background: rgba(6,182,212,0.1);
  display: flex; align-items: center; justify-content: center;
  flex-shrink: 0; font-size: 1.2rem;
}
.commerce-feat-content h4 { font-size: 0.95rem; font-weight: 600; margin-bottom: 4px; }
.commerce-feat-content p { font-size: 0.83rem; color: var(--muted); line-height: 1.5; }

.pricing-mockup {
  background: var(--navy3); border: 1px solid var(--border);
  border-radius: 20px; padding: 32px; text-align: center;
}
.pricing-mockup h4 { font-size: 1rem; color: var(--muted); margin-bottom: 8px; }
.price-display {
  font-family: 'Space Grotesk', sans-serif; font-size: 3rem; font-weight: 700;
  background: var(--gradient2); -webkit-background-clip: text;
  -webkit-text-fill-color: transparent; background-clip: text;
  margin-bottom: 4px;
}
.price-note { font-size: 0.8rem; color: var(--muted); margin-bottom: 24px; }
.price-items { text-align: left; display: flex; flex-direction: column; gap: 12px; }
.price-item {
  display: flex; justify-content: space-between; align-items: center;
  padding: 10px 14px; background: rgba(255,255,255,0.03);
  border-radius: 8px; font-size: 0.85rem;
}
.price-item span:last-child { color: var(--cyan); font-weight: 600; }

.cta-strip {
  background: var(--gradient);
  padding: 60px 5%;
  text-align: center;
}
.cta-strip h2 { font-size: clamp(1.8rem, 3vw, 2.5rem); font-weight: 700; margin-bottom: 16px; }
.cta-strip p { color: rgba(255,255,255,0.8); font-size: 1.05rem; margin-bottom: 32px; }
.cta-btns { display: flex; gap: 16px; justify-content: center; flex-wrap: wrap; }
.btn-white {
  background: white; color: #3b82f6;
  border: none; padding: 14px 32px; border-radius: 10px;
  font-family: 'Space Grotesk', sans-serif; font-weight: 700; font-size: 1rem;
  cursor: pointer; transition: transform 0.2s;
}
.btn-white:hover { transform: translateY(-2px); }
.btn-outline-white {
  background: transparent; color: white;
  border: 2px solid rgba(255,255,255,0.4); padding: 14px 32px; border-radius: 10px;
  font-family: 'Space Grotesk', sans-serif; font-weight: 700; font-size: 1rem;
  cursor: pointer; transition: all 0.2s;
}
.btn-outline-white:hover { background: rgba(255,255,255,0.1); }

.reports-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 20px; margin-bottom: 36px; }
.report-card {
  background: var(--card); border: 1px solid var(--border);
  border-radius: 16px; padding: 28px 24px; text-align: center;
  transition: all 0.3s;
}
.report-card:hover { transform: translateY(-4px); border-color: rgba(79,142,255,0.3); }
.report-num {
  font-family: 'Space Grotesk', sans-serif; font-size: 2.2rem; font-weight: 700;
  background: var(--gradient2); -webkit-background-clip: text;
  -webkit-text-fill-color: transparent; background-clip: text;
  margin-bottom: 6px;
}
.report-label { font-size: 0.85rem; color: var(--muted); }

.visual-story-grid {
  display: grid;
  grid-template-columns: 1.15fr 0.85fr 0.85fr;
  gap: 22px;
  margin-top: 36px;
}
.visual-story-card {
  position: relative;
  min-height: 280px;
  border-radius: 24px;
  overflow: hidden;
  border: 1px solid rgba(255,255,255,0.1);
  background: rgba(255,255,255,0.03);
  box-shadow: 0 24px 70px rgba(0,0,0,0.28);
  isolation: isolate;
  transition: transform 0.45s cubic-bezier(0.16,1,0.3,1), box-shadow 0.45s ease, border-color 0.35s ease;
}
.visual-story-card::before {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, rgba(6,12,26,0.02) 0%, rgba(6,12,26,0.18) 45%, rgba(6,12,26,0.86) 100%);
  z-index: 1;
}
.visual-story-card::after {
  content: '';
  position: absolute;
  inset: 1px;
  border-radius: 23px;
  border: 1px solid rgba(255,255,255,0.05);
  pointer-events: none;
  z-index: 2;
}
.visual-story-card:hover {
  transform: translateY(-10px);
  border-color: rgba(96,165,250,0.28);
  box-shadow: 0 38px 90px rgba(0,0,0,0.38);
}
.visual-story-card:hover .product-mock {
  transform: scale(1.06);
  filter: saturate(1.05) contrast(1.02) brightness(1.02);
}
.visual-story-surface {
  position: absolute;
  inset: 0;
  z-index: 0;
}
.visual-story-card.theme-solid {
  background:
    radial-gradient(circle at top left, rgba(96,165,250,0.12), transparent 34%),
    linear-gradient(180deg, rgba(17,25,49,0.96) 0%, rgba(9,15,30,0.98) 100%);
}
.visual-story-card.theme-solid::before {
  background: linear-gradient(180deg, rgba(8,13,27,0.04) 0%, rgba(8,13,27,0.12) 34%, rgba(8,13,27,0.82) 100%);
}
.visual-story-card.tone-admin {
  --story-solid-start: #e6eeff;
  --story-solid-end: #bccfff;
  --story-solid-glow: rgba(79,142,255,0.16);
  --story-solid-panel: rgba(255,255,255,0.34);
  --story-solid-panel-strong: rgba(81,123,232,0.34);
  --story-solid-surface: rgba(255,255,255,0.18);
}
.visual-story-card.tone-violet {
  --story-solid-start: #e7ddff;
  --story-solid-end: #c5b1ff;
  --story-solid-glow: rgba(124,58,237,0.16);
  --story-solid-panel: rgba(255,255,255,0.2);
  --story-solid-panel-strong: rgba(76,48,160,0.34);
  --story-solid-surface: rgba(255,255,255,0.12);
}
.visual-story-card.tone-midnight {
  --story-solid-start: #1b2446;
  --story-solid-end: #0a1021;
  --story-solid-glow: rgba(56,189,248,0.15);
  --story-solid-panel: rgba(255,255,255,0.08);
  --story-solid-panel-strong: rgba(88,110,255,0.34);
  --story-solid-surface: rgba(255,255,255,0.06);
}
.visual-story-solid {
  position: absolute;
  inset: 0;
  padding: 22px;
  background:
    radial-gradient(circle at 14% 18%, var(--story-solid-glow), transparent 28%),
    linear-gradient(135deg, var(--story-solid-start) 0%, var(--story-solid-end) 100%);
}
.visual-story-solid::before {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: 0;
  background: linear-gradient(180deg, rgba(255,255,255,0.08) 0%, rgba(255,255,255,0) 36%);
  pointer-events: none;
}
.visual-story-solid::after {
  content: '';
  position: absolute;
  right: -54px;
  bottom: -54px;
  width: 180px;
  height: 180px;
  border-radius: 999px;
  background: rgba(255,255,255,0.08);
  filter: blur(2px);
  pointer-events: none;
}
.visual-story-solid-window {
  position: absolute;
  inset: 22px;
  border-radius: 22px;
  overflow: hidden;
  background: var(--story-solid-surface);
  border: 1px solid rgba(255,255,255,0.12);
}
.visual-story-solid-toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 18px 18px 0;
  background: transparent;
  border-bottom: none;
}
.visual-story-solid-address {
  width: 128px;
  height: 16px;
  border-radius: 999px;
  background: rgba(255,255,255,0.22);
}
.visual-story-solid-chip {
  width: 84px;
  height: 16px;
  border-radius: 999px;
  background: rgba(255,255,255,0.16);
}
.visual-story-solid-body {
  display: flex;
  flex-direction: column;
  gap: 18px;
  padding: 18px;
  min-height: calc(100% - 34px);
}
.visual-story-solid-main {
  display: grid;
  grid-template-rows: auto 1fr auto;
  gap: 18px;
}
.visual-story-solid-row {
  display: grid;
  grid-template-columns: 1.15fr 0.8fr 0.6fr;
  gap: 14px;
}
.visual-story-solid-pill {
  height: 26px;
  border-radius: 999px;
  background: var(--story-solid-panel);
}
.visual-story-solid-pill.strong {
  background: var(--story-solid-panel-strong);
}
.visual-story-solid-cards {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 14px;
}
.visual-story-solid-card {
  height: 96px;
  border-radius: 24px;
  background: var(--story-solid-panel);
  box-shadow: inset 0 1px 0 rgba(255,255,255,0.08);
}
.visual-story-solid-card.strong {
  background: var(--story-solid-panel-strong);
}
.visual-story-solid-card.soft {
  background: rgba(107,197,241,0.42);
}
.visual-story-solid-lines {
  display: flex;
  gap: 10px;
  align-items: center;
}
.visual-story-solid-lines span {
  height: 10px;
  border-radius: 999px;
  background: rgba(255,255,255,0.18);
  flex: 1;
}
.visual-story-solid-lines span:nth-child(2) {
  flex: 0.72;
}
.visual-story-solid-lines span:nth-child(3) {
  flex: 0.44;
}
.showcase-surface {
  position: relative;
  min-height: 520px;
  background: linear-gradient(180deg, #151b2f 0%, #0d1426 100%);
}
.product-mock {
  position: absolute;
  inset: 0;
  padding: 18px;
  background:
    radial-gradient(circle at top left, rgba(96,165,250,0.16), transparent 36%),
    radial-gradient(circle at bottom right, rgba(124,58,237,0.12), transparent 34%),
    linear-gradient(180deg, #f7fbff 0%, #eef4ff 100%);
  transition: transform 1s cubic-bezier(0.16,1,0.3,1), filter 0.5s ease;
}
.product-mock.compact { padding: 14px; }
.product-mock.theme-violet {
  background:
    radial-gradient(circle at top left, rgba(124,58,237,0.18), transparent 36%),
    radial-gradient(circle at bottom right, rgba(59,130,246,0.12), transparent 34%),
    linear-gradient(180deg, #f8f7ff 0%, #eef0ff 100%);
}
.product-mock.theme-cyan {
  background:
    radial-gradient(circle at top left, rgba(6,182,212,0.18), transparent 36%),
    radial-gradient(circle at bottom right, rgba(59,130,246,0.12), transparent 34%),
    linear-gradient(180deg, #f4fdff 0%, #edf7ff 100%);
}
.product-mock.theme-amber {
  background:
    radial-gradient(circle at top left, rgba(245,158,11,0.16), transparent 36%),
    radial-gradient(circle at bottom right, rgba(59,130,246,0.12), transparent 34%),
    linear-gradient(180deg, #fffaf2 0%, #f4f7ff 100%);
}
.mock-window {
  position: relative;
  width: 100%;
  height: 100%;
  min-height: 100%;
  border-radius: 20px;
  overflow: hidden;
  background: #ffffff;
  border: 1px solid rgba(15,23,42,0.08);
  box-shadow: 0 30px 70px rgba(15,23,42,0.15);
}
.mock-window.dark {
  background: #0f172a;
  border-color: rgba(255,255,255,0.08);
}
.mock-topbar {
  display: flex;
  align-items: center;
  gap: 12px;
  height: 54px;
  padding: 0 18px;
  border-bottom: 1px solid rgba(15,23,42,0.08);
  background: rgba(248,250,252,0.95);
}
.mock-window.dark .mock-topbar {
  background: #111b31;
  border-bottom-color: rgba(255,255,255,0.08);
}
.mock-dots {
  display: flex;
  gap: 6px;
}
.mock-dots span {
  width: 9px;
  height: 9px;
  border-radius: 999px;
  background: #cbd5e1;
}
.mock-dots span:nth-child(1) { background: #f87171; }
.mock-dots span:nth-child(2) { background: #fbbf24; }
.mock-dots span:nth-child(3) { background: #34d399; }
.mock-address {
  flex: 1;
  height: 34px;
  border-radius: 10px;
  background: rgba(15,23,42,0.05);
  display: flex;
  align-items: center;
  padding: 0 14px;
  font-size: 0.74rem;
  color: #64748b;
}
.mock-window.dark .mock-address {
  background: rgba(255,255,255,0.06);
  color: #94a3b8;
}
.mock-shell {
  display: grid;
  min-height: calc(100% - 54px);
}
.mock-shell.with-sidebar {
  grid-template-columns: 88px 1fr;
}
.mock-sidebar {
  background: linear-gradient(180deg, #12203d 0%, #182b53 100%);
  padding: 18px 12px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.mock-sidebar.alt {
  background: linear-gradient(180deg, #28144b 0%, #3a1c63 100%);
}
.mock-nav-item {
  height: 34px;
  border-radius: 10px;
  background: rgba(255,255,255,0.12);
}
.mock-nav-item.active { background: rgba(255,255,255,0.24); }
.mock-main {
  padding: 18px;
  background: linear-gradient(180deg, #f7fbff 0%, #eef4ff 100%);
}
.mock-main.dark {
  background: linear-gradient(180deg, #111b31 0%, #0c1428 100%);
}
.mock-toolbar {
  display: flex;
  gap: 12px;
  align-items: center;
  margin-bottom: 16px;
}
.mock-toolbar.space {
  justify-content: space-between;
}
.mock-search {
  flex: 1;
  height: 38px;
  border-radius: 12px;
  background: #ffffff;
  border: 1px solid rgba(15,23,42,0.08);
}
.mock-main.dark .mock-search {
  background: rgba(255,255,255,0.05);
  border-color: rgba(255,255,255,0.08);
}
.mock-pill {
  height: 28px;
  padding: 0 12px;
  border-radius: 999px;
  background: rgba(79,142,255,0.14);
  color: #3b82f6;
  display: inline-flex;
  align-items: center;
  font-size: 0.7rem;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
}
.mock-grid {
  display: grid;
  gap: 14px;
}
.mock-grid.two { grid-template-columns: repeat(2, minmax(0, 1fr)); }
.mock-grid.three { grid-template-columns: repeat(3, minmax(0, 1fr)); }
.mock-grid.four { grid-template-columns: repeat(4, minmax(0, 1fr)); }
.mock-card {
  background: rgba(255,255,255,0.95);
  border: 1px solid rgba(15,23,42,0.08);
  border-radius: 16px;
  padding: 14px;
}
.mock-main.dark .mock-card {
  background: rgba(255,255,255,0.04);
  border-color: rgba(255,255,255,0.08);
}
.mock-card-title {
  width: 54%;
  height: 10px;
  border-radius: 999px;
  margin-bottom: 12px;
  background: rgba(100,116,139,0.25);
}
.mock-kpi {
  height: 82px;
  border-radius: 14px;
  background: linear-gradient(180deg, #ffffff 0%, #f6f8ff 100%);
  border: 1px solid rgba(15,23,42,0.06);
  padding: 14px;
}
.mock-kpi.dark {
  background: rgba(255,255,255,0.04);
  border-color: rgba(255,255,255,0.08);
}
.mock-kpi-value {
  width: 54%;
  height: 18px;
  border-radius: 999px;
  margin-bottom: 10px;
  background: linear-gradient(90deg, #1d4ed8, #7c3aed);
}
.mock-kpi-sub {
  width: 42%;
  height: 8px;
  border-radius: 999px;
  background: rgba(100,116,139,0.22);
}
.mock-chart {
  height: 128px;
  border-radius: 16px;
  background:
    linear-gradient(180deg, rgba(79,142,255,0.12), rgba(79,142,255,0.02)),
    repeating-linear-gradient(0deg, rgba(148,163,184,0.12) 0px, rgba(148,163,184,0.12) 1px, transparent 1px, transparent 26px);
  position: relative;
  overflow: hidden;
}
.mock-chart::after {
  content: '';
  position: absolute;
  left: 14px;
  right: 14px;
  bottom: 18px;
  height: 44px;
  border-radius: 999px;
  background: linear-gradient(90deg, rgba(6,182,212,0.0), rgba(6,182,212,0.18) 24%, rgba(59,130,246,0.34) 58%, rgba(124,58,237,0.18) 82%, rgba(124,58,237,0.0));
  filter: blur(8px);
}
.mock-bars {
  display: flex;
  align-items: end;
  gap: 8px;
  height: 100%;
  padding: 22px 14px 14px;
}
.mock-bars span {
  flex: 1;
  border-radius: 10px 10px 4px 4px;
  background: linear-gradient(180deg, #60a5fa 0%, #3b82f6 100%);
}
.mock-bars span:nth-child(2n) { background: linear-gradient(180deg, #a78bfa 0%, #7c3aed 100%); }
.mock-bars span:nth-child(1) { height: 28%; }
.mock-bars span:nth-child(2) { height: 52%; }
.mock-bars span:nth-child(3) { height: 41%; }
.mock-bars span:nth-child(4) { height: 70%; }
.mock-bars span:nth-child(5) { height: 56%; }
.mock-bars span:nth-child(6) { height: 84%; }
.mock-course-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 12px;
}
.mock-course-item {
  border-radius: 16px;
  overflow: hidden;
  background: #ffffff;
  border: 1px solid rgba(15,23,42,0.08);
}
.mock-main.dark .mock-course-item {
  background: rgba(255,255,255,0.04);
  border-color: rgba(255,255,255,0.08);
}
.mock-course-thumb {
  height: 74px;
  background: linear-gradient(135deg, rgba(79,142,255,0.9), rgba(124,58,237,0.85));
}
.mock-course-thumb.alt {
  background: linear-gradient(135deg, rgba(6,182,212,0.88), rgba(59,130,246,0.8));
}
.mock-course-copy {
  padding: 12px;
}
.mock-line {
  height: 9px;
  border-radius: 999px;
  background: rgba(100,116,139,0.24);
  margin-bottom: 8px;
}
.mock-line.short { width: 42%; }
.mock-line.mid { width: 68%; }
.mock-line.long { width: 90%; }
.mock-player-layout {
  display: grid;
  grid-template-columns: 1.4fr 0.8fr;
  gap: 14px;
}
.mock-video {
  height: 230px;
  border-radius: 18px;
  background:
    radial-gradient(circle at center, rgba(255,255,255,0.15), transparent 32%),
    linear-gradient(135deg, #10203a 0%, #162b53 50%, #0f1830 100%);
  position: relative;
  overflow: hidden;
}
.mock-video::after {
  content: '';
  position: absolute;
  left: 50%;
  top: 50%;
  width: 62px;
  height: 62px;
  transform: translate(-50%, -50%);
  border-radius: 999px;
  background: rgba(255,255,255,0.14);
  backdrop-filter: blur(8px);
  box-shadow: 0 0 0 10px rgba(255,255,255,0.06);
}
.mock-progress {
  height: 6px;
  border-radius: 999px;
  background: rgba(255,255,255,0.12);
  margin-top: 14px;
  overflow: hidden;
}
.mock-progress::after {
  content: '';
  display: block;
  width: 58%;
  height: 100%;
  background: linear-gradient(90deg, #06b6d4, #3b82f6);
}
.mock-list {
  display: grid;
  gap: 10px;
}
.mock-list-item {
  height: 46px;
  border-radius: 12px;
  background: rgba(255,255,255,0.05);
  border: 1px solid rgba(255,255,255,0.08);
}
.mock-main:not(.dark) .mock-list-item {
  background: #ffffff;
  border-color: rgba(15,23,42,0.08);
}
.mock-builder {
  display: grid;
  grid-template-columns: 1fr 0.85fr;
  gap: 14px;
}
.mock-stage {
  min-height: 220px;
  border-radius: 18px;
  background: linear-gradient(180deg, #ffffff 0%, #f8fbff 100%);
  border: 1px solid rgba(15,23,42,0.08);
  padding: 16px;
}
.mock-question {
  height: 34px;
  border-radius: 10px;
  background: rgba(59,130,246,0.08);
  margin-bottom: 12px;
}
.mock-answer {
  height: 40px;
  border-radius: 12px;
  background: rgba(15,23,42,0.05);
  margin-bottom: 10px;
}
.mock-side-panel {
  border-radius: 18px;
  background: #ffffff;
  border: 1px solid rgba(15,23,42,0.08);
  padding: 16px;
}
.mock-chat {
  display: grid;
  gap: 10px;
}
.mock-bubble {
  border-radius: 16px;
  padding: 12px 14px;
  background: rgba(255,255,255,0.78);
  border: 1px solid rgba(15,23,42,0.06);
}
.mock-bubble.primary {
  background: linear-gradient(135deg, rgba(79,142,255,0.18), rgba(124,58,237,0.14));
}
.mock-table {
  display: grid;
  gap: 8px;
}
.mock-table-row {
  display: grid;
  grid-template-columns: 1.2fr 0.8fr 0.6fr;
  gap: 8px;
}
.mock-cell {
  height: 28px;
  border-radius: 8px;
  background: rgba(15,23,42,0.05);
}
.mock-main.dark .mock-cell {
  background: rgba(255,255,255,0.06);
}
.mock-footer-row {
  display: flex;
  gap: 10px;
  margin-top: 12px;
}
.mock-badge {
  min-width: 70px;
  height: 30px;
  border-radius: 999px;
  background: rgba(79,142,255,0.12);
}
}
.visual-story-card.story-card-compact {
  min-height: 260px;
}
.reports-story-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 22px;
  margin: 28px 0 36px;
}
.reports-highlight-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 22px;
  margin: 24px 0 30px;
}
.reports-highlight-card {
  padding: 24px 22px;
  border-radius: 22px;
  background: rgba(255,255,255,0.04);
  border: 1px solid rgba(255,255,255,0.08);
  box-shadow: 0 18px 50px rgba(0,0,0,0.22);
}
.reports-highlight-kicker {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 12px;
  padding: 6px 12px;
  border-radius: 999px;
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: #d9e7ff;
  background: rgba(10,18,36,0.42);
  border: 1px solid rgba(255,255,255,0.12);
}
.reports-highlight-card h3 {
  font-size: 1.05rem;
  font-weight: 700;
  margin-bottom: 10px;
  letter-spacing: -0.02em;
}
.reports-highlight-card p {
  font-size: 0.88rem;
  line-height: 1.65;
  color: rgba(240,244,255,0.78);
}
.reports-story-grid .visual-story-card {
  min-height: 230px;
}
.reports-story-grid .visual-story-card.story-card-compact {
  min-height: 230px;
}
.reports-story-grid .visual-story-copy {
  padding: 24px 22px 22px;
}
.reports-story-grid .visual-story-copy h3 {
  font-size: 1.05rem;
  margin-bottom: 10px;
}
.reports-story-grid .visual-story-copy p {
  font-size: 0.88rem;
  line-height: 1.6;
}
.reports-story-grid .visual-story-kicker {
  margin-bottom: 10px;
}
.visual-story-copy {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 3;
  padding: 28px 24px 24px;
}
.visual-story-kicker {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 12px;
  padding: 6px 12px;
  border-radius: 999px;
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: #d9e7ff;
  background: rgba(10,18,36,0.42);
  border: 1px solid rgba(255,255,255,0.12);
  backdrop-filter: blur(10px);
}
.visual-story-copy h3 {
  font-size: 1.2rem;
  font-weight: 700;
  margin-bottom: 8px;
  letter-spacing: -0.02em;
}
.visual-story-copy p {
  font-size: 0.9rem;
  color: rgba(240,244,255,0.78);
  line-height: 1.65;
}

.ai-visual-layout {
  display: grid;
  grid-template-columns: 1.15fr 0.85fr;
  gap: 24px;
  margin-bottom: 34px;
}
.ai-showcase-card,
.ai-workflow-card {
  position: relative;
  overflow: hidden;
  border-radius: 24px;
  border: 1px solid rgba(255,255,255,0.08);
  box-shadow: 0 24px 70px rgba(0,0,0,0.24);
}
.ai-showcase-card {
  min-height: 420px;
  background:
    radial-gradient(circle at 18% 18%, rgba(6,182,212,0.18), transparent 24%),
    radial-gradient(circle at 88% 18%, rgba(124,58,237,0.24), transparent 26%),
    linear-gradient(145deg, rgba(16,24,46,0.98) 0%, rgba(9,14,28,0.98) 100%);
}
.ai-showcase-card::before,
.ai-workflow-card::before {
  content: "";
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, rgba(255,255,255,0.04), rgba(255,255,255,0) 36%);
  pointer-events: none;
}
.ai-showcase-inner {
  position: relative;
  z-index: 1;
  display: grid;
  grid-template-columns: 1.05fr 0.95fr;
  gap: 26px;
  align-items: center;
  padding: 30px;
  min-height: 420px;
}
.ai-showcase-copy {
  align-self: end;
}
.ai-showcase-kicker,
.ai-workflow-kicker {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 16px;
  padding: 7px 14px;
  border-radius: 999px;
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: #d9e7ff;
  background: rgba(17,27,49,0.55);
  border: 1px solid rgba(255,255,255,0.08);
}
.ai-showcase-copy h3,
.ai-workflow-copy h3 {
  font-size: clamp(1.5rem, 2.2vw, 2rem);
  font-weight: 700;
  line-height: 1.12;
  letter-spacing: -0.03em;
  margin-bottom: 14px;
}
.ai-showcase-copy p,
.ai-workflow-copy p {
  font-size: 1rem;
  line-height: 1.7;
  color: rgba(229,236,252,0.8);
}
.ai-showcase-metrics {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 12px;
  margin-top: 22px;
}
.ai-showcase-metric {
  padding: 14px 12px;
  border-radius: 18px;
  background: rgba(255,255,255,0.05);
  border: 1px solid rgba(255,255,255,0.08);
}
.ai-showcase-metric strong {
  display: block;
  font-family: 'Space Grotesk', sans-serif;
  font-size: 1.15rem;
  margin-bottom: 4px;
  color: #f5f8ff;
}
.ai-showcase-metric span {
  display: block;
  font-size: 0.75rem;
  color: var(--muted);
}
.ai-showcase-visual {
  position: relative;
  min-height: 320px;
  display: flex;
  align-items: center;
  justify-content: center;
}
.ai-showcase-orbit {
  position: absolute;
  border-radius: 999px;
  border: 1px solid rgba(255,255,255,0.08);
}
.ai-showcase-orbit.orbit-1 {
  width: 280px;
  height: 280px;
  animation: aiFloat 8s ease-in-out infinite;
}
.ai-showcase-orbit.orbit-2 {
  width: 220px;
  height: 220px;
  border-color: rgba(96,165,250,0.14);
  animation: aiFloat 6.2s ease-in-out infinite reverse;
}
.ai-showcase-core {
  position: relative;
  width: 196px;
  height: 196px;
  border-radius: 38px;
  background:
    radial-gradient(circle at 30% 30%, rgba(96,165,250,0.34), transparent 44%),
    linear-gradient(145deg, rgba(22,31,59,0.96) 0%, rgba(11,17,33,0.98) 100%);
  border: 1px solid rgba(255,255,255,0.08);
  box-shadow: 0 24px 70px rgba(0,0,0,0.28);
  display: flex;
  align-items: center;
  justify-content: center;
}
.ai-showcase-fallback {
  position: relative;
  width: 136px;
  height: 136px;
  border-radius: 36px;
  background:
    radial-gradient(circle at 35% 35%, rgba(255,255,255,0.26), transparent 42%),
    linear-gradient(145deg, rgba(59,130,246,0.4), rgba(124,58,237,0.38));
  animation: aiPulse 2.8s ease-in-out infinite;
  overflow: hidden;
}
.ai-showcase-fallback::before,
.ai-showcase-fallback::after {
  content: "";
  position: absolute;
  inset: 22px;
  border-radius: 22px;
  border: 1px solid rgba(255,255,255,0.16);
}
.ai-showcase-fallback::after {
  inset: 44px;
  border-radius: 16px;
  background: rgba(255,255,255,0.14);
}
.ai-showcase-node {
  position: absolute;
  width: 14px;
  height: 14px;
  border-radius: 999px;
  background: rgba(255,255,255,0.82);
  box-shadow: 0 0 0 8px rgba(255,255,255,0.06);
}
.ai-showcase-node.node-1 {
  top: 24px;
  right: 18px;
  animation: aiFloat 5.5s ease-in-out infinite;
}
.ai-showcase-node.node-2 {
  left: 18px;
  bottom: 30px;
  animation: aiFloat 6.1s ease-in-out infinite reverse;
}
.ai-showcase-node.node-3 {
  right: 28px;
  bottom: 18px;
  width: 10px;
  height: 10px;
  background: rgba(125,211,252,0.92);
  animation: aiFloat 4.8s ease-in-out infinite;
}
.ai-floating-note {
  position: absolute;
  padding: 10px 14px;
  border-radius: 18px;
  background: rgba(15,23,42,0.78);
  border: 1px solid rgba(255,255,255,0.08);
  color: #dce8ff;
  font-size: 0.78rem;
  backdrop-filter: blur(16px);
  box-shadow: 0 18px 36px rgba(0,0,0,0.22);
}
.ai-floating-note strong {
  display: block;
  font-size: 0.88rem;
  color: #ffffff;
  margin-bottom: 2px;
}
.ai-floating-note.note-1 {
  top: 28px;
  right: 10px;
  animation: aiFloat 6.6s ease-in-out infinite;
}
.ai-floating-note.note-2 {
  left: 4px;
  bottom: 58px;
  animation: aiFloat 7.4s ease-in-out infinite reverse;
}
.ai-floating-note.note-3 {
  right: 36px;
  bottom: 12px;
  animation: aiFloat 5.8s ease-in-out infinite;
}
.ai-workflow-card {
  min-height: 240px;
  background:
    radial-gradient(circle at 90% 18%, rgba(6,182,212,0.12), transparent 24%),
    linear-gradient(145deg, rgba(20,19,43,0.98) 0%, rgba(11,12,27,0.98) 100%);
}
.ai-workflow-inner {
  position: relative;
  z-index: 1;
  padding: 24px;
}
.ai-workflow-copy {
  position: relative;
  z-index: 2;
}
.ai-workflow-flare {
  position: absolute;
  right: -28px;
  top: 26px;
  width: 150px;
  height: 150px;
  border-radius: 999px;
  background: rgba(124,58,237,0.14);
  filter: blur(14px);
}
.ai-workflow-copy h3 {
  font-size: clamp(1.35rem, 1.6vw, 1.55rem);
  line-height: 1.18;
  margin-bottom: 18px;
}
.ai-workflow-copy p {
  display: none;
}
.ai-workflow-bullets {
  position: relative;
  z-index: 2;
  display: grid;
  gap: 12px;
  margin: 0;
  padding: 0;
  list-style: none;
}
.ai-workflow-bullets li {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  padding: 13px 14px;
  border-radius: 16px;
  background: rgba(255,255,255,0.04);
  border: 1px solid rgba(255,255,255,0.06);
  color: rgba(230,238,255,0.86);
  font-size: 0.9rem;
  line-height: 1.5;
}
.ai-workflow-bullets li::before {
  content: "✓";
  color: var(--cyan);
  font-weight: 700;
  line-height: 1.5;
  flex-shrink: 0;
}
.ai-workflow-bullets strong {
  color: #f7fbff;
  font-weight: 700;
}
.ai-signal-stack {
  display: grid;
  gap: 18px;
}
.signal-panel {
  background: rgba(255,255,255,0.04);
  border: 1px solid var(--border);
  border-radius: 20px;
  padding: 22px 20px;
  backdrop-filter: blur(14px);
  box-shadow: 0 18px 50px rgba(0,0,0,0.22);
}
.signal-panel h4 {
  font-size: 1rem;
  font-weight: 700;
  margin-bottom: 12px;
}
.signal-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 10px 0;
  border-bottom: 1px solid rgba(255,255,255,0.06);
}
.signal-row:last-child { border-bottom: none; }
.signal-label {
  font-size: 0.84rem;
  color: #d8e2f7;
}
.signal-value {
  font-size: 0.78rem;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--cyan);
}

@keyframes aiFloat {
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-8px); }
}

@keyframes aiPulse {
  0%, 100% {
    transform: scale(1);
    opacity: 0.92;
  }
  50% {
    transform: scale(1.04);
    opacity: 1;
  }
}

.scroll-glow {
  will-change: transform, opacity;
}
.reveal-depth {
  opacity: 0;
  transform: translateY(48px) scale(0.97);
  transition: opacity 0.8s cubic-bezier(0.16,1,0.3,1), transform 0.8s cubic-bezier(0.16,1,0.3,1);
}
.reveal-depth.revealed {
  opacity: 1;
  transform: translateY(0) scale(1);
}

.form2-section {
  background: var(--navy2);
  padding: 72px 5%;
}
.form2-layout { display: grid; grid-template-columns: 1fr 1fr; gap: 80px; align-items: start; }
.form2-left h2 { font-size: clamp(1.8rem, 3vw, 2.5rem); font-weight: 700; letter-spacing: -0.03em; margin-bottom: 16px; }
.form2-left p { color: var(--muted); font-size: 1rem; line-height: 1.7; margin-bottom: 32px; }
.contact-row { display: flex; align-items: center; gap: 14px; margin-bottom: 18px; }
.contact-icon {
  width: 42px; height: 42px; border-radius: 12px;
  background: rgba(79,142,255,0.1);
  display: flex; align-items: center; justify-content: center; font-size: 1.1rem;
  flex-shrink: 0;
}
.contact-label { font-size: 0.75rem; color: var(--muted); text-transform: uppercase; letter-spacing: 0.05em; }
.contact-val { font-size: 0.95rem; font-weight: 500; }
.form2-card {
  background: rgba(255,255,255,0.03); border: 1px solid var(--border);
  border-radius: 24px; padding: 40px 36px;
}
.form2-card h3 { font-size: 1.5rem; font-weight: 700; margin-bottom: 6px; }
.form2-card p { color: var(--muted); font-size: 0.9rem; margin-bottom: 28px; }

.success-msg {
  text-align: center; padding: 32px;
}
.success-icon {
  width: 64px; height: 64px; border-radius: 50%;
  background: rgba(6,182,212,0.15); border: 2px solid var(--cyan);
  display: flex; align-items: center; justify-content: center;
  font-size: 1.8rem; margin: 0 auto 20px;
}
.success-title { font-size: 1.3rem; font-weight: 700; margin-bottom: 8px; }
.success-sub { color: var(--muted); font-size: 0.9rem; }

footer {
  background:
    linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px),
    #050912;
  background-size: 56px 56px, 56px 56px, auto;
  border-top: 1px solid rgba(255,255,255,0.06);
  padding: 58px 5% 0;
  position: relative;
  overflow: hidden;
}
footer::before {
  content: '';
  position: absolute;
  inset: 0;
  background: radial-gradient(circle at top center, rgba(59,130,246,0.08), transparent 42%);
  pointer-events: none;
}
.footer-layout {
  position: relative;
  z-index: 1;
  display: grid;
  grid-template-columns: 320px 1fr;
  gap: 48px;
  align-items: start;
}
.footer-brand-block {
  display: flex;
  flex-direction: column;
  gap: 20px;
}
.footer-wordmark {
  font-family: 'Space Grotesk', sans-serif;
  font-size: 2rem;
  font-weight: 700;
  letter-spacing: -0.05em;
  color: #f8fbff;
}
.footer-wordmark .accent {
  color: var(--blue-light);
}
.footer-brand-copy {
  color: rgba(240,244,255,0.72);
  font-size: 0.92rem;
  line-height: 1.7;
  max-width: 290px;
}
.footer-socials {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  max-width: 320px;
}
.footer-social {
  width: 48px;
  height: 48px;
  border-radius: 14px;
  border: 1px solid rgba(255,255,255,0.12);
  background: rgba(255,255,255,0.02);
  display: flex;
  align-items: center;
  justify-content: center;
  color: rgba(240,244,255,0.88);
  text-decoration: none;
  transition: transform 0.2s, border-color 0.2s, background 0.2s;
}
.footer-social:hover {
  transform: translateY(-2px);
  border-color: rgba(96,165,250,0.4);
  background: rgba(59,130,246,0.08);
}
.footer-social svg {
  width: 20px;
  height: 20px;
}
.footer-offices-wrap {
  display: flex;
  flex-direction: column;
  gap: 22px;
}
.footer-offices-title {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 16px;
  color: #f7fbff;
  font-family: 'Space Grotesk', sans-serif;
  font-size: 1.05rem;
  letter-spacing: 0.22em;
  text-transform: uppercase;
}
.footer-offices-title::before,
.footer-offices-title::after {
  content: '';
  width: 110px;
  max-width: 18%;
  height: 2px;
  border-radius: 999px;
  background: linear-gradient(90deg, transparent, rgba(59,130,246,0.9), transparent);
}
.footer-offices-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 22px;
}
.office-card {
  background: rgba(2,8,18,0.72);
  border: 1px solid rgba(255,255,255,0.1);
  border-radius: 24px;
  padding: 26px 28px;
  min-height: 332px;
  box-shadow: inset 0 1px 0 rgba(255,255,255,0.03);
  transition: transform 0.25s, border-color 0.25s, box-shadow 0.25s;
}
.office-card:hover {
  transform: translateY(-4px);
  border-color: rgba(96,165,250,0.3);
  box-shadow: 0 24px 60px rgba(0,0,0,0.22);
}
.office-card.featured {
  border-color: rgba(59,130,246,0.9);
  box-shadow: 0 0 0 1px rgba(59,130,246,0.18), 0 24px 60px rgba(0,0,0,0.24);
}
.office-city {
  display: flex;
  align-items: center;
  gap: 12px;
  font-family: 'Space Grotesk', sans-serif;
  font-size: 1.05rem;
  font-weight: 700;
  color: #f8fbff;
  margin-bottom: 22px;
}
.office-flag {
  font-size: 1.15rem;
}
.office-address {
  color: rgba(240,244,255,0.72);
  font-size: 0.9rem;
  line-height: 1.75;
  min-height: 132px;
}
.office-divider {
  height: 1px;
  background: rgba(255,255,255,0.08);
  margin: 18px 0 16px;
}
.office-phone {
  display: flex;
  align-items: center;
  gap: 10px;
  color: rgba(240,244,255,0.86);
  font-size: 0.92rem;
  text-decoration: none;
}
.office-phone svg,
.footer-contact-item svg {
  width: 18px;
  height: 18px;
  color: #7cc4ff;
  flex-shrink: 0;
}
.footer-divider {
  position: relative;
  z-index: 1;
  height: 1px;
  background: rgba(255,255,255,0.08);
  margin: 42px 0 26px;
}
.footer-links-row {
  position: relative;
  z-index: 1;
  display: grid;
  grid-template-columns: 1fr auto;
  gap: 28px;
  align-items: center;
  padding-bottom: 34px;
}
.footer-resource-block {
  display: flex;
  flex-direction: column;
  gap: 18px;
}
.footer-resource-title {
  font-family: 'Space Grotesk', sans-serif;
  color: #f8fbff;
  font-size: 0.92rem;
  font-weight: 700;
  letter-spacing: 0.2em;
  text-transform: uppercase;
}
.footer-resource-links {
  display: flex;
  flex-wrap: wrap;
  gap: 40px;
}
.footer-resource-links a,
.footer-legal a {
  color: rgba(240,244,255,0.78);
  text-decoration: none;
  transition: color 0.2s;
}
.footer-resource-links a:hover,
.footer-legal a:hover,
.footer-contact-item:hover {
  color: #ffffff;
}
.footer-contact-strip {
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-end;
  gap: 22px;
}
.footer-contact-item {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  color: rgba(240,244,255,0.78);
  text-decoration: none;
  font-size: 0.9rem;
  transition: color 0.2s;
}
.footer-bottom {
  position: relative;
  z-index: 1;
  border-top: 1px solid rgba(255,255,255,0.08);
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 20px;
  padding: 20px 0 24px;
  color: rgba(240,244,255,0.66);
  font-size: 0.9rem;
}
.footer-legal {
  display: flex;
  align-items: center;
  gap: 18px;
}
.footer-legal .dot {
  width: 4px;
  height: 4px;
  border-radius: 999px;
  background: rgba(255,255,255,0.25);
}

@keyframes fadeUp {
  from { opacity: 0; transform: translateY(30px); }
  to { opacity: 1; transform: translateY(0); }
}
.fade-up { animation: fadeUp 0.6s ease forwards; }
.fade-up-2 { animation: fadeUp 0.6s 0.15s ease both; }
.fade-up-3 { animation: fadeUp 0.6s 0.3s ease both; }

.reveal {
  opacity: 0;
  transform: translateY(40px);
  transition: opacity 0.7s cubic-bezier(0.16,1,0.3,1), transform 0.7s cubic-bezier(0.16,1,0.3,1);
}
.reveal.revealed { opacity: 1; transform: translateY(0); }
.reveal-left {
  opacity: 0; transform: translateX(-40px);
  transition: opacity 0.7s cubic-bezier(0.16,1,0.3,1), transform 0.7s cubic-bezier(0.16,1,0.3,1);
}
.reveal-left.revealed { opacity: 1; transform: translateX(0); }
.reveal-right {
  opacity: 0; transform: translateX(40px);
  transition: opacity 0.7s cubic-bezier(0.16,1,0.3,1), transform 0.7s cubic-bezier(0.16,1,0.3,1);
}
.reveal-right.revealed { opacity: 1; transform: translateX(0); }
.reveal-scale {
  opacity: 0; transform: scale(0.92);
  transition: opacity 0.6s cubic-bezier(0.16,1,0.3,1), transform 0.6s cubic-bezier(0.16,1,0.3,1);
}
.reveal-scale.revealed { opacity: 1; transform: scale(1); }

.stagger-children > * {
  opacity: 0; transform: translateY(30px);
  transition: opacity 0.6s cubic-bezier(0.16,1,0.3,1), transform 0.6s cubic-bezier(0.16,1,0.3,1);
}
.stagger-children.revealed > *:nth-child(1) { opacity:1; transform:translateY(0); transition-delay:0s; }
.stagger-children.revealed > *:nth-child(2) { opacity:1; transform:translateY(0); transition-delay:0.08s; }
.stagger-children.revealed > *:nth-child(3) { opacity:1; transform:translateY(0); transition-delay:0.16s; }
.stagger-children.revealed > *:nth-child(4) { opacity:1; transform:translateY(0); transition-delay:0.24s; }
.stagger-children.revealed > *:nth-child(5) { opacity:1; transform:translateY(0); transition-delay:0.32s; }
.stagger-children.revealed > *:nth-child(6) { opacity:1; transform:translateY(0); transition-delay:0.4s; }
.stagger-children.revealed > *:nth-child(7) { opacity:1; transform:translateY(0); transition-delay:0.48s; }
.stagger-children.revealed > *:nth-child(8) { opacity:1; transform:translateY(0); transition-delay:0.56s; }
.stagger-children.revealed > *:nth-child(n+9) { opacity:1; transform:translateY(0); transition-delay:0.64s; }

@keyframes floatOrb1 {
  0%,100% { transform: translate(0,0) scale(1); }
  33% { transform: translate(40px,-30px) scale(1.05); }
  66% { transform: translate(-20px,20px) scale(0.97); }
}
@keyframes floatOrb2 {
  0%,100% { transform: translate(0,0) scale(1); }
  33% { transform: translate(-50px,30px) scale(1.08); }
  66% { transform: translate(30px,-20px) scale(0.95); }
}
@keyframes floatOrb3 {
  0%,100% { transform: translate(0,0) scale(1); }
  50% { transform: translate(20px,40px) scale(1.03); }
}
.orb {
  position: fixed; border-radius: 50%;
  pointer-events: none; z-index: 0; filter: blur(80px);
}
.orb-1 {
  width: 600px; height: 600px; top: -200px; left: -150px;
  background: radial-gradient(circle, rgba(59,130,246,0.12) 0%, transparent 70%);
  animation: floatOrb1 18s ease-in-out infinite;
}
.orb-2 {
  width: 500px; height: 500px; top: 40%; right: -150px;
  background: radial-gradient(circle, rgba(124,58,237,0.1) 0%, transparent 70%);
  animation: floatOrb2 22s ease-in-out infinite;
}
.orb-3 {
  width: 400px; height: 400px; bottom: 10%; left: 30%;
  background: radial-gradient(circle, rgba(6,182,212,0.08) 0%, transparent 70%);
  animation: floatOrb3 15s ease-in-out infinite;
}

.screenshot-frame {
  transition: transform 0.4s cubic-bezier(0.16,1,0.3,1), box-shadow 0.4s ease;
}
.screenshot-frame:hover {
  transform: translateY(-8px) scale(1.01);
  box-shadow: 0 60px 120px rgba(0,0,0,0.6), 0 0 0 1px rgba(79,142,255,0.2);
}
.screenshot-frame img {
  transition: transform 0.6s ease;
}
.screenshot-frame:hover img { transform: scale(1.02); }

@keyframes statGlow {
  0%,100% { text-shadow: none; }
  50% { text-shadow: 0 0 20px rgba(79,142,255,0.4); }
}
.stat-num { animation: statGlow 3s ease-in-out infinite; }

.nav.scrolled {
  background: rgba(6,12,26,0.97);
  box-shadow: 0 4px 32px rgba(0,0,0,0.4);
}

@keyframes shimmer {
  0% { background-position: -200% center; }
  100% { background-position: 200% center; }
}
.gradient-text {
  background: linear-gradient(90deg, #06b6d4, #3b82f6, #7c3aed, #3b82f6, #06b6d4);
  background-size: 200% auto;
  -webkit-background-clip: text; -webkit-text-fill-color: transparent;
  background-clip: text;
  animation: shimmer 4s linear infinite;
}

@keyframes btnPulse {
  0%,100% { box-shadow: 0 0 0 0 rgba(79,142,255,0.4); }
  50% { box-shadow: 0 0 0 10px rgba(79,142,255,0); }
}
.nav-cta { animation: btnPulse 2.5s ease-in-out infinite; }

tr:hover td { background: rgba(255,255,255,0.03) !important; transition: background 0.2s; }

@keyframes lineGrow {
  from { transform: scaleX(0); }
  to { transform: scaleX(1); }
}
.section-tag::after { transform-origin: left; animation: lineGrow 0.6s 0.3s ease both; }

@media (max-width: 1024px) {
  .hero { grid-template-columns: 1fr; }
  .form-card { max-width: 560px; }
  .panels-grid { grid-template-columns: 1fr; }
  .builder-layout, .commerce-layout, .form2-layout { grid-template-columns: 1fr; gap: 48px; }
  .visual-story-grid, .ai-visual-layout, .reports-story-grid, .reports-highlight-grid { grid-template-columns: 1fr; }
  .stats-bar { grid-template-columns: repeat(3, 1fr); }
  .footer-layout, .footer-links-row { grid-template-columns: 1fr; }
  .footer-offices-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .footer-contact-strip { justify-content: flex-start; }
  .ai-grid { grid-template-columns: 1fr 1fr; }
  .reports-grid { grid-template-columns: repeat(2, 1fr); }
  .question-types { grid-template-columns: repeat(2, 1fr); }
  #all-features .feat-grid { grid-template-columns: repeat(2, 1fr) !important; }
}
@media (max-width: 640px) {
  .nav-links { display: none; }
  .hero h1 { font-size: 2rem; }
  .visual-story-grid, .reports-story-grid, .reports-highlight-grid { gap: 16px; }
  .visual-story-card { min-height: 240px; }
  .stats-bar { grid-template-columns: repeat(2, 1fr); }
  .ai-grid { grid-template-columns: 1fr; }
  .footer-offices-title { letter-spacing: 0.14em; }
  .footer-offices-title::before, .footer-offices-title::after { width: 54px; }
  .footer-offices-grid { grid-template-columns: 1fr; }
  .footer-resource-links, .footer-contact-strip, .footer-legal, .footer-bottom { flex-direction: column; align-items: flex-start; }
  .footer-resource-links, .footer-contact-strip { gap: 18px; }
  .footer-bottom { padding-bottom: 26px; }
  .form-row { grid-template-columns: 1fr; }
  .phone-input-group { grid-template-columns: minmax(126px, 0.6fr) minmax(0, 1fr); }
}

.tweak-panel {
  position: fixed; bottom: 20px; right: 20px;
  background: var(--navy2); border: 1px solid var(--border);
  border-radius: 16px; padding: 20px; z-index: 9999;
  min-width: 240px; box-shadow: 0 20px 60px rgba(0,0,0,0.5);
  display: none;
}
.tweak-panel.visible { display: block; }
.tweak-panel h4 {
  font-family: 'Space Grotesk', sans-serif; font-size: 0.85rem; font-weight: 700;
  color: var(--muted); text-transform: uppercase; letter-spacing: 0.08em;
  margin-bottom: 16px;
}
.tweak-row { margin-bottom: 14px; }
.tweak-row label { font-size: 0.8rem; color: var(--muted); display: block; margin-bottom: 6px; }
.tweak-row select, .tweak-row input[type=range], .tweak-row input[type=text] {
  width: 100%; background: rgba(255,255,255,0.05);
  border: 1px solid var(--border); border-radius: 8px;
  color: var(--white); padding: 8px 12px; font-size: 0.85rem;
}
`;

const screenshots = [
  {
    label: "Admin Dashboard",
    tag: "Admin Panel",
    tagColor: "#3b82f6",
    src: "/section2-showcase/admin-dashboard.png",
    caption:
      "A real LMS-style admin overview with high-visibility widgets, quick actions, user metrics, and activity tracking for day-to-day platform operations.",
    highlights: [
      "Overview widgets",
      "Quick actions panel",
      "User and learner metrics",
      "Timeline activity feed",
      "Left-side admin navigation",
    ],
  },
  {
    label: "Course Catalog",
    tag: "Learner Catalog",
    tagColor: "#7c3aed",
    src: "/section2-showcase/course-catalogue.png",
    caption:
      "A learner-facing catalog view with course discovery, search, sorting, pricing, and self-enrollment patterns that fit modern LMS browsing experiences.",
    highlights: [
      "Course card browsing",
      "Catalog filters",
      "Category discovery",
      "Self-enrollment flow",
      "Course sorting options",
    ],
  },
  {
    label: "Course Player",
    tag: "Learner Experience",
    tagColor: "#06b6d4",
    src: "/section2-showcase/course-player.png",
    caption:
      "A polished learner course view that shows how lesson playback, guided progression, and clean UI presentation can feel inside a contemporary LMS.",
    highlights: [
      "Modern learner player",
      "Lesson progression",
      "Clean dark UI",
      "Preview-ready experience",
      "Focused content delivery",
    ],
  },
  {
    label: "Assessment Builder",
    tag: "Assessment Suite",
    tagColor: "#f59e0b",
    src: "/section2-showcase/assessment-builder.png",
    caption:
      "A real assessment-builder style interface with question configuration, question-bank thinking, and structured authoring built for LMS exams and evaluations.",
    highlights: [
      "Question builder workflow",
      "Assessment configuration",
      "Rich LMS testing UI",
      "Structured authoring",
      "Evaluation-ready setup",
    ],
  },
];

const footerOffices = [
  {
    flag: "🇮🇳",
    city: "Indore",
    address: ["1206, Skye Earth", "Corporate Park", "Indore, Madhya Pradesh,", "India", "452010"],
    phone: "+91 9406544278",
    href: "tel:+919406544278",
  },
  {
    flag: "🇦🇪",
    city: "Dubai",
    address: ["Duja Towers, Sheikh", "Zayed Road", "Dubai", "UAE"],
    phone: "+971-522627630",
    href: "tel:+971522627630",
  },
  {
    flag: "🇺🇸",
    city: "USA",
    address: ["5101 34th St #A", "Lubbock,", "Texas", "79410"],
    phone: "+1(438) 802-8521",
    href: "tel:+14388028521",
    featured: true,
  },
  {
    flag: "🇬🇧",
    city: "UK",
    address: ["155, Junction Rd,", "Archway", "London", "N19 5PX"],
    phone: "+44-7727731075",
    href: "tel:+447727731075",
  },
];

const footerResources = [
  { label: "About Us", href: "#" },
  { label: "Our Work", href: "#" },
  { label: "Contact Us", href: "#contact" },
  { label: "Career", href: "#" },
];

const footerContacts = [
  { type: "phone", label: "+91 9406544278", href: "tel:+919406544278" },
  { type: "phone", label: "+91 8319635887", href: "tel:+918319635887" },
  { type: "mail", label: "hr@digiflex.ai", href: "mailto:hr@digiflex.ai" },
  { type: "mail", label: "info@digiflex.ai", href: "mailto:info@digiflex.ai" },
];

function scrollToSection(id) {
  if (typeof document === "undefined") return;
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
}

function PhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3 19.4 19.4 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .8 2.9a2 2 0 0 1-.5 2.1L8.1 10a16 16 0 0 0 5.9 5.9l1.3-1.3a2 2 0 0 1 2.1-.5c.9.4 1.9.7 2.9.8a2 2 0 0 1 1.7 2Z" />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m4 7 8 6 8-6" />
    </svg>
  );
}

function SocialIcon({ kind }) {
  if (kind === "instagram") {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" />
      </svg>
    );
  }
  if (kind === "facebook") {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M15 3h-2a4 4 0 0 0-4 4v3H6v4h3v7h4v-7h3l1-4h-4V7a1 1 0 0 1 1-1h3V3Z" />
      </svg>
    );
  }
  if (kind === "x") {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 4 20 20" />
        <path d="M20 4 4 20" />
      </svg>
    );
  }
  if (kind === "linkedin") {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-12h4v2" />
        <rect x="2" y="9" width="4" height="12" />
        <circle cx="4" cy="4" r="2" fill="currentColor" stroke="none" />
      </svg>
    );
  }
  if (kind === "whatsapp") {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 11.5a8.5 8.5 0 0 1-12.5 7.5L3 20.5l1.6-5.2A8.5 8.5 0 1 1 21 11.5Z" />
        <path d="M9.5 8.5c.4 2.2 2.3 4.1 4.5 4.5" />
      </svg>
    );
  }
  if (kind === "youtube") {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2.5" y="6.5" width="19" height="11" rx="3" />
        <path d="m10 10 5 2-5 2v-4Z" fill="currentColor" stroke="none" />
      </svg>
    );
  }
  if (kind === "pinterest") {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 3a9 9 0 0 0-3.3 17.4l1.1-4.1" />
        <path d="M10.6 16.7c.7 1 1.8 1.8 3.4 1.8 3 0 5-2.6 5-6 0-3.1-2.3-5.5-5.9-5.5-4 0-6.3 2.7-6.3 5.7 0 1.4.5 2.7 1.5 3.2.2.1.3.1.4-.1l.4-1.5c.1-.2 0-.3-.1-.5-.4-.5-.6-1.2-.6-2 0-2.6 2-4.9 5-4.9 2.7 0 4.2 1.7 4.2 3.9 0 2.9-1.3 5.4-3.2 5.4-1 0-1.8-.8-1.6-1.9l.6-2.6c.2-.8.3-1.4.3-1.9 0-.9-.5-1.7-1.5-1.7-1.2 0-2.1 1.2-2.1 2.8 0 1 .3 1.7.3 1.7L9.7 21" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="2.5" />
      <path d="M4 12h2M18 12h2M12 4v2M12 18v2" />
    </svg>
  );
}

function ProductMockVisual({ variant, compact = false }) {
  const themeClass =
    variant === "catalog" || variant === "catalog-alt"
      ? "theme-violet"
      : variant === "player" || variant === "assistant"
        ? "theme-cyan"
        : variant === "assessment" || variant === "commerce"
          ? "theme-amber"
          : "";

  const withSidebar = !["player", "assistant"].includes(variant);

  if (variant === "player") {
    return (
      <div className={`product-mock ${themeClass} ${compact ? "compact" : ""}`}>
        <div className="mock-window dark">
          <div className="mock-topbar">
            <div className="mock-dots"><span /><span /><span /></div>
            <div className="mock-address">learn.digiflex.ai/react-fundamentals</div>
            <div className="mock-pill">Learner view</div>
          </div>
          <div className="mock-main dark">
            <div className="mock-player-layout">
              <div>
                <div className="mock-video" />
                <div className="mock-progress" />
                <div style={{ marginTop: "14px" }}>
                  <div className="mock-line long" />
                  <div className="mock-line mid" />
                </div>
              </div>
              <div className="mock-list">
                <div className="mock-list-item" />
                <div className="mock-list-item" />
                <div className="mock-list-item" />
                <div className="mock-list-item" />
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (variant === "assessment") {
    return (
      <div className={`product-mock ${themeClass} ${compact ? "compact" : ""}`}>
        <div className="mock-window">
          <div className="mock-topbar">
            <div className="mock-dots"><span /><span /><span /></div>
            <div className="mock-address">studio.digiflex.ai/assessments/final-exam</div>
            <div className="mock-pill">Builder</div>
          </div>
          <div className="mock-main">
            <div className="mock-builder">
              <div className="mock-stage">
                <div className="mock-line mid" />
                <div className="mock-question" />
                <div className="mock-answer" />
                <div className="mock-answer" />
                <div className="mock-answer" />
                <div className="mock-answer" />
              </div>
              <div className="mock-side-panel">
                <div className="mock-card-title" />
                <div className="mock-line long" />
                <div className="mock-line mid" />
                <div className="mock-line short" />
                <div className="mock-footer-row">
                  <div className="mock-badge" />
                  <div className="mock-badge" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (variant === "ai") {
    return (
      <div className={`product-mock ${themeClass} ${compact ? "compact" : ""}`}>
        <div className="mock-window">
          <div className="mock-topbar">
            <div className="mock-dots"><span /><span /><span /></div>
            <div className="mock-address">studio.digiflex.ai/ai/course-assistant</div>
            <div className="mock-pill">AI authoring</div>
          </div>
          <div className="mock-main">
            <div className="mock-grid two">
              <div className="mock-card">
                <div className="mock-card-title" />
                <div className="mock-chat">
                  <div className="mock-bubble primary">
                    <div className="mock-line long" />
                    <div className="mock-line mid" />
                  </div>
                  <div className="mock-bubble">
                    <div className="mock-line long" />
                    <div className="mock-line short" />
                  </div>
                  <div className="mock-bubble">
                    <div className="mock-line mid" />
                    <div className="mock-line short" />
                  </div>
                </div>
              </div>
              <div className="mock-card">
                <div className="mock-card-title" />
                <div className="mock-grid two">
                  <div className="mock-kpi" />
                  <div className="mock-kpi" />
                </div>
                <div className="mock-chart" style={{ marginTop: "14px" }}>
                  <div className="mock-bars"><span /><span /><span /><span /><span /><span /></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (variant === "assistant") {
    return (
      <div className={`product-mock ${themeClass} ${compact ? "compact" : ""}`}>
        <div className="mock-window dark">
          <div className="mock-topbar">
            <div className="mock-dots"><span /><span /><span /></div>
            <div className="mock-address">learn.digiflex.ai/assistant</div>
            <div className="mock-pill">Smart support</div>
          </div>
          <div className="mock-main dark">
            <div className="mock-chat">
              <div className="mock-bubble primary">
                <div className="mock-line long" />
                <div className="mock-line mid" />
              </div>
              <div className="mock-bubble">
                <div className="mock-line long" />
                <div className="mock-line short" />
              </div>
              <div className="mock-card" style={{ marginTop: "6px" }}>
                <div className="mock-card-title" />
                <div className="mock-list">
                  <div className="mock-list-item" />
                  <div className="mock-list-item" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (variant === "commerce") {
    return (
      <div className={`product-mock ${themeClass} ${compact ? "compact" : ""}`}>
        <div className="mock-window">
          <div className="mock-topbar">
            <div className="mock-dots"><span /><span /><span /></div>
            <div className="mock-address">sales.digiflex.ai/catalog/bundles</div>
            <div className="mock-pill">Commerce</div>
          </div>
          <div className="mock-main">
            <div className="mock-grid three">
              <div className="mock-kpi"><div className="mock-kpi-value" /><div className="mock-kpi-sub" /></div>
              <div className="mock-kpi"><div className="mock-kpi-value" /><div className="mock-kpi-sub" /></div>
              <div className="mock-kpi"><div className="mock-kpi-value" /><div className="mock-kpi-sub" /></div>
            </div>
            <div className="mock-grid two" style={{ marginTop: "14px" }}>
              <div className="mock-card">
                <div className="mock-card-title" />
                <div className="mock-course-grid">
                  <div className="mock-course-item"><div className="mock-course-thumb" /><div className="mock-course-copy"><div className="mock-line mid" /><div className="mock-line short" /></div></div>
                  <div className="mock-course-item"><div className="mock-course-thumb alt" /><div className="mock-course-copy"><div className="mock-line mid" /><div className="mock-line short" /></div></div>
                  <div className="mock-course-item"><div className="mock-course-thumb" /><div className="mock-course-copy"><div className="mock-line mid" /><div className="mock-line short" /></div></div>
                </div>
              </div>
              <div className="mock-card">
                <div className="mock-card-title" />
                <div className="mock-chart">
                  <div className="mock-bars"><span /><span /><span /><span /><span /><span /></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (variant === "reports" || variant === "reports-alt" || variant === "gradebook") {
    return (
      <div className={`product-mock ${compact ? "compact" : ""}`}>
        <div className="mock-window">
          <div className="mock-topbar">
            <div className="mock-dots"><span /><span /><span /></div>
            <div className="mock-address">insights.digiflex.ai/reports</div>
            <div className="mock-pill">{variant === "gradebook" ? "Gradebook" : "Reports"}</div>
          </div>
          <div className="mock-main">
            <div className="mock-grid three">
              <div className="mock-kpi"><div className="mock-kpi-value" /><div className="mock-kpi-sub" /></div>
              <div className="mock-kpi"><div className="mock-kpi-value" /><div className="mock-kpi-sub" /></div>
              <div className="mock-kpi"><div className="mock-kpi-value" /><div className="mock-kpi-sub" /></div>
            </div>
            <div className="mock-grid two" style={{ marginTop: "14px" }}>
              <div className="mock-card">
                <div className="mock-card-title" />
                <div className="mock-chart">
                  <div className="mock-bars"><span /><span /><span /><span /><span /><span /></div>
                </div>
              </div>
              <div className="mock-card">
                <div className="mock-card-title" />
                <div className="mock-table">
                  <div className="mock-table-row"><div className="mock-cell" /><div className="mock-cell" /><div className="mock-cell" /></div>
                  <div className="mock-table-row"><div className="mock-cell" /><div className="mock-cell" /><div className="mock-cell" /></div>
                  <div className="mock-table-row"><div className="mock-cell" /><div className="mock-cell" /><div className="mock-cell" /></div>
                  <div className="mock-table-row"><div className="mock-cell" /><div className="mock-cell" /><div className="mock-cell" /></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const sidebarClass = variant === "catalog" ? "mock-sidebar alt" : "mock-sidebar";
  const mainClass = variant === "catalog-alt" ? "mock-main dark" : "mock-main";

  return (
    <div className={`product-mock ${themeClass} ${compact ? "compact" : ""}`}>
      <div className={`mock-window ${variant === "catalog-alt" ? "dark" : ""}`}>
        <div className="mock-topbar">
          <div className="mock-dots"><span /><span /><span /></div>
          <div className="mock-address">
            {variant === "admin" || variant === "admin-alt"
              ? "app.digiflex.ai/admin/overview"
              : "learn.digiflex.ai/catalog"}
          </div>
          <div className="mock-pill">
            {variant === "admin" || variant === "admin-alt" ? "Admin panel" : "Course hub"}
          </div>
        </div>
        <div className={`mock-shell ${withSidebar ? "with-sidebar" : ""}`}>
          <div className={sidebarClass}>
            <div className="mock-nav-item active" />
            <div className="mock-nav-item" />
            <div className="mock-nav-item" />
            <div className="mock-nav-item" />
            <div className="mock-nav-item" />
          </div>
          <div className={mainClass}>
            <div className="mock-toolbar space">
              <div className="mock-search" />
              <div className="mock-badge" />
            </div>
            {variant === "admin" || variant === "admin-alt" ? (
              <>
                <div className="mock-grid four">
                  <div className={`mock-kpi ${variant === "admin-alt" ? "dark" : ""}`}><div className="mock-kpi-value" /><div className="mock-kpi-sub" /></div>
                  <div className={`mock-kpi ${variant === "admin-alt" ? "dark" : ""}`}><div className="mock-kpi-value" /><div className="mock-kpi-sub" /></div>
                  <div className={`mock-kpi ${variant === "admin-alt" ? "dark" : ""}`}><div className="mock-kpi-value" /><div className="mock-kpi-sub" /></div>
                  <div className={`mock-kpi ${variant === "admin-alt" ? "dark" : ""}`}><div className="mock-kpi-value" /><div className="mock-kpi-sub" /></div>
                </div>
                <div className="mock-grid two" style={{ marginTop: "14px" }}>
                  <div className="mock-card">
                    <div className="mock-card-title" />
                    <div className="mock-chart">
                      <div className="mock-bars"><span /><span /><span /><span /><span /><span /></div>
                    </div>
                  </div>
                  <div className="mock-card">
                    <div className="mock-card-title" />
                    <div className="mock-table">
                      <div className="mock-table-row"><div className="mock-cell" /><div className="mock-cell" /><div className="mock-cell" /></div>
                      <div className="mock-table-row"><div className="mock-cell" /><div className="mock-cell" /><div className="mock-cell" /></div>
                      <div className="mock-table-row"><div className="mock-cell" /><div className="mock-cell" /><div className="mock-cell" /></div>
                    </div>
                  </div>
                </div>
              </>
            ) : (
              <div className="mock-course-grid">
                <div className="mock-course-item"><div className="mock-course-thumb" /><div className="mock-course-copy"><div className="mock-line mid" /><div className="mock-line short" /></div></div>
                <div className="mock-course-item"><div className="mock-course-thumb alt" /><div className="mock-course-copy"><div className="mock-line mid" /><div className="mock-line short" /></div></div>
                <div className="mock-course-item"><div className="mock-course-thumb" /><div className="mock-course-copy"><div className="mock-line mid" /><div className="mock-line short" /></div></div>
                <div className="mock-course-item"><div className="mock-course-thumb alt" /><div className="mock-course-copy"><div className="mock-line mid" /><div className="mock-line short" /></div></div>
                <div className="mock-course-item"><div className="mock-course-thumb" /><div className="mock-course-copy"><div className="mock-line mid" /><div className="mock-line short" /></div></div>
                <div className="mock-course-item"><div className="mock-course-thumb alt" /><div className="mock-course-copy"><div className="mock-line mid" /><div className="mock-line short" /></div></div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function VisualStoryCard({ visual, eyebrow, title, body, className = "" }) {
  const solidSurface = className.includes("theme-solid");

  return (
    <div className={`visual-story-card reveal-depth scroll-glow ${className}`}>
      <div
        className="visual-story-surface"
        {...(solidSurface ? { "aria-hidden": true } : { "aria-label": visual.alt, role: "img" })}
      >
        {solidSurface ? (
          <div className="visual-story-solid">
            <div className="visual-story-solid-window">
              <div className="visual-story-solid-toolbar">
                <div className="visual-story-solid-address" />
                <div className="visual-story-solid-chip" />
              </div>
              <div className="visual-story-solid-body">
                <div className="visual-story-solid-main">
                  <div className="visual-story-solid-row">
                    <div className="visual-story-solid-pill" />
                    <div className="visual-story-solid-pill strong" />
                    <div className="visual-story-solid-pill" />
                  </div>
                  <div className="visual-story-solid-cards">
                    <div className="visual-story-solid-card" />
                    <div className="visual-story-solid-card soft" />
                    <div className="visual-story-solid-card strong" />
                  </div>
                  <div className="visual-story-solid-lines">
                    <span />
                    <span />
                    <span />
                  </div>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <ProductMockVisual variant={visual.variant} compact />
        )}
      </div>
      <div className="visual-story-copy">
        <div className="visual-story-kicker">{eyebrow}</div>
        <h3>{title}</h3>
        <p>{body}</p>
      </div>
    </div>
  );
}

function AiFeatureCard({ eyebrow, title, body }) {
  return (
    <div className="ai-showcase-card reveal-depth scroll-glow">
      <div className="ai-showcase-inner">
        <div className="ai-showcase-copy">
          <div className="ai-showcase-kicker">{eyebrow}</div>
          <h3>{title}</h3>
          <p>{body}</p>
          <div className="ai-showcase-metrics">
            <div className="ai-showcase-metric">
              <strong>82%</strong>
              <span>faster content drafting</span>
            </div>
            <div className="ai-showcase-metric">
              <strong>24/7</strong>
              <span>assistive guidance layer</span>
            </div>
            <div className="ai-showcase-metric">
              <strong>Live</strong>
              <span>adaptive learner signals</span>
            </div>
          </div>
        </div>
        <div className="ai-showcase-visual" aria-hidden="true">
          <div className="ai-showcase-orbit orbit-1" />
          <div className="ai-showcase-orbit orbit-2" />
          <div className="ai-showcase-core">
            <div className="ai-showcase-fallback">
              <div className="ai-showcase-node node-1" />
              <div className="ai-showcase-node node-2" />
              <div className="ai-showcase-node node-3" />
            </div>
          </div>
          <div className="ai-floating-note note-1">
            <strong>Risk detected</strong>
            Nudges triggered
          </div>
          <div className="ai-floating-note note-2">
            <strong>Next best action</strong>
            Personalize pathway
          </div>
          <div className="ai-floating-note note-3">
            <strong>AI layer</strong>
            Signal scoring
          </div>
        </div>
      </div>
    </div>
  );
}

function AiWorkflowCard({ eyebrow, title, body }) {
  return (
    <div className="ai-workflow-card reveal-right scroll-glow">
      <div className="ai-workflow-inner">
        <div className="ai-workflow-flare" aria-hidden="true" />
        <div className="ai-workflow-copy">
          <div className="ai-workflow-kicker">{eyebrow}</div>
          <h3>{title}</h3>
          <p>{body}</p>
        </div>
        <ul className="ai-workflow-bullets">
          <li><strong>Draft faster:</strong> generate outlines, lessons, and prompts from one topic.</li>
          <li><strong>Stay consistent:</strong> keep tone, difficulty, and structure aligned.</li>
          <li><strong>Publish cleanly:</strong> move from draft to review without switching tools.</li>
        </ul>
      </div>
    </div>
  );
}

function CheckIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
      <circle cx="7" cy="7" r="7" fill="rgba(6,182,212,0.2)" />
      <path
        d="M4 7l2 2 4-4"
        stroke="#06b6d4"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function CountryCodeSelect({ value, onChange }) {
  return (
    <select aria-label="Country code" value={value} onChange={(event) => onChange(event.target.value)}>
      {countryCodeOptions.map((country) => (
        <option key={country.id} value={country.id}>
          {country.label}
        </option>
      ))}
    </select>
  );
}

function EnquiryForm() {
  const [form, setForm] = useState({
    name: "",
    company: "",
    email: "",
    countryCode: "US",
    phone: "",
    teamSize: "",
    requirement: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const nextErrors = {};
    if (!form.name.trim()) nextErrors.name = true;
    if (!form.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) nextErrors.email = true;
    if (!form.phone.trim()) nextErrors.phone = true;
    return nextErrors;
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const nextErrors = validate();
    if (Object.keys(nextErrors).length) {
      setErrors(nextErrors);
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1200);
  };

  if (submitted) {
    return (
      <div className="success-msg">
        <div className="success-icon">✓</div>
        <div className="success-title">Thank you, {form.name.split(" ")[0]}!</div>
        <div className="success-sub">
          Our team will reach out within 24 hours to schedule your demo.
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit}>
      <div className="form-row">
        <div className="form-group">
          <label>Full Name *</label>
          <input
            placeholder="John Smith"
            value={form.name}
            onChange={(event) => setForm({ ...form, name: event.target.value })}
            style={errors.name ? { borderColor: "#f87171" } : {}}
          />
        </div>
        <div className="form-group">
          <label>Company</label>
          <input
            placeholder="Acme Corp"
            value={form.company}
            onChange={(event) => setForm({ ...form, company: event.target.value })}
          />
        </div>
      </div>
      <div className="form-row form-row-single">
        <div className="form-group">
          <label>Work Email *</label>
          <input
            type="email"
            placeholder="you@company.com"
            value={form.email}
            onChange={(event) => setForm({ ...form, email: event.target.value })}
            style={errors.email ? { borderColor: "#f87171" } : {}}
          />
        </div>
      </div>
      <div className="form-row form-row-single">
        <div className="form-group">
          <label>Phone *</label>
          <div className="phone-input-group">
            <CountryCodeSelect
              value={form.countryCode}
              onChange={(countryCode) => setForm({ ...form, countryCode })}
            />
            <input
              type="tel"
              placeholder="(555) 123-4567"
              value={form.phone}
              onChange={(event) => setForm({ ...form, phone: event.target.value })}
              style={errors.phone ? { borderColor: "#f87171" } : {}}
            />
          </div>
        </div>
      </div>
      <div className="form-row">
        <div className="form-group">
          <label>Team Size</label>
          <select
            value={form.teamSize}
            onChange={(event) => setForm({ ...form, teamSize: event.target.value })}
          >
            <option value="">Select...</option>
            {teamSizeOptions.map((option) => (
              <option key={option}>{option}</option>
            ))}
          </select>
        </div>
        <div className="form-group">
          <label>Requirement</label>
          <select
            value={form.requirement}
            onChange={(event) => setForm({ ...form, requirement: event.target.value })}
          >
            <option value="">Select...</option>
            {requirementOptions.map((option) => (
              <option key={option}>{option}</option>
            ))}
          </select>
        </div>
      </div>
      <button className="submit-btn" type="submit" disabled={loading}>
        {loading ? "Submitting..." : "🚀 Request Free Demo"}
      </button>
      <p className="form-note">🔒 No spam. No commitment. Response within 24 hours.</p>
    </form>
  );
}

function ScreenshotShowcase() {
  const [active, setActive] = useState(0);
  const screenshot = screenshots[active];

  return (
    <div>
      <div style={{ display: "flex", gap: "12px", marginBottom: "32px", flexWrap: "wrap" }}>
        {screenshots.map((item, index) => (
          <button
            key={item.label}
            onClick={() => setActive(index)}
            style={{
              padding: "10px 20px",
              borderRadius: "10px",
              cursor: "pointer",
              fontFamily: "Space Grotesk, sans-serif",
              fontWeight: "600",
              fontSize: "0.88rem",
              border:
                index === active
                  ? `1.5px solid ${item.tagColor}`
                  : "1.5px solid rgba(255,255,255,0.1)",
              background: index === active ? `${item.tagColor}22` : "rgba(255,255,255,0.03)",
              color: index === active ? "#fff" : "var(--muted)",
              transition: "all 0.2s",
            }}
          >
            <span
              style={{
                display: "inline-block",
                width: "8px",
                height: "8px",
                borderRadius: "50%",
                background: item.tagColor,
                marginRight: "8px",
                verticalAlign: "middle",
              }}
            />
            {item.label}
          </button>
        ))}
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 320px",
          gap: "40px",
          alignItems: "start",
        }}
      >
        <div
          className="screenshot-frame reveal-scale"
          style={{
            borderRadius: "16px",
            overflow: "hidden",
            border: "1px solid rgba(255,255,255,0.1)",
            boxShadow: "0 40px 100px rgba(0,0,0,0.5)",
          }}
        >
          <div
            style={{
              background: "#1a2035",
              padding: "12px 16px",
              display: "flex",
              alignItems: "center",
              gap: "12px",
              borderBottom: "1px solid rgba(255,255,255,0.08)",
            }}
          >
            <div style={{ display: "flex", gap: "6px" }}>
              <div style={{ width: "11px", height: "11px", borderRadius: "50%", background: "#f87171" }} />
              <div style={{ width: "11px", height: "11px", borderRadius: "50%", background: "#fbbf24" }} />
              <div style={{ width: "11px", height: "11px", borderRadius: "50%", background: "#34d399" }} />
            </div>
            <div
              style={{
                flex: 1,
                background: "rgba(255,255,255,0.06)",
                borderRadius: "6px",
                padding: "5px 12px",
                fontSize: "0.75rem",
                color: "var(--muted)",
                fontFamily: "monospace",
              }}
            >
              lms.yourcompany.com
            </div>
            <div
              style={{
                padding: "4px 10px",
                borderRadius: "6px",
                fontSize: "0.7rem",
                fontWeight: "700",
                letterSpacing: "0.05em",
                textTransform: "uppercase",
                background: `${screenshot.tagColor}22`,
                color: screenshot.tagColor,
                border: `1px solid ${screenshot.tagColor}44`,
              }}
            >
              {screenshot.tag}
            </div>
          </div>
          <div className="showcase-surface">
            {screenshot.src ? (
              <img
                key={active}
                src={screenshot.src}
                alt={`${screenshot.label} LMS interface`}
                loading="lazy"
                style={{
                  width: "100%",
                  height: "auto",
                  display: "block",
                  verticalAlign: "top",
                }}
              />
            ) : (
              <ProductMockVisual variant={screenshot.visual.variant} key={active} />
            )}
            <div
              style={{
                position: "absolute",
                bottom: 0,
                left: 0,
                right: 0,
                height: "80px",
                background: "linear-gradient(to bottom, transparent, rgba(13,21,40,0.8))",
                pointerEvents: "none",
              }}
            />
          </div>
        </div>

        <div style={{ paddingTop: "8px" }}>
          <div
            style={{
              display: "inline-block",
              padding: "5px 12px",
              borderRadius: "20px",
              fontSize: "0.72rem",
              fontWeight: "700",
              letterSpacing: "0.06em",
              textTransform: "uppercase",
              background: `${screenshot.tagColor}22`,
              color: screenshot.tagColor,
              border: `1px solid ${screenshot.tagColor}44`,
              marginBottom: "16px",
            }}
          >
            {screenshot.tag}
          </div>
          <h3 style={{ fontSize: "1.5rem", fontWeight: "700", marginBottom: "14px", letterSpacing: "-0.02em" }}>
            {screenshot.label}
          </h3>
          <p style={{ fontSize: "0.9rem", color: "var(--muted)", lineHeight: "1.7", marginBottom: "24px" }}>
            {screenshot.caption}
          </p>
          <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
            {screenshot.highlights.map((highlight) => (
              <div
                key={highlight}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                  padding: "10px 14px",
                  background: "rgba(255,255,255,0.03)",
                  border: "1px solid rgba(255,255,255,0.07)",
                  borderRadius: "10px",
                  fontSize: "0.85rem",
                  color: "#c4d0eb",
                }}
              >
                <span style={{ color: screenshot.tagColor, fontWeight: "700" }}>✓</span>
                {highlight}
              </div>
            ))}
          </div>
          <button
            className="nav-cta"
            style={{ marginTop: "28px", width: "100%", padding: "14px", fontSize: "0.95rem" }}
            onClick={() => scrollToSection("hero-form")}
          >
            Get This For Your Business →
          </button>
        </div>
      </div>
    </div>
  );
}

function Counter({ end, suffix = "" }) {
  const [value, setValue] = useState(0);
  const ref = useRef(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    let frameId;

    const animate = () => {
      const duration = 1400;
      const start = performance.now();

      const tick = (now) => {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        setValue(Math.round(end * eased));
        if (progress < 1) frameId = window.requestAnimationFrame(tick);
      };

      frameId = window.requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          animate();
          observer.disconnect();
        }
      },
      { threshold: 0.5 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => {
      observer.disconnect();
      if (frameId) window.cancelAnimationFrame(frameId);
    };
  }, [end]);

  return (
    <span ref={ref}>
      {value}
      {suffix}
    </span>
  );
}

function DetailedForm() {
  const [form, setForm] = useState({
    name: "",
    company: "",
    email: "",
    countryCode: "US",
    phone: "",
    teamSize: "",
    requirement: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1200);
  };

  if (submitted) {
    return (
      <div className="success-msg">
        <div className="success-icon">✓</div>
        <div className="success-title">Enquiry Received!</div>
        <div className="success-sub">
          We'll schedule a discovery call within 1 business day.
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit}>
      <div className="form-row">
        <div className="form-group">
          <label>Full Name *</label>
          <input
            required
            placeholder="John Smith"
            value={form.name}
            onChange={(event) => setForm({ ...form, name: event.target.value })}
          />
        </div>
        <div className="form-group">
          <label>Company</label>
          <input
            placeholder="Acme Corp"
            value={form.company}
            onChange={(event) => setForm({ ...form, company: event.target.value })}
          />
        </div>
      </div>
      <div className="form-row form-row-single">
        <div className="form-group">
          <label>Work Email *</label>
          <input
            required
            type="email"
            placeholder="you@company.com"
            value={form.email}
            onChange={(event) => setForm({ ...form, email: event.target.value })}
          />
        </div>
      </div>
      <div className="form-row form-row-single">
        <div className="form-group">
          <label>Phone *</label>
          <div className="phone-input-group">
            <CountryCodeSelect
              value={form.countryCode}
              onChange={(countryCode) => setForm({ ...form, countryCode })}
            />
            <input
              required
              type="tel"
              placeholder="(555) 123-4567"
              value={form.phone}
              onChange={(event) => setForm({ ...form, phone: event.target.value })}
            />
          </div>
        </div>
      </div>
      <div className="form-row">
        <div className="form-group">
          <label>Team Size</label>
          <select
            value={form.teamSize}
            onChange={(event) => setForm({ ...form, teamSize: event.target.value })}
          >
            <option value="">Select...</option>
            {teamSizeOptions.map((option) => (
              <option key={option}>{option}</option>
            ))}
          </select>
        </div>
        <div className="form-group">
          <label>Requirement</label>
          <select
            value={form.requirement}
            onChange={(event) => setForm({ ...form, requirement: event.target.value })}
          >
            <option value="">Select...</option>
            {requirementOptions.map((option) => (
              <option key={option}>{option}</option>
            ))}
          </select>
        </div>
      </div>
      <button className="submit-btn" type="submit" disabled={loading}>
        {loading ? "Submitting..." : "🚀 Request Free Demo"}
      </button>
      <p className="form-note">🔒 No spam. No commitment. Response within 24 hours.</p>
    </form>
  );
}

function ComparisonTable() {
  const features = [
    { name: "Multi-tenant Architecture", us: true, talentlms: true, moodle: false, docebo: true },
    { name: "Visual Course Builder", us: true, talentlms: true, moodle: false, docebo: true },
    { name: "9+ Question Types", us: true, talentlms: false, moodle: true, docebo: false },
    { name: "Built-in E-Commerce", us: true, talentlms: true, moodle: false, docebo: false },
    { name: "Gamification Engine", us: true, talentlms: true, moodle: true, docebo: true },
    { name: "Native Mobile App", us: true, talentlms: true, moodle: true, docebo: true },
    { name: "Zoom / Teams Integration", us: true, talentlms: true, moodle: true, docebo: true },
    { name: "SSO (SAML / OAuth)", us: true, talentlms: true, moodle: true, docebo: true },
    { name: "xAPI / Tin Can Support", us: true, talentlms: true, moodle: true, docebo: true },
    { name: "AI Content Generation", us: true, talentlms: true, moodle: false, docebo: true },
    { name: "Social Learning / Forums", us: true, talentlms: false, moodle: true, docebo: true },
    { name: "HRIS / CRM Integration", us: true, talentlms: true, moodle: false, docebo: true },
    { name: "White-label + Custom Domain", us: true, talentlms: false, moodle: false, docebo: false },
    { name: "Full Source Code Ownership", us: true, talentlms: false, moodle: true, docebo: false },
    { name: "No Per-user Licensing Fee", us: true, talentlms: false, moodle: true, docebo: false },
    { name: "On-premise / Private Cloud", us: true, talentlms: false, moodle: true, docebo: false },
    { name: "Custom Feature Development", us: true, talentlms: false, moodle: false, docebo: false },
    { name: "Dedicated Development Team", us: true, talentlms: false, moodle: false, docebo: false },
  ];

  const columns = [
    { key: "us", label: "Digiflex LMS", highlight: true },
    { key: "talentlms", label: "TalentLMS", highlight: false },
    { key: "moodle", label: "Moodle", highlight: false },
    { key: "docebo", label: "Docebo", highlight: false },
  ];

  return (
    <div style={{ overflowX: "auto" }}>
      <table style={{ width: "100%", borderCollapse: "separate", borderSpacing: "0", fontSize: "0.88rem" }}>
        <thead>
          <tr>
            <th
              style={{
                textAlign: "left",
                padding: "14px 20px",
                color: "var(--muted)",
                fontSize: "0.8rem",
                textTransform: "uppercase",
                letterSpacing: "0.06em",
                borderBottom: "1px solid var(--border)",
                width: "36%",
              }}
            >
              Feature
            </th>
            {columns.map((column) => (
              <th
                key={column.key}
                style={{
                  textAlign: "center",
                  padding: "14px 16px",
                  fontFamily: "Space Grotesk, sans-serif",
                  fontWeight: "700",
                  fontSize: "0.88rem",
                  borderBottom: column.highlight ? "2px solid #3b82f6" : "1px solid var(--border)",
                  background: column.highlight ? "rgba(59,130,246,0.08)" : "transparent",
                  color: column.highlight ? "#fff" : "var(--muted)",
                  borderRadius: column.highlight ? "8px 8px 0 0" : "0",
                }}
              >
                {column.highlight && (
                  <div style={{ fontSize: "0.65rem", color: "#3b82f6", marginBottom: "4px", letterSpacing: "0.08em" }}>
                    ★ RECOMMENDED
                  </div>
                )}
                {column.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {features.map((feature, index) => (
            <tr key={feature.name} style={{ background: index % 2 === 0 ? "rgba(255,255,255,0.015)" : "transparent" }}>
              <td
                style={{
                  padding: "13px 20px",
                  color: "#c4d0eb",
                  borderBottom: "1px solid rgba(255,255,255,0.04)",
                }}
              >
                {feature.name}
              </td>
              {columns.map((column) => (
                <td
                  key={column.key}
                  style={{
                    textAlign: "center",
                    padding: "13px 16px",
                    borderBottom: "1px solid rgba(255,255,255,0.04)",
                    background: column.highlight ? "rgba(59,130,246,0.05)" : "transparent",
                  }}
                >
                  {feature[column.key] ? (
                    <span style={{ color: "#34d399", fontSize: "1.1rem", fontWeight: "700" }}>✓</span>
                  ) : (
                    <span style={{ color: "rgba(255,255,255,0.15)", fontSize: "1rem" }}>✗</span>
                  )}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: "20px", marginTop: "40px" }}>
        {[
          {
            icon: "💰",
            title: "No Per-user Fees",
            desc: "Pay once for development — not monthly per-seat licensing that scales painfully as you grow.",
          },
          {
            icon: "🏗️",
            title: "You Own It Completely",
            desc: "Full source code ownership. Host it anywhere. No vendor lock-in. Your data stays yours.",
          },
          {
            icon: "🛠️",
            title: "Built Exactly for You",
            desc: "Every feature tailored to your workflow. No bloated features you'll never use. Pure efficiency.",
          },
        ].map((benefit) => (
          <div
            key={benefit.title}
            style={{
              background: "rgba(255,255,255,0.03)",
              border: "1px solid var(--border)",
              borderRadius: "16px",
              padding: "28px 24px",
              textAlign: "center",
            }}
          >
            <div style={{ fontSize: "2rem", marginBottom: "12px" }}>{benefit.icon}</div>
            <h4 style={{ fontSize: "1rem", fontWeight: "700", marginBottom: "8px" }}>{benefit.title}</h4>
            <p style={{ fontSize: "0.85rem", color: "var(--muted)", lineHeight: "1.6" }}>{benefit.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function DigiflexLmsLanding() {
  const [tweaks, setTweaks] = useState(TWEAK_DEFAULTS);
  const [tweakVisible, setTweakVisible] = useState(false);

  useEffect(() => {
    window.parent?.postMessage({ type: "__edit_mode_available" }, "*");
    const handler = (event) => {
      if (event.data?.type === "__activate_edit_mode") setTweakVisible(true);
      if (event.data?.type === "__deactivate_edit_mode") setTweakVisible(false);
    };
    window.addEventListener("message", handler);
    return () => window.removeEventListener("message", handler);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const nav = document.querySelector(".nav");
      if (nav) nav.classList.toggle("scrolled", window.scrollY > 60);
    };

    window.addEventListener("scroll", onScroll, { passive: true });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("revealed");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -60px 0px" }
    );

    const selectors = [
      ".reveal",
      ".reveal-left",
      ".reveal-right",
      ".reveal-scale",
      ".reveal-depth",
      ".stagger-children",
      ".panel-card",
      ".q-type",
      ".ai-card",
      ".commerce-feat",
      ".report-card",
      ".stat-item",
      ".feat-item",
    ];

    selectors.forEach((selector) => {
      document.querySelectorAll(selector).forEach((element) => observer.observe(element));
    });

    return () => {
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, []);

  const updateTweak = (key, value) => {
    const updated = { ...tweaks, [key]: value };
    setTweaks(updated);
    window.parent?.postMessage({ type: "__edit_mode_set_keys", edits: updated }, "*");
  };

  return (
    <>
      <style jsx global>
        {styles}
      </style>

      <div className="digiflex-lms-page">
        <div className="digiflex-lms-page-content">
          <div className="orb orb-1" />
          <div className="orb orb-2" />
          <div className="orb orb-3" />

          <nav className="nav">
            <div className="nav-logo">
              <span>
                digiflex<span className="dot">.ai</span>
              </span>
              <span className="badge">LMS</span>
            </div>
            <div className="nav-links">
              <a href="#features">Features</a>
              <a href="#builder">Course Builder</a>
              <a href="#assessments">Assessments</a>
              <a href="#ai">AI Features</a>
              <a href="#all-features">All Features</a>
              <a href="#comparison">Compare</a>
              <a href="#contact">Contact</a>
            </div>
            <button className="nav-cta" onClick={() => scrollToSection("hero-form")}>
              {tweaks.ctaText}
            </button>
          </nav>

          <section className="hero" id="hero">
            <div>
              <div className="hero-tag fade-up reveal">
                <span className="dot-pulse" />
                Enterprise LMS Platform — Now Available for Custom Deployment
              </div>
              <h1 className="fade-up-2">
                {tweaks.heroHeadline.includes("LMS") ? (
                  <>
                    Build Your Own
                    <br />
                    <span className="gradient-text">Enterprise LMS</span>
                    <br />— Faster Than You Think
                  </>
                ) : (
                  tweaks.heroHeadline
                )}
              </h1>
              <p className="hero-sub fade-up-3 reveal">
                We built a full-featured SaaS Learning Management System for a live client — and we can build one for you
                too. Multi-tenant, AI-powered, with authoring tools, assessments, e-commerce, and analytics.{" "}
                <strong style={{ color: "var(--white)" }}>All in one platform.</strong>
              </p>
              <div className="hero-bullets">
                {[
                  "Multi-tenant SaaS Architecture",
                  "Visual Drag & Drop Course Builder",
                  "AI-Powered Content & Assessment",
                  "9+ Question Types",
                  "Built-in E-Commerce & Payments",
                  "SCORM Compatible",
                  "Advanced Analytics Dashboard",
                  "White-label Ready",
                ].map((bullet) => (
                  <div className="hero-bullet" key={bullet}>
                    <CheckIcon />
                    {bullet}
                  </div>
                ))}
              </div>
              <div style={{ display: "flex", gap: "16px", flexWrap: "wrap" }}>
                <button
                  className="nav-cta"
                  style={{ padding: "14px 28px", fontSize: "1rem" }}
                  onClick={() => scrollToSection("hero-form")}
                >
                  🚀 Request Free Demo
                </button>
                <button
                  className="btn-outline-white"
                  style={{ padding: "14px 28px", fontSize: "1rem", cursor: "pointer" }}
                  onClick={() => scrollToSection("features")}
                >
                  Explore Features →
                </button>
              </div>
            </div>

            <div id="hero-form" className="form-card reveal-right">
              <h3>Get a Free Demo</h3>
              <p>Talk to our LMS expert in under 24 hours</p>
              <EnquiryForm />
            </div>
          </section>

          <div className="stats-bar stagger-children">
            {[
              { num: 50, suffix: "+", label: "Clients Served" },
              { num: 9, suffix: "+", label: "Question Types" },
              { num: 3, suffix: " Panels", label: "Admin · Author · Learner" },
              { num: 100, suffix: "%", label: "Multi-Tenant Ready" },
              { num: 24, suffix: "hr", label: "Demo Response Time" },
            ].map((stat) => (
              <div className="stat-item" key={stat.label}>
                <div className="stat-num">
                  <Counter end={stat.num} suffix={stat.suffix} />
                </div>
                <div className="stat-label">{stat.label}</div>
              </div>
            ))}
          </div>

          <section id="screenshots" style={{ padding: "72px 5% 60px", background: "var(--navy2)" }}>
            <div className="section-tag reveal">Live Platform</div>
            <h2 className="section-title reveal">
              See the Real <span className="gradient-text">Platform</span>.
              <br />
              Built & Live in Production.
            </h2>
            <p className="section-sub reveal">
              These are actual screenshots from our deployed LMS — not mockups. This is what your platform will look
              like, customized for your brand.
            </p>
            <ScreenshotShowcase />
          </section>

          <section id="features" style={{ paddingBottom: "56px" }}>
            <div className="section-tag reveal">Platform Overview</div>
            <h2 className="section-title reveal">
              Three Powerful Panels.
              <br />
              One <span className="gradient-text">Unified Platform</span>.
            </h2>
            <p className="section-sub reveal">
              Our LMS is built around three dedicated experiences — Admin, Author, and Learner — each purpose-built for
              its role, all talking to the same backend.
            </p>
            <div className="panels-grid stagger-children">
              {[
                {
                  color: "#3b82f6",
                  bg: "rgba(59,130,246,0.12)",
                  icon: "⚙️",
                  title: "Admin Control Center",
                  desc:
                    "Complete organizational oversight — manage users, roles, content, enrollments, commerce, and analytics from a single dashboard.",
                  features: [
                    "User, Role & Permission Management",
                    "Multi-tenant Organization Control",
                    "Course & Enrollment Oversight",
                    "Commerce & Refund Management",
                    "Reporting & Operational Dashboards",
                    "System Configuration & Feature Governance",
                  ],
                },
                {
                  color: "#7c3aed",
                  bg: "rgba(124,58,237,0.12)",
                  icon: "✏️",
                  title: "Authoring Workspace",
                  desc:
                    "A dedicated content creation studio for trainers, educators, and publishers. Build rich courses visually without any coding.",
                  features: [
                    "Visual Slide/Canvas Course Builder",
                    "Drag & Drop Element Editor",
                    "Assessment & Question Builder",
                    "Media Library Integration",
                    "SCORM Import Support",
                    "Draft & Publish Workflows",
                  ],
                },
                {
                  color: "#06b6d4",
                  bg: "rgba(6,182,212,0.12)",
                  icon: "🎓",
                  title: "Learner Experience",
                  desc:
                    "An intuitive, responsive learning environment where learners discover, enroll, and progress through courses seamlessly.",
                  features: [
                    "Personalized Learning Dashboard",
                    "Course Catalog & Discovery",
                    "Interactive Lesson Player",
                    "Progress & Completion Tracking",
                    "Assessment Runtime",
                    "Certificates & Achievements",
                  ],
                },
              ].map((panel) => (
                <div className="panel-card" key={panel.title}>
                  <div className="panel-icon" style={{ background: panel.bg }}>
                    {panel.icon}
                  </div>
                  <h3>{panel.title}</h3>
                  <p>{panel.desc}</p>
                  <ul className="feature-list">
                    {panel.features.map((feature) => (
                      <li key={feature}>
                        <span className="check">✓</span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <div className="visual-story-grid">
              <VisualStoryCard
                visual={PRODUCT_VISUALS.adminDashboard}
                eyebrow="Team Alignment"
                title="Bring learners, instructors, and ops into one shared flow."
                body="The platform supports coordinated learning delivery across departments, authors, and leadership teams without fragmenting the experience."
                className="theme-solid tone-admin"
              />
              <VisualStoryCard
                visual={PRODUCT_VISUALS.courseCatalog}
                eyebrow="Creator Workspace"
                title="A cleaner content studio for faster course production."
                body="Use reusable content blocks, media-ready layouts, and publishing controls to move from draft to launch with less friction."
                className="story-card-compact theme-solid tone-violet"
              />
              <VisualStoryCard
                visual={PRODUCT_VISUALS.courseHubHero}
                eyebrow="Custom Delivery"
                title="Built with room for automation, integrations, and custom logic."
                body="Your LMS can evolve with your business instead of being boxed in by a fixed SaaS roadmap."
                className="story-card-compact theme-solid tone-midnight"
              />
            </div>
          </section>

          <section className="builder-section" id="builder">
            <div className="builder-layout">
              <div className="builder-mockup reveal-left screenshot-frame">
                <div className="mockup-bar">
                  <div className="mockup-dot" style={{ background: "#f87171" }} />
                  <div className="mockup-dot" style={{ background: "#fbbf24" }} />
                  <div className="mockup-dot" style={{ background: "#34d399" }} />
                  <span className="mockup-title">Course Builder — Module 1: Introduction to React</span>
                </div>
                <div className="mockup-body">
                  <div className="builder-workspace">
                    <div style={{ width: "160px", flexShrink: 0 }}>
                      <div
                        style={{
                          fontSize: "0.7rem",
                          color: "var(--muted)",
                          marginBottom: "8px",
                          textTransform: "uppercase",
                          letterSpacing: "0.05em",
                        }}
                      >
                        Sections
                      </div>
                      {["📂 Module 1", "📂 Module 2", "📂 Module 3"].map((sectionName, index) => (
                        <div
                          key={sectionName}
                          style={{
                            padding: "8px 10px",
                            borderRadius: "6px",
                            fontSize: "0.78rem",
                            background: index === 0 ? "rgba(79,142,255,0.15)" : "transparent",
                            border:
                              index === 0
                                ? "1px solid rgba(79,142,255,0.3)"
                                : "1px solid transparent",
                            color: index === 0 ? "var(--white)" : "var(--muted)",
                            marginBottom: "4px",
                            cursor: "pointer",
                          }}
                        >
                          {sectionName}
                        </div>
                      ))}
                    </div>
                    <div style={{ flex: 1 }}>
                      <div className="slide-canvas">
                        <span className="slide-canvas-label">Slide 1 of 5</span>
                        <div className="builder-drag-layer" aria-hidden="true">
                          <div className="builder-drag-path" />
                          <div className="builder-drop-zone" />
                          <div className="builder-drag-asset">
                            <div className="builder-drag-thumb">▦</div>
                            <div className="builder-drag-copy">
                              <strong>Media Block</strong>
                              <span>Drag into canvas</span>
                            </div>
                            <div className="builder-cursor">✦</div>
                          </div>
                        </div>
                        <div className="slide-element">▶ Start Learning</div>
                        <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
                          <div className="slide-img-block">📷 media</div>
                          <div
                            style={{
                              fontSize: "0.75rem",
                              color: "var(--muted)",
                              maxWidth: "120px",
                              lineHeight: "1.4",
                            }}
                          >
                            Introduction to the course objectives and outcomes.
                          </div>
                        </div>
                      </div>
                      <div className="slide-thumbnails">
                        {["S1", "S2", "S3", "S4", "S5"].map((thumb, index) => (
                          <div key={thumb} className={`slide-thumb ${index === 0 ? "active" : ""}`}>
                            {thumb}
                          </div>
                        ))}
                        <div
                          className="slide-thumb"
                          style={{ border: "1px dashed rgba(255,255,255,0.15)", color: "rgba(255,255,255,0.3)" }}
                        >
                          +
                        </div>
                      </div>
                    </div>
                    <div style={{ width: "120px", flexShrink: 0 }}>
                      <div
                        style={{
                          fontSize: "0.7rem",
                          color: "var(--muted)",
                          marginBottom: "8px",
                          textTransform: "uppercase",
                          letterSpacing: "0.05em",
                        }}
                      >
                        Elements
                      </div>
                      {[
                        { ico: "T", name: "Text" },
                        { ico: "▦", name: "Media" },
                        { ico: "◉", name: "Button" },
                        { ico: "⬡", name: "Shape" },
                        { ico: "?", name: "Question" },
                      ].map((element) => (
                        <div
                          key={element.name}
                          className={`builder-element-item ${element.name === "Media" ? "is-media" : ""}`}
                          style={{
                            padding: "7px 10px",
                            borderRadius: "6px",
                            fontSize: "0.75rem",
                            background: "rgba(255,255,255,0.04)",
                            border: "1px solid var(--border)",
                            marginBottom: "4px",
                            cursor: "pointer",
                            display: "flex",
                            gap: "8px",
                            alignItems: "center",
                            color: "var(--muted)",
                          }}
                        >
                          <span>{element.ico}</span>
                          {element.name}
                        </div>
                      ))}
                    </div>
                  </div>
                  <div style={{ display: "flex", gap: "8px", justifyContent: "flex-end" }}>
                    <div
                      style={{
                        padding: "8px 16px",
                        borderRadius: "8px",
                        background: "rgba(255,255,255,0.05)",
                        border: "1px solid var(--border)",
                        fontSize: "0.8rem",
                        color: "var(--muted)",
                        cursor: "pointer",
                      }}
                    >
                      Save Draft
                    </div>
                    <div
                      style={{
                        padding: "8px 16px",
                        borderRadius: "8px",
                        background: "var(--gradient)",
                        fontSize: "0.8rem",
                        color: "white",
                        fontWeight: "600",
                        cursor: "pointer",
                      }}
                    >
                      Publish Course
                    </div>
                  </div>
                </div>
              </div>
              <div>
                <div className="section-tag reveal">Visual Course Builder</div>
                <h2 className="section-title reveal">
                  Drag. Drop. Publish.
                  <br />
                  <span className="gradient-text">No coding</span> needed.
                </h2>
                <p className="section-sub reveal" style={{ marginBottom: "40px" }}>
                  Our visual authoring studio lets trainers and educators build rich, interactive courses in a
                  slide-based canvas editor — complete with media, questions, buttons, and more.
                </p>
                <div className="features-list-2col">
                  {[
                    { ico: "🎨", title: "Visual Canvas Editor", sub: "Slide-based drag & drop with element controls" },
                    { ico: "📁", title: "Central Media Library", sub: "Images, videos & audio reusable across courses" },
                    { ico: "📝", title: "Interactive Question Blocks", sub: "Embed questions directly into learning slides" },
                    { ico: "📊", title: "Section Management", sub: "Organize content into sections, modules & paths" },
                    { ico: "🔄", title: "Draft & Publish Workflow", sub: "Stage content before going live to learners" },
                    { ico: "📦", title: "SCORM Import", sub: "Import legacy e-learning content seamlessly" },
                  ].map((feature) => (
                    <div className="feat-item" key={feature.title}>
                      <div className="feat-icon">{feature.ico}</div>
                      <div>
                        <div className="feat-title">{feature.title}</div>
                        <div className="feat-sub">{feature.sub}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          <section id="assessments">
            <div className="section-tag reveal">Assessments & Question Bank</div>
            <h2 className="section-title reveal">
              9 Question Types.
              <br />
              <span className="gradient-text">Infinite Possibilities</span>.
            </h2>
            <p className="section-sub reveal">
              Build comprehensive assessments with our template-based question system. Every question type is supported
              — from simple multiple choice to complex drag-and-drop interactions.
            </p>
            <div className="question-types stagger-children">
              {[
                { ico: "⭕", name: "Multiple Choice", desc: "Single-select with configurable options" },
                { ico: "✅", name: "True or False", desc: "Binary decision questions" },
                { ico: "🔗", name: "Matching", desc: "Map pairs of related concepts" },
                { ico: "🔢", name: "Sequencing", desc: "Order items in the correct sequence" },
                { ico: "🎯", name: "Pick One / Pick Many", desc: "Flexible single or multi-select" },
                { ico: "↔️", name: "Drag & Drop", desc: "Interactive drag-and-drop interactions" },
                { ico: "✏️", name: "Fill in the Blanks", desc: "Text completion exercises" },
                { ico: "💬", name: "Free Text", desc: "Open-ended subjective responses" },
                { ico: "📊", name: "Question Bank", desc: "Reusable question pools & sections" },
              ].map((question) => (
                <div className="q-type" key={question.name}>
                  <div className="q-type-icon">{question.ico}</div>
                  <div className="q-type-name">{question.name}</div>
                  <div className="q-type-desc">{question.desc}</div>
                </div>
              ))}
            </div>
            <div
              style={{
                background: "rgba(124,58,237,0.08)",
                border: "1px solid rgba(124,58,237,0.2)",
                borderRadius: "16px",
                padding: "32px 36px",
                display: "grid",
                gridTemplateColumns: "1fr 1fr 1fr",
                gap: "32px",
              }}
            >
              {[
                {
                  title: "Assessment Builder",
                  desc: "Stepper-based creation flow with section & pool management. Publish-ready with built-in preview.",
                },
                {
                  title: "Question Bank",
                  desc: "Build a reusable library of questions. Organize by section, tag by skill, reuse across multiple assessments.",
                },
                {
                  title: "Assessment Analytics",
                  desc: "Track scores, completion rates, and learner performance with per-question analytics and results exports.",
                },
              ].map((item) => (
                <div key={item.title}>
                  <div
                    style={{
                      width: "32px",
                      height: "3px",
                      background: "var(--gradient)",
                      borderRadius: "2px",
                      marginBottom: "16px",
                    }}
                  />
                  <h4 style={{ fontSize: "1rem", fontWeight: "700", marginBottom: "8px" }}>{item.title}</h4>
                  <p style={{ fontSize: "0.85rem", color: "var(--muted)", lineHeight: "1.6" }}>{item.desc}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="ai-section" id="ai">
            <div className="section-tag reveal">AI-Powered Features</div>
            <h2 className="section-title reveal">
              Supercharged with
              <br />
              <span className="gradient-text">Artificial Intelligence</span>
            </h2>
            <p className="section-sub reveal">
              We integrate cutting-edge AI capabilities into your LMS — so your platform doesn't just deliver learning,
              it personalizes it.
            </p>
            <div className="ai-visual-layout">
              <AiFeatureCard
                eyebrow="Predictive Layer"
                title="AI signals surface progress trends, drop-off risks, and learner intent faster."
                body="Blend engagement patterns with reporting to create smarter nudges, dynamic paths, and decision-ready admin views."
              />
              <div className="ai-signal-stack">
                <AiWorkflowCard
                  eyebrow="Automation"
                  title="AI-assisted authoring, built into the workflow."
                  body="Authors can generate, refine, and publish without hopping between separate tools."
                />
                <div className="signal-panel reveal-right">
                  <h4>AI Assist Modes</h4>
                  <div className="signal-row">
                    <span className="signal-label">Course outline generation</span>
                    <span className="signal-value">Live assist</span>
                  </div>
                  <div className="signal-row">
                    <span className="signal-label">Question drafting and enrichment</span>
                    <span className="signal-value">Adaptive</span>
                  </div>
                  <div className="signal-row">
                    <span className="signal-label">Drop-off alerts and nudges</span>
                    <span className="signal-value">Insights</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="ai-grid stagger-children">
              {[
                {
                  title: "AI Content Generator",
                  desc: "Automatically generate course outlines, slide content, and learning objectives from a single topic prompt. Cut content creation time by 70%.",
                },
                {
                  title: "Smart Question Creator",
                  desc: "Generate assessment questions from any course content using AI. Produce MCQs, fill-in-the-blanks, and scenario-based questions instantly.",
                },
                {
                  title: "Adaptive Learning Paths",
                  desc: "AI analyzes learner performance and automatically recommends next courses, modules, or remedial content tailored to each individual.",
                },
                {
                  title: "AI Proctoring & Fraud Detection",
                  desc: "Monitor exam integrity with AI-powered proctoring — face detection, tab-switch alerts, and behavior analysis during assessments.",
                },
                {
                  title: "Conversational Learning Bot",
                  desc: "Embed an AI chatbot that answers learner questions, explains concepts, and guides users through course content in real time.",
                },
                {
                  title: "Analytics & Predictions",
                  desc: "AI-driven learning insights predict learner drop-off, identify at-risk students, and surface actionable data to admins and instructors.",
                },
              ].map((item) => (
                <div className="ai-card" key={item.title}>
                  <div className="ai-card-badge">AI Feature</div>
                  <h4>{item.title}</h4>
                  <p>{item.desc}</p>
                </div>
              ))}
            </div>
          </section>

          <section id="commerce" style={{ background: "var(--navy2)" }}>
            <div className="commerce-layout">
              <div>
                <div className="section-tag reveal">E-Commerce & Monetization</div>
                <h2 className="section-title reveal">
                  Sell Courses.
                  <br />
                  <span className="gradient-text">Grow Revenue</span>.
                </h2>
                <p className="section-sub reveal" style={{ marginBottom: "40px" }}>
                  Turn your knowledge into a business. Our commerce-ready LMS supports paid courses, coupons,
                  subscriptions, and full payment gateway integration.
                </p>
                <div className="commerce-features stagger-children">
                  {[
                    {
                      ico: "💳",
                      title: "Payment Gateway Integration",
                      desc: "Supports Razorpay, Stripe, PayPal & more. Secure, PCI-compliant checkout.",
                    },
                    {
                      ico: "🏷️",
                      title: "Coupons & Discounts",
                      desc: "Create promo codes, bulk discounts, time-limited offers and referral programs.",
                    },
                    {
                      ico: "🔄",
                      title: "Refund Management",
                      desc: "Structured refund workflows with approval processes and audit trails.",
                    },
                    {
                      ico: "📦",
                      title: "Course Bundles & Subscriptions",
                      desc: "Package multiple courses, set subscription pricing, or offer tiered access.",
                    },
                    {
                      ico: "📈",
                      title: "Revenue Analytics",
                      desc: "Track GMV, refund rates, coupon usage, and per-course revenue in real time.",
                    },
                  ].map((feature) => (
                    <div className="commerce-feat" key={feature.title}>
                      <div className="commerce-feat-icon">{feature.ico}</div>
                      <div className="commerce-feat-content">
                        <h4>{feature.title}</h4>
                        <p>{feature.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <div className="pricing-mockup reveal-right">
                  <h4>Sample Course Revenue Dashboard</h4>
                  <div className="price-display">$420K</div>
                  <div className="price-note">Monthly Revenue — Demo Account</div>
                  <div className="price-items">
                    {[
                      ["Total Orders", "312"],
                      ["Active Coupons", "8"],
                      ["Avg. Order Value", "$1,346"],
                      ["Refund Rate", "2.1%"],
                      ["Top Course", "React Masterclass"],
                    ].map(([label, value]) => (
                      <div className="price-item" key={label}>
                        <span style={{ color: "var(--muted)" }}>{label}</span>
                        <span>{value}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div style={{ marginTop: "20px" }}>
                  <VisualStoryCard
                    visual={PRODUCT_VISUALS.salesFlows}
                    eyebrow="Monetization Ops"
                    title="Modern dashboards make pricing, packages, and performance easier to act on."
                    body="The same product can support direct sales, enterprise cohorts, subscriptions, and branded training storefronts."
                    className="story-card-compact"
                  />
                </div>
                <div
                  style={{
                    marginTop: "20px",
                    padding: "20px",
                    background: "rgba(79,142,255,0.08)",
                    border: "1px solid rgba(79,142,255,0.2)",
                    borderRadius: "14px",
                  }}
                >
                  <div style={{ fontSize: "0.8rem", color: "var(--blue-light)", fontWeight: "600", marginBottom: "8px" }}>
                    ENTERPRISE READY
                  </div>
                  <p style={{ fontSize: "0.85rem", color: "var(--muted)", lineHeight: "1.6" }}>
                    Multi-tenant commerce isolation — each organization on your LMS gets its own catalog, pricing, and
                    payment flows. Perfect for ed-tech marketplaces.
                  </p>
                </div>
              </div>
            </div>
          </section>

          <section id="reports">
            <div className="section-tag reveal">Analytics & Reporting</div>
            <h2 className="section-title reveal">
              Data that drives
              <br />
              better <span className="gradient-text">learning decisions</span>.
            </h2>
            <p className="section-sub reveal">
              Every interaction — course viewed, assessment taken, lesson completed — is tracked and surfaced in admin
              dashboards so you can act on insights, not guesses.
            </p>
            <div className="reports-highlight-grid">
              {[
                {
                  eyebrow: "Performance Visibility",
                  title: "Make reporting feel operational, not passive.",
                  body: "Surface completion, velocity, revenue, cohort progress, and learner risk in one view so teams can respond faster.",
                },
                {
                  eyebrow: "Executive View",
                  title: "Clean dashboards for decisions.",
                  body: "Leadership gets concise, visual summaries that reduce the time between insight and action.",
                },
                {
                  eyebrow: "Team Reviews",
                  title: "Turn insights into coordinated action.",
                  body: "Share progress context with training, HR, and business stakeholders through a common analytics layer.",
                },
              ].map((item) => (
                <div className="reports-highlight-card reveal" key={item.eyebrow}>
                  <div className="reports-highlight-kicker">{item.eyebrow}</div>
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                </div>
              ))}
            </div>
            <div className="reports-grid stagger-children">
              {[
                { num: "15+", label: "Report Types" },
                { num: "Real-time", label: "Progress Tracking" },
                { num: "Per-user", label: "Activity Insights" },
                { num: "Exportable", label: "Data & Analytics" },
              ].map((report) => (
                <div className="report-card" key={report.label}>
                  <div className="report-num">{report.num}</div>
                  <div className="report-label">{report.label}</div>
                </div>
              ))}
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "24px" }}>
              {[
                {
                  title: "Learning Reports",
                  items: [
                    "Course completion rates",
                    "Lesson-by-lesson progress",
                    "Time-on-task metrics",
                    "Learner activity logs",
                  ],
                },
                {
                  title: "Assessment Reports",
                  items: ["Score distributions", "Per-question analytics", "Pass/fail rates", "Attempt history"],
                },
                {
                  title: "Operational Reports",
                  items: ["Enrollment trends", "Session attendance", "Revenue & commerce data", "User growth metrics"],
                },
              ].map((report) => (
                <div
                  key={report.title}
                  style={{
                    background: "var(--card)",
                    border: "1px solid var(--border)",
                    borderRadius: "16px",
                    padding: "28px 24px",
                  }}
                >
                  <h4 style={{ fontSize: "1rem", fontWeight: "700", marginBottom: "16px" }}>{report.title}</h4>
                  <ul className="feature-list">
                    {report.items.map((item) => (
                      <li key={item}>
                        <span className="check">✓</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          <section id="all-features" style={{ background: "var(--navy2)" }}>
            <div className="section-tag reveal">Complete Platform Suite</div>
            <h2 className="section-title reveal">
              Every Feature Your LMS Needs.
              <br />
              <span className="gradient-text">Custom-Built for You.</span>
            </h2>
            <p className="section-sub reveal">
              When we build your LMS, we don't cut corners. Every feature on this list is deliverable — tailored to
              your brand, your workflow, and your learners.
            </p>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "16px", marginBottom: "40px" }}>
              {[
                { group: "🎯 Engagement", color: "#3b82f6", items: ["Gamification Engine", "Points & Badges", "Leaderboards", "Achievement Rewards", "Course Streaks", "Learner Milestones"] },
                { group: "📱 Mobile", color: "#06b6d4", items: ["Native iOS App", "Native Android App", "Offline Learning", "Push Notifications", "Mobile-Responsive UI", "White-label Mobile App"] },
                { group: "🎥 Live Learning", color: "#7c3aed", items: ["Zoom Integration", "MS Teams Integration", "Google Meet Support", "Virtual Classrooms", "Webinar Scheduling", "Attendance Tracking"] },
                { group: "🔐 Security & SSO", color: "#f59e0b", items: ["Single Sign-On (SSO)", "SAML / OAuth 2.0", "2-Factor Auth", "GDPR Compliance", "Role-based Access", "Data Encryption"] },
                { group: "🔗 Integrations", color: "#10b981", items: ["REST API Access", "Webhooks", "Zapier Support", "HRIS Integration", "CRM Integration", "Salesforce / HubSpot"] },
                { group: "📊 Advanced Analytics", color: "#ec4899", items: ["xAPI / Tin Can", "Learning Record Store", "Skill Gap Analysis", "Predictive Insights", "Custom Report Builder", "Export to CSV/PDF"] },
                { group: "💬 Social Learning", color: "#8b5cf6", items: ["Discussion Forums", "Peer Feedback", "Course Comments", "Q&A Threads", "Group Learning", "Collaborative Projects"] },
                { group: "⚡ Automation", color: "#f97316", items: ["Auto-assign Courses", "Trigger-based Paths", "Enrollment Automation", "Deadline Reminders", "Manager Notifications", "Drip Content Release"] },
                { group: "🌍 Localization", color: "#06b6d4", items: ["Multi-language UI", "AI Content Translation", "RTL Language Support", "Regional Pricing", "Locale-aware Certificates", "Time Zone Management"] },
                { group: "📋 Compliance", color: "#3b82f6", items: ["Compliance Tracking", "Mandatory Course Flows", "Audit Trails", "Expiry & Re-enrollment", "Regulatory Reporting", "e-Signature Support"] },
                { group: "📚 Content", color: "#7c3aed", items: ["Microlearning Modules", "Video Courses", "PDF/Doc Upload", "Assignment Submission", "H5P Interactive Content", "Content Marketplace"] },
                { group: "🏢 Enterprise", color: "#10b981", items: ["White-label Branding", "Custom Domain", "Multi-tenant Isolation", "Dedicated Support", "SLA Guarantee", "On-premise Option"] },
              ].map((group) => (
                <div
                  key={group.group}
                  style={{
                    background: "rgba(255,255,255,0.03)",
                    border: `1px solid ${group.color}22`,
                    borderRadius: "16px",
                    padding: "22px 20px",
                    transition: "transform 0.25s, border-color 0.25s",
                  }}
                  onMouseEnter={(event) => {
                    event.currentTarget.style.transform = "translateY(-4px)";
                    event.currentTarget.style.borderColor = `${group.color}55`;
                  }}
                  onMouseLeave={(event) => {
                    event.currentTarget.style.transform = "";
                    event.currentTarget.style.borderColor = `${group.color}22`;
                  }}
                >
                  <div
                    style={{
                      fontSize: "0.8rem",
                      fontWeight: "700",
                      color: group.color,
                      textTransform: "uppercase",
                      letterSpacing: "0.06em",
                      marginBottom: "14px",
                    }}
                  >
                    {group.group}
                  </div>
                  {group.items.map((item) => (
                    <div
                      key={item}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "8px",
                        fontSize: "0.82rem",
                        color: "#c4d0eb",
                        marginBottom: "7px",
                      }}
                    >
                      <span style={{ color: group.color, fontSize: "0.7rem", fontWeight: "700" }}>✓</span>
                      {item}
                    </div>
                  ))}
                </div>
              ))}
            </div>
            <div
              style={{
                textAlign: "center",
                padding: "28px",
                background: "rgba(79,142,255,0.06)",
                border: "1px solid rgba(79,142,255,0.15)",
                borderRadius: "16px",
              }}
            >
              <p style={{ color: "var(--muted)", fontSize: "0.95rem", marginBottom: "16px" }}>
                Not sure which features you need? Our LMS consultants will map the right feature set to your specific
                use case — free of charge.
              </p>
              <button
                className="nav-cta"
                style={{ padding: "12px 32px", fontSize: "0.95rem" }}
                onClick={() => scrollToSection("contact")}
              >
                📋 Get a Custom Feature Proposal
              </button>
            </div>
          </section>

          <section id="comparison">
            <div className="section-tag reveal">Why Choose Us</div>
            <h2 className="section-title reveal">
              How We Compare
              <br />
              to <span className="gradient-text">Off-the-Shelf Platforms</span>
            </h2>
            <p className="section-sub reveal">
              Generic SaaS LMS tools lock you into their roadmap and per-user pricing. We build your platform — you own
              it, brand it, and control it.
            </p>
            <ComparisonTable />
          </section>

          <div className="cta-strip">
            <h2>Ready to launch your LMS?</h2>
            <p>
              We deploy white-label LMS platforms in weeks — not months. Custom-built for your brand, users, and
              workflow.
            </p>
            <div className="cta-btns">
              <button className="btn-white" onClick={() => scrollToSection("contact")}>
                📞 Talk to an Expert
              </button>
              <button className="btn-outline-white" onClick={() => scrollToSection("hero-form")}>
                📋 Request Free Demo
              </button>
            </div>
          </div>

          <section className="form2-section" id="contact">
            <div className="form2-layout">
              <div className="form2-left">
                <div className="section-tag">Get In Touch</div>
                <h2>
                  Let's build your
                  <br />
                  <span
                    style={{
                      background: "var(--gradient2)",
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                      backgroundClip: "text",
                    }}
                  >
                    LMS together.
                  </span>
                </h2>
                <p>
                  Whether you're an ed-tech startup, a corporate L&D team, or a training company — we'll design,
                  develop and deploy your custom LMS with all the features you need.
                </p>

                <div className="contact-row">
                  <div className="contact-icon">🌐</div>
                  <div>
                    <div className="contact-label">Website</div>
                    <div className="contact-val">digiflex.ai</div>
                  </div>
                </div>
                <div className="contact-row">
                  <div className="contact-icon">📧</div>
                  <div>
                    <div className="contact-label">Email Us</div>
                    <div className="contact-val">info@digiflex.ai</div>
                  </div>
                </div>
                <div className="contact-row">
                  <div className="contact-icon">📱</div>
                  <div>
                    <div className="contact-label">WhatsApp / Call</div>
                    <div className="contact-val">+91 9406544278</div>
                  </div>
                </div>

                <div
                  style={{
                    marginTop: "32px",
                    padding: "24px",
                    background: "rgba(79,142,255,0.08)",
                    border: "1px solid rgba(79,142,255,0.2)",
                    borderRadius: "16px",
                  }}
                >
                  <div
                    style={{
                      fontSize: "0.8rem",
                      color: "var(--blue-light)",
                      fontWeight: "700",
                      marginBottom: "12px",
                      textTransform: "uppercase",
                      letterSpacing: "0.05em",
                    }}
                  >
                    Why Choose Digiflex.ai?
                  </div>
                  {[
                    "Proven LMS already live in production",
                    "Reusable components = faster delivery",
                    "Multi-tenant SaaS architecture expertise",
                    "End-to-end — design, dev, deploy & support",
                    "AI integration capability built-in",
                  ].map((reason) => (
                    <div
                      key={reason}
                      style={{ display: "flex", gap: "10px", fontSize: "0.88rem", color: "#c4d0eb", marginBottom: "8px" }}
                    >
                      <span style={{ color: "var(--cyan)" }}>✓</span>
                      {reason}
                    </div>
                  ))}
                </div>
              </div>

              <div className="form2-card">
                <h3>Send us an Enquiry</h3>
                <p>Fill in the form and our LMS consultant will reach out to discuss your project.</p>
                <DetailedForm />
              </div>
            </div>
          </section>

          <footer>
            <div className="footer-layout">
              <div className="footer-brand-block">
                <div className="footer-wordmark">
                  DIGIFLEX<span className="accent">.ai</span>
                </div>
                <p className="footer-brand-copy">
                  Empowering businesses with cutting-edge AI solutions for a smarter tomorrow.
                </p>
                <div className="footer-socials">
                  {[
                    { kind: "instagram", href: "#" },
                    { kind: "facebook", href: "#" },
                    { kind: "x", href: "#" },
                    { kind: "linkedin", href: "#" },
                    { kind: "whatsapp", href: "#" },
                    { kind: "youtube", href: "#" },
                    { kind: "pinterest", href: "#" },
                    { kind: "medium", href: "#" },
                  ].map((social) => (
                    <a key={social.kind} href={social.href} className="footer-social" aria-label={social.kind}>
                      <SocialIcon kind={social.kind} />
                    </a>
                  ))}
                </div>
              </div>

              <div className="footer-offices-wrap">
                <div className="footer-offices-title">Global Offices</div>
                <div className="footer-offices-grid">
                  {footerOffices.map((office) => (
                    <div key={office.city} className={`office-card ${office.featured ? "featured" : ""}`}>
                      <div className="office-city">
                        <span className="office-flag">{office.flag}</span>
                        <span>{office.city}</span>
                      </div>
                      <div className="office-address">
                        {office.address.map((line) => (
                          <div key={line}>{line}</div>
                        ))}
                      </div>
                      <div className="office-divider" />
                      <a href={office.href} className="office-phone">
                        <PhoneIcon />
                        <span>{office.phone}</span>
                      </a>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="footer-divider" />

            <div className="footer-links-row">
              <div className="footer-resource-block">
                <div className="footer-resource-title">Resources</div>
                <div className="footer-resource-links">
                  {footerResources.map((link) => (
                    <a key={link.label} href={link.href}>
                      {link.label}
                    </a>
                  ))}
                </div>
              </div>

              <div className="footer-contact-strip">
                {footerContacts.map((item) => (
                  <a key={item.label} href={item.href} className="footer-contact-item">
                    {item.type === "phone" ? <PhoneIcon /> : <MailIcon />}
                    <span>{item.label}</span>
                  </a>
                ))}
              </div>
            </div>

            <div className="footer-bottom">
              <span>2026 Digiflex. All rights reserved</span>
              <div className="footer-legal">
                <a href="#">Privacy Policy</a>
                <span className="dot" />
                <a href="#">Terms of Service</a>
              </div>
            </div>
          </footer>

          <div className={`tweak-panel ${tweakVisible ? "visible" : ""}`}>
            <h4>Tweaks</h4>
            <div className="tweak-row">
              <label>CTA Button Text</label>
              <input
                type="text"
                value={tweaks.ctaText}
                onChange={(event) => updateTweak("ctaText", event.target.value)}
              />
            </div>
            <div className="tweak-row">
              <label>Accent Color</label>
              <select value={tweaks.accentColor} onChange={(event) => updateTweak("accentColor", event.target.value)}>
                <option value="#4f8eff">Electric Blue</option>
                <option value="#7c3aed">Violet</option>
                <option value="#06b6d4">Cyan</option>
                <option value="#10b981">Emerald</option>
              </select>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
