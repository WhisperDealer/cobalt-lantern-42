# BlightVeil Design & Branding System

> **Official Brand, Visual Identity & UI Design Guidelines**  
> *Theme: Pure Dark Mode Exclusive*

---

## 1. Brand Essence & Philosophy

**BlightVeil** is an elite, disciplined organization forged around excellence, dominance, and tactical superiority. The visual identity embodies precision, high-tech minimalism, celestial authority, and the void.

### The Sigil
The BlightVeil emblem consists of two unified geometries:
1. **The Radiant Corona (The Solar Crown)**: An 8-pointed radiant sun/star symbolizing vigilance, mastery, and command.
2. **The Inverted Crescent Blade (The Veil)**: A sharp, downward-tapering triangular chevron with a concave crest that cradles the corona, representing tactical defense, cutting precision, and unyielding armor.

The core brand color is **BlightVeil Crimson** (`#9B1B3B` / `rgb(155, 27, 59)`), evoking blood, honor, and celestial power against an absolute void background.

---

## 2. Color Palette & Semantic Tokens (Pure Dark Mode)

The entire website and application ecosystem operates **exclusively in Dark Mode**. All light mode fallbacks and toggles are eliminated in favor of a deep, high-contrast obsidian aesthetic with crimson ambient illumination.

### Core Brand Colors
| Token Name | Hex Code | RGB | Usage |
| :--- | :--- | :--- | :--- |
| `--brand-crimson` | `#9B1B3B` | `rgb(155, 27, 59)` | Official Sigil Color, Primary Brand Identity |
| `--brand-crimson-vivid` | `#B8224C` | `rgb(184, 34, 76)` | Primary buttons, active tabs, glowing borders |
| `--brand-crimson-hover` | `#D92E5B` | `rgb(217, 46, 91)` | Hover states, focus rings, callout badges |
| `--brand-crimson-glow` | `rgba(155, 27, 59, 0.25)` | - | Ambient card backdrops, box shadows, halos |

### Dark Void & Surface Hierarchy
| Token Name | Hex Code | Purpose |
| :--- | :--- | :--- |
| `--bg-void` | `#08090C` | Deepest root background / page body |
| `--bg-surface` | `#0E1017` | Standard container / card background |
| `--bg-surface-elevated` | `#151822` | Hovered cards, modal dialogs, secondary inputs |
| `--bg-surface-active` | `#1C202E` | Active selection, pressed buttons, key display boxes |

### Borders & Subtle Accents
| Token Name | Hex Code / RGBA | Purpose |
| :--- | :--- | :--- |
| `--border-subtle` | `#1F232F` | Default card boundaries, section dividers |
| `--border-strong` | `#2D3344` | Input outlines, active headers |
| `--border-crimson` | `rgba(155, 27, 59, 0.45)` | Brand card borders, focused fields |
| `--border-crimson-bright`| `#B8224C` | Active interactive elements, focused inputs |

### Typography Inks
| Token Name | Hex Code | Purpose |
| :--- | :--- | :--- |
| `--text-primary` | `#F3F4F6` | High-contrast headers, critical labels |
| `--text-secondary` | `#9CA3AF` | Subtitles, descriptions, body text |
| `--text-subtle` | `#596173` | Metadata, timestamps, helper text |
| `--text-brand` | `#FB7185` | Highlighted keywords, links, glowing labels |

### Status Accents
| Status | Accent | Background Tint | Border |
| :--- | :--- | :--- | :--- |
| **Success** | `#10B981` (Emerald) | `rgba(16, 185, 129, 0.12)` | `rgba(16, 185, 129, 0.35)` |
| **Warning** | `#F59E0B` (Amber) | `rgba(245, 158, 11, 0.12)` | `rgba(245, 158, 11, 0.35)` |
| **Danger** | `#EF4444` (Ruby) | `rgba(239, 68, 68, 0.12)` | `rgba(239, 68, 68, 0.35)` |
| **Info / TS3** | `#38BDF8` (Sky) | `rgba(56, 189, 248, 0.12)` | `rgba(56, 189, 248, 0.35)` |

---

## 3. Typography Rules

1. **Brand Wordmarks & Primary Headings (`h1`, `h2`, `h3`)**:
   - **Font Family**: `'Rajdhani', sans-serif`
   - **Weights**: `700` (Bold)
   - **Letter Spacing**: `0.02em` to `0.04em` (open tracking to prevent glyph collision on condensed letterforms).
2. **Body & User Interface**:
   - **Font Family**: `'Barlow', sans-serif`
   - **Weights**: `400` (Regular), `600` (Semi-Bold)
   - **Line Height**: `1.5` to `1.65` for optimal dark-mode legibility.
3. **Code, Keys & System Identifiers**:
   - **Font Family**: `'Share Tech Mono', monospace`
   - **Weights**: `400` (Regular)
   - **Letter Spacing**: `0.02em` to `0.04em`

---

## 4. UI Component Architecture

### The Ambient Void Effect
Every page features a subtle crimson atmospheric gradient at the top:
```css
body {
  background-color: var(--bg-void);
  background-image: radial-gradient(circle at 50% -20%, rgba(155, 27, 59, 0.22), transparent 60%);
  background-attachment: fixed;
  color: var(--text-primary);
  font-family: 'Barlow', sans-serif;
}
```

### Cards (`.section-card`, `.login-card`)
- Solid dark foundation (`#0E1017`) with a sleek 1px border (`#1F232F`).
- Soft multi-layered crimson depth shadow:
  `box-shadow: 0 4px 24px rgba(0, 0, 0, 0.6), 0 0 40px rgba(155, 27, 59, 0.06);`
- Smooth border transition to crimson glow on hover.

### Buttons (`.btn-accent`, `.btn-submit`, `.btn-ghost`)
- **Primary Brand Button**:
  - Gradient background: `linear-gradient(135deg, #9B1B3B 0%, #B8224C 100%)`
- **Ghost Button**:
  - Background: `rgba(255, 255, 255, 0.03)`
  - Border: `1px solid var(--border-subtle)`
  - Hover: `rgba(155, 27, 59, 0.12)` with crimson border.

### Top Page Header & Subpage Return (`.page-header`, `.btn-bv-ghost`)
Every user-facing subpage (excluding the root hub `/user/index/`) features the standard page header with its title, optional subtitle. **Do NOT insert a separate BlightVeil brand/logo header bar across subpages.**

```html
<div class="page-header">
  <div>
    <h1>Active Sessions</h1>
    <p>Manage and terminate active login sessions across all your devices</p>
  </div>
</div>
```

- **`.page-header`**: Flexbox header container with `display: flex; align-items: center; justify-content: space-between; gap: 16px; margin-bottom: 32px; flex-wrap: wrap;`.
- **Title & Subtitle**: `h1` styled with `'Rajdhani', sans-serif`, `font-weight: 700; font-size: 1.75rem; letter-spacing: 0.02em; margin: 0 0 4px;`. Subtext paragraph with `color: var(--text-secondary); font-size: 0.9rem; margin: 0;`.
- **`.btn-bv-ghost`**: Subtle dark ghost button positioned on the right (`background: rgba(255, 255, 255, 0.03); border: 1px solid var(--border-subtle); border-radius: var(--radius-sm); font-size: 0.88rem; font-weight: 500;`). Transitions to crimson glow (`rgba(155, 27, 59, 0.12)`) and light text on hover.

### Badges & Tags (`.badge-tag`, `.badge-app`, etc.)
Status tags and metadata chips embody military-grade precision:
- **Geometry**: Crisp rectangular corners with `border-radius: 4px;`. Rounded pill shapes (`border-radius: 50rem`) are **strictly prohibited**.
- **Typography**: `font-size: 0.72rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em; padding: 3px 8px; line-height: 1.3;`.
- **Contrast & Tints**: Semi-transparent dark tinted background with a 1px tinted border and vivid, legible text:
  - **Brand / Custom**: `background: rgba(184, 34, 76, 0.15); border: 1px solid var(--border-crimson); color: var(--text-brand);`
  - **Editable / Hyperlinkable (Success)**: `background: rgba(16, 185, 129, 0.12); border: 1px solid rgba(16, 185, 129, 0.3); color: #10B981;`
  - **Temporary / Warning**: `background: rgba(245, 158, 11, 0.12); border: 1px solid rgba(245, 158, 11, 0.3); color: #F59E0B;`
  - **Readonly / Private**: `background: rgba(156, 163, 175, 0.12); border: 1px solid rgba(156, 163, 175, 0.25); color: #9CA3AF;`
  - **Danger / Auto-Delete**: `background: rgba(239, 68, 68, 0.12); border: 1px solid rgba(239, 68, 68, 0.3); color: #EF4444;`
  - **App / Category**: `background: var(--bg-surface-elevated); border: 1px solid var(--border-subtle); color: var(--text-secondary);`

---

## 5. Official Brand Assets & Logo Icon Usage

Official brand icons and logos are located in `app/org/static/image/org/`:
- **`logo.svg`**: Official vector sigil / primary logo used across templates.
- **`android-chrome-192x192.png`**: High-resolution PNG icon fallback.
- **`android-chrome-512x512.png`**: High-impact emblem PNG fallback.
- **`apple-touch-icon.png`**: Mobile home screen icon.
- **`favicon-32x32.png` / `favicon-16x16.png`**: Browser tab favicons.
- **`bv-org-logo.png`**: Full resolution brand artwork / OpenGraph image.

### Standard Template Usage
```html
{% load static %}

<!-- Wordmark / Header Icon -->
<a href="{% url 'unifieduser:index' %}" class="brand-wordmark">
  <img src="{% static 'image/org/logo.svg' %}" alt="BlightVeil Sigil" class="brand-logo-img">
  <span>BLIGHTVEIL</span>
</a>

<!-- Hero / Large Gate Emblem -->
<img src="{% static 'image/org/logo.svg' %}" alt="BlightVeil Sigil" class="login-gate-logo">
```

---

## 6. Implementation Mandate

1. **No Theme Toggle**: The UI strictly delivers a dark theme; light mode options and JS toggles are eliminated.
2. **Atmospheric Dark Visuals**: Surfaces use `#08090C` and `#0E1017` with `#9B1B3B` accents.
3. **Modern Interaction**: Hover micro-animations, copy feedback, pulsing status beacons, and high contrast typography are standard across all templates.
5. **Badge & Tag Aesthetics (Crisp 4px Rectangular Only)**:
   - All badges and tags must use crisp 4px rectangular corners (`border-radius: 4px;`) with uppercase tracking and high contrast semantic tinting.
   - Pill-shaped badges (`rounded-pill` or `border-radius: 50rem`) are strictly prohibited.
6. **Third-Party Component Isolation (e.g. Select2)**:
   - Custom CSS for third-party widgets must reside in dedicated, isolated static files (e.g. `select2-dark.css`) loaded only on the specific templates that require them.
   - All third-party override styles must be strictly scoped to dedicated container classes (e.g. `.select2-container--bootstrap-5`) and NEVER injected into global settings (like `settings.SELECT2_CSS`) or global templates where they could pollute Django Admin or unrelated pages.
