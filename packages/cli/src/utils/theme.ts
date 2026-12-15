import { componentCss } from './styles';
import designDefaults from './design-defaults.json';

export type BaseColor = 'doks' | 'zinc' | 'slate' | 'stone' | 'gray' | 'neutral';
export type AccentColor = 'doks' | 'ghost' | 'zinc' | 'indigo' | 'violet' | 'blue' | 'emerald' | 'rose' | 'orange';
export type Radius = '0' | '0.25rem' | '0.5rem' | '0.625rem' | '0.75rem' | '1rem' | '9999px';

export interface ThemeConfig {
  style: 'tailwind' | 'css';
  baseColor: BaseColor;
  accentColor: AccentColor;
  radius: Radius;
}

interface ColorTokens {
  background: string;
  foreground: string;
  card: string;
  cardForeground: string;
  popover: string;
  popoverForeground: string;
  secondary: string;
  secondaryForeground: string;
  muted: string;
  mutedForeground: string;
  accent: string;
  accentForeground: string;
  destructive: string;
  destructiveForeground: string;
  border: string;
  input: string;
  ring: string;
}

export const BASE_PALETTES: Record<BaseColor, { light: ColorTokens; dark: ColorTokens }> = {
  doks: {
    light: {
      background: '#f6f4f0',
      foreground: '#0a0a0a',
      card: '#ffffff',
      cardForeground: '#0a0a0a',
      popover: '#ffffff',
      popoverForeground: '#0a0a0a',
      secondary: '#f5f5f5',
      secondaryForeground: '#171717',
      muted: '#f5f5f5',
      mutedForeground: '#68645f',
      accent: '#f5f5f5',
      accentForeground: '#171717',
      destructive: '#b91c1c',
      destructiveForeground: '#ffffff',
      border: '#e5e5e5',
      input: '#aaa6a0',
      ring: '#68645f'
    },
    dark: {
      background: '#171614',
      foreground: '#fafafa',
      card: '#22211e',
      cardForeground: '#fafafa',
      popover: '#22211e',
      popoverForeground: '#fafafa',
      secondary: '#333333',
      secondaryForeground: '#fafafa',
      muted: '#333333',
      mutedForeground: '#b4afa8',
      accent: '#333333',
      accentForeground: '#fafafa',
      destructive: '#fca5a5',
      destructiveForeground: '#450a0a',
      border: '#393835',
      input: '#77736d',
      ring: '#b4afa8'
    }
  },
  zinc: {
    light: {
      background: '#ffffff',
      foreground: '#09090b',
      card: '#ffffff',
      cardForeground: '#09090b',
      popover: '#ffffff',
      popoverForeground: '#09090b',
      secondary: '#f4f4f5',
      secondaryForeground: '#18181b',
      muted: '#f4f4f5',
      mutedForeground: '#71717a',
      accent: '#f4f4f5',
      accentForeground: '#18181b',
      destructive: '#dc2626',
      destructiveForeground: '#ffffff',
      border: '#e4e4e7',
      input: '#e4e4e7',
      ring: '#18181b'
    },
    dark: {
      background: '#09090b',
      foreground: '#fafafa',
      card: '#09090b',
      cardForeground: '#fafafa',
      popover: '#09090b',
      popoverForeground: '#fafafa',
      secondary: '#27272a',
      secondaryForeground: '#fafafa',
      muted: '#27272a',
      mutedForeground: '#a1a1aa',
      accent: '#27272a',
      accentForeground: '#fafafa',
      destructive: '#f87171',
      destructiveForeground: '#450a0a',
      border: '#27272a',
      input: '#27272a',
      ring: '#d4d4d8'
    }
  },
  slate: {
    light: {
      background: '#ffffff',
      foreground: '#020817',
      card: '#ffffff',
      cardForeground: '#020817',
      popover: '#ffffff',
      popoverForeground: '#020817',
      secondary: '#f1f5f9',
      secondaryForeground: '#0f172a',
      muted: '#f1f5f9',
      mutedForeground: '#64748b',
      accent: '#f1f5f9',
      accentForeground: '#0f172a',
      destructive: '#dc2626',
      destructiveForeground: '#ffffff',
      border: '#e2e8f0',
      input: '#e2e8f0',
      ring: '#0f172a'
    },
    dark: {
      background: '#020817',
      foreground: '#f8fafc',
      card: '#020817',
      cardForeground: '#f8fafc',
      popover: '#020817',
      popoverForeground: '#f8fafc',
      secondary: '#1e293b',
      secondaryForeground: '#f8fafc',
      muted: '#1e293b',
      mutedForeground: '#94a3b8',
      accent: '#1e293b',
      accentForeground: '#f8fafc',
      destructive: '#f87171',
      destructiveForeground: '#450a0a',
      border: '#1e293b',
      input: '#1e293b',
      ring: '#cbd5e1'
    }
  },
  stone: {
    light: {
      background: '#ffffff',
      foreground: '#0c0a09',
      card: '#ffffff',
      cardForeground: '#0c0a09',
      popover: '#ffffff',
      popoverForeground: '#0c0a09',
      secondary: '#f5f5f4',
      secondaryForeground: '#1c1917',
      muted: '#f5f5f4',
      mutedForeground: '#78716c',
      accent: '#f5f5f4',
      accentForeground: '#1c1917',
      destructive: '#dc2626',
      destructiveForeground: '#ffffff',
      border: '#e7e5e4',
      input: '#e7e5e4',
      ring: '#1c1917'
    },
    dark: {
      background: '#0c0a09',
      foreground: '#fafaf9',
      card: '#0c0a09',
      cardForeground: '#fafaf9',
      popover: '#0c0a09',
      popoverForeground: '#fafaf9',
      secondary: '#292524',
      secondaryForeground: '#fafaf9',
      muted: '#292524',
      mutedForeground: '#a8a29e',
      accent: '#292524',
      accentForeground: '#fafaf9',
      destructive: '#f87171',
      destructiveForeground: '#450a0a',
      border: '#292524',
      input: '#292524',
      ring: '#d6d3d1'
    }
  },
  gray: {
    light: {
      background: '#ffffff',
      foreground: '#111827',
      card: '#ffffff',
      cardForeground: '#111827',
      popover: '#ffffff',
      popoverForeground: '#111827',
      secondary: '#f3f4f6',
      secondaryForeground: '#1f2937',
      muted: '#f3f4f6',
      mutedForeground: '#6b7280',
      accent: '#f3f4f6',
      accentForeground: '#1f2937',
      destructive: '#dc2626',
      destructiveForeground: '#ffffff',
      border: '#e5e7eb',
      input: '#e5e7eb',
      ring: '#1f2937'
    },
    dark: {
      background: '#030712',
      foreground: '#f9fafb',
      card: '#030712',
      cardForeground: '#f9fafb',
      popover: '#030712',
      popoverForeground: '#f9fafb',
      secondary: '#1f2937',
      secondaryForeground: '#f9fafb',
      muted: '#1f2937',
      mutedForeground: '#9ca3af',
      accent: '#1f2937',
      accentForeground: '#f9fafb',
      destructive: '#f87171',
      destructiveForeground: '#450a0a',
      border: '#1f2937',
      input: '#1f2937',
      ring: '#d1d5db'
    }
  },
  neutral: {
    light: {
      background: '#ffffff',
      foreground: '#0a0a0a',
      card: '#ffffff',
      cardForeground: '#0a0a0a',
      popover: '#ffffff',
      popoverForeground: '#0a0a0a',
      secondary: '#f5f5f5',
      secondaryForeground: '#171717',
      muted: '#f5f5f5',
      mutedForeground: '#737373',
      accent: '#f5f5f5',
      accentForeground: '#171717',
      destructive: '#dc2626',
      destructiveForeground: '#ffffff',
      border: '#e5e5e5',
      input: '#e5e5e5',
      ring: '#171717'
    },
    dark: {
      background: '#0a0a0a',
      foreground: '#fafafa',
      card: '#0a0a0a',
      cardForeground: '#fafafa',
      popover: '#0a0a0a',
      popoverForeground: '#fafafa',
      secondary: '#262626',
      secondaryForeground: '#fafafa',
      muted: '#262626',
      mutedForeground: '#a3a3a3',
      accent: '#262626',
      accentForeground: '#fafafa',
      destructive: '#f87171',
      destructiveForeground: '#450a0a',
      border: '#262626',
      input: '#262626',
      ring: '#d4d4d4'
    }
  }
};

export const ACCENT_COLORS: Record<
  AccentColor,
  { light: { primary: string; primaryForeground: string; ring?: string }; dark: { primary: string; primaryForeground: string; ring?: string } }
> = {
  doks: {
    light: { primary: '#171717', primaryForeground: '#fafafa' },
    dark: { primary: '#ededed', primaryForeground: '#171717' }
  },
  ghost: {
    light: {
      primary: 'var(--ghost-accent-color, #385bc6)',
      primaryForeground: '#ffffff',
      ring: 'var(--ghost-accent-color, #385bc6)'
    },
    dark: {
      primary: 'var(--ghost-accent-color, #385bc6)',
      primaryForeground: '#ffffff',
      ring: 'var(--ghost-accent-color, #385bc6)'
    }
  },
  zinc: {
    light: { primary: '#18181b', primaryForeground: '#fafafa', ring: '#18181b' },
    dark: { primary: '#fafafa', primaryForeground: '#18181b', ring: '#d4d4d8' }
  },
  indigo: {
    light: { primary: '#4f46e5', primaryForeground: '#ffffff', ring: '#4f46e5' },
    dark: { primary: '#818cf8', primaryForeground: '#1e1b4b', ring: '#818cf8' }
  },
  violet: {
    light: { primary: '#7c3aed', primaryForeground: '#ffffff', ring: '#7c3aed' },
    dark: { primary: '#a78bfa', primaryForeground: '#1e1b4b', ring: '#a78bfa' }
  },
  blue: {
    light: { primary: '#2563eb', primaryForeground: '#ffffff', ring: '#2563eb' },
    dark: { primary: '#60a5fa', primaryForeground: '#0f172a', ring: '#60a5fa' }
  },
  emerald: {
    light: { primary: '#047857', primaryForeground: '#ffffff', ring: '#047857' },
    dark: { primary: '#34d399', primaryForeground: '#022c22', ring: '#34d399' }
  },
  rose: {
    light: { primary: '#be123c', primaryForeground: '#ffffff', ring: '#be123c' },
    dark: { primary: '#fb7185', primaryForeground: '#4c0519', ring: '#fb7185' }
  },
  orange: {
    light: { primary: '#c2410c', primaryForeground: '#ffffff', ring: '#c2410c' },
    dark: { primary: '#fb923c', primaryForeground: '#431407', ring: '#fb923c' }
  }
};

export function generateThemeCss(config: ThemeConfig): string {
  const base = BASE_PALETTES[config.baseColor] || BASE_PALETTES.zinc;
  const accent = ACCENT_COLORS[config.accentColor] || ACCENT_COLORS.ghost;
  const radius = config.radius || '0.5rem';
  const followsGhost = config.accentColor === 'ghost' || !ACCENT_COLORS[config.accentColor];
  const darkTokens = `
  color-scheme: dark;
  --background: ${base.dark.background};
  --foreground: ${base.dark.foreground};
  --card: ${base.dark.card};
  --card-foreground: ${base.dark.cardForeground};
  --popover: ${base.dark.popover};
  --popover-foreground: ${base.dark.popoverForeground};
  --primary: ${accent.dark.primary};
  --primary-foreground: ${accent.dark.primaryForeground};
  --secondary: ${base.dark.secondary};
  --secondary-foreground: ${base.dark.secondaryForeground};
  --muted: ${base.dark.muted};
  --muted-foreground: ${base.dark.mutedForeground};
  --accent: ${base.dark.accent};
  --accent-foreground: ${base.dark.accentForeground};
  --destructive: ${base.dark.destructive};
  --destructive-foreground: ${base.dark.destructiveForeground};
  --success: #4ade80;
  --success-foreground: #052e16;
  --border: ${base.dark.border};
  --input: ${base.dark.input};
  --ring: ${accent.dark.ring || base.dark.ring};`;

  const css = `/*
  ghostcn Design Tokens & Theming System
  Base: ${config.baseColor} | Accent: ${config.accentColor} | Radius: ${radius} | System: ${config.style}
*/

:root {
  color-scheme: light;
  --background: ${base.light.background};
  --foreground: ${base.light.foreground};
  --card: ${base.light.card};
  --card-foreground: ${base.light.cardForeground};
  --popover: ${base.light.popover};
  --popover-foreground: ${base.light.popoverForeground};
  --primary: ${accent.light.primary};
  --primary-foreground: ${accent.light.primaryForeground};
  --secondary: ${base.light.secondary};
  --secondary-foreground: ${base.light.secondaryForeground};
  --muted: ${base.light.muted};
  --muted-foreground: ${base.light.mutedForeground};
  --accent: ${base.light.accent};
  --accent-foreground: ${base.light.accentForeground};
  --destructive: ${base.light.destructive};
  --destructive-foreground: ${base.light.destructiveForeground};
  --success: #15803d;
  --success-foreground: #ffffff;
  --border: ${base.light.border};
  --input: ${base.light.input};
  --ring: ${accent.light.ring || base.light.ring};
  --radius: ${radius};
${Object.entries(designDefaults).map(([name, value]) => `  --ghcn-${name}: ${value};`).join('\n')}

  /* Ghost Native Compatibility Fallbacks */
  --ghost-card-bg: var(--card);
  --ghost-border: var(--border);
  --ghost-heading-color: var(--foreground);
  --ghost-text-muted: var(--muted-foreground);
}

.dark, .dark-mode, [data-theme="dark"] {${darkTokens}
}

/* Casper and other Ghost themes use .auto-color for OS-level dark mode. */
@media (prefers-color-scheme: dark) {
  .auto-color {${darkTokens}
  }
}

/* A control uses the raw fill. A link needs contrast against the page.
   XYZ's Y channel is relative luminance. Scale toward black on light
   backgrounds and mix toward D65 white on dark ones only when necessary. */
:root, .dark, .dark-mode, [data-theme="dark"], .auto-color {
  --ghcn-membership-accent: var(--primary);
  --ghcn-membership-foreground: var(--primary-foreground);
  --ghcn-highlight: var(--ghcn-secondary-accent, var(--primary));
  --ghcn-link: var(--foreground);
  --ghcn-mark: var(--ghcn-highlight);
  --ghcn-tint: color-mix(in srgb, var(--ghcn-highlight) 8%, var(--background));
  ${followsGhost ? '--accent: var(--ghcn-tint); --accent-foreground: var(--foreground); --ring: var(--ghcn-link);' : ''}
}
:root[data-ghcn-secondary="Vermilion"] { --ghcn-secondary-accent: #e4512d; }
:root[data-ghcn-secondary="Forest"] { --ghcn-secondary-accent: #16755a; }
:root[data-ghcn-secondary="Indigo"] { --ghcn-secondary-accent: #5a48dd; }
:root[data-ghcn-secondary="Monochrome"] { --ghcn-secondary-accent: var(--foreground); }
@supports (color: light-dark(black, white)) {
  :root, .dark, .dark-mode, [data-theme="dark"], .auto-color {
    --ghcn-link: light-dark(color-mix(in srgb, var(--ghcn-highlight) 35%, black), color-mix(in srgb, var(--ghcn-highlight) 37%, white));
    --ghcn-mark: var(--ghcn-link);
  }
}
@supports (color: light-dark(color(from red xyz-d65 x y z), white)) {
  :root, .dark, .dark-mode, [data-theme="dark"], .auto-color {
    --ghcn-shade: min(1, .114 / max(.0001, y));
    --ghcn-lift: min(1, .57 / max(.0001, 1 - y));
    --ghcn-link-light: color(from var(--ghcn-highlight) xyz-d65 calc(x * var(--ghcn-shade)) calc(min(y, .114)) calc(z * var(--ghcn-shade)));
    --ghcn-link-dark: color(from var(--ghcn-highlight) xyz-d65 calc(.95047 + (x - .95047) * var(--ghcn-lift)) calc(max(y, .43)) calc(1.08883 + (z - 1.08883) * var(--ghcn-lift)));
    --ghcn-link: light-dark(var(--ghcn-link-light), var(--ghcn-link-dark));
    --ghcn-mark: var(--ghcn-link);
    /* At Y=0.17913 black and white have equal contrast. */
    --ghcn-ink-level: clamp(0, (.17913 - y) * 1000000, 1);
    ${followsGhost ? '--primary-foreground: color(from var(--primary) xyz-d65 calc(.95047 * var(--ghcn-ink-level)) calc(var(--ghcn-ink-level)) calc(1.08883 * var(--ghcn-ink-level)));' : ''}
    --ghcn-membership-foreground: color(from var(--ghcn-membership-accent) xyz-d65 calc(.95047 * var(--ghcn-ink-level)) calc(var(--ghcn-ink-level)) calc(1.08883 * var(--ghcn-ink-level)));
  }
}
@supports (color: contrast-color(red)) {
  :root, .dark, .dark-mode, [data-theme="dark"], .auto-color {
    ${followsGhost ? '--primary-foreground: contrast-color(var(--primary));' : ''}
    --ghcn-membership-foreground: contrast-color(var(--ghcn-membership-accent));
  }
}

/* Theme signup controls follow the selected primary unless explicitly overridden. */
:where(.gh-newsletter-btn, .ghcn-subscribe-bar__button, .ghcn-sticky-sub__btn,
       .ghcn-button[data-portal^="signup"], .ghcn-button[data-portal="account/plans"],
       .ghcn-account-card__btn--primary):not(.ghcn-button--outline) {
  --primary: var(--ghcn-membership-accent);
  --primary-foreground: var(--ghcn-membership-foreground);
}

/* Semantic fallbacks; Tailwind utilities can override these defaults. */
.bg-background { background-color: var(--background); }
.text-foreground { color: var(--foreground); }
.bg-card { background-color: var(--card); }
.text-card-foreground { color: var(--card-foreground); }
.bg-popover { background-color: var(--popover); }
.text-popover-foreground { color: var(--popover-foreground); }
.bg-primary { background-color: var(--primary); }
.text-primary-foreground { color: var(--primary-foreground); }
.bg-secondary { background-color: var(--secondary); }
.text-secondary-foreground { color: var(--secondary-foreground); }
.bg-muted { background-color: var(--muted); }
.text-muted-foreground { color: var(--muted-foreground); }
.bg-accent { background-color: var(--accent); }
.text-accent-foreground { color: var(--accent-foreground); }
.border-border { border-color: var(--border); }
.border-input { border-color: var(--input); }
.rounded-ghostcn { border-radius: var(--radius); }

/* Shared primitives used by ghostcn components. */
.ghcn-container {
  box-sizing: border-box;
  width: min(100% - 32px, var(--ghcn-container-width, 1152px));
  margin-inline: auto;
}
.ghcn-button,
.ghcn-icon-button {
  box-sizing: border-box;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--ghcn-control-gap);
  min-height: var(--ghcn-control-height);
  border: 1px solid transparent;
  border-radius: var(--ghcn-radius-button, var(--ghcn-control-radius));
  padding: var(--ghcn-control-padding);
  color: var(--primary-foreground);
  background: var(--primary);
  font: inherit;
  font-size: var(--ghcn-text-small);
  font-weight: var(--ghcn-weight-semibold, 600);
  line-height: 1.25;
  text-decoration: none;
  font-variant-numeric: tabular-nums;
  touch-action: manipulation;
  cursor: pointer;
  transition: opacity var(--ghcn-release), background-color var(--ghcn-release), border-color var(--ghcn-release), box-shadow var(--ghcn-release), translate var(--ghcn-release) var(--ghcn-ease-out);
}
@media (hover:hover) and (pointer:fine) {
  :is(.ghcn-button,.ghcn-icon-button):hover:not(:disabled,[aria-disabled="true"]) { opacity:.9; }
}
:is(.ghcn-button,.ghcn-icon-button):is(:disabled,[aria-disabled="true"]) { opacity:.6; cursor:not-allowed; }
@media (prefers-reduced-motion:no-preference) {
  :is(.ghcn-button,.ghcn-icon-button):active:not(:disabled,[aria-disabled="true"]) { translate:0 1px; box-shadow:inset 0 1px 3px rgb(0 0 0 / .16); transition-duration:var(--ghcn-press); }
}
@media (pointer:coarse) {
  :is(.ghcn-button,.ghcn-icon-button) { min-height:var(--ghcn-touch-size); min-width:var(--ghcn-touch-size); }
}
@media (forced-colors:active) {
  :is(.ghcn-button,.ghcn-icon-button):focus-visible { outline:2px solid Highlight; }
  :is(.ghcn-button,.ghcn-icon-button)[aria-pressed="true"] { outline:2px solid Highlight; outline-offset:-3px; }
}
.ghcn-button:focus-visible,
.ghcn-icon-button:focus-visible,
.ghcn-input:focus-visible {
  outline: 2px solid var(--ring);
  outline-offset: 2px;
}
.ghcn-button--outline {
  border-color: var(--border);
  color: var(--foreground);
  background: transparent;
}
.ghcn-button--ghost {
  color: var(--foreground);
  background: transparent;
}
.ghcn-icon-button {
  width: var(--ghcn-control-height);
  padding: 0;
}
.ghcn-input {
  box-sizing: border-box;
  min-height: var(--ghcn-control-height);
  width: 100%;
  border: 1px solid var(--input);
  border-radius: var(--ghcn-radius-field, var(--ghcn-control-radius));
  padding: var(--ghcn-control-padding);
  color: var(--foreground);
  background: var(--background);
  font: inherit;
  font-size: var(--ghcn-text-small);
  line-height: 1.25;
}
.ghcn-badge {
  display: inline-flex;
  align-items: center;
  border-radius: 9999px;
  border: 1px solid var(--border);
  padding: 3px 9px;
  color: var(--secondary-foreground);
  background: var(--secondary);
  font-size: var(--ghcn-text-label, 12px);
  font-weight: var(--ghcn-weight-semibold, 600);
  line-height: 1.25;
  text-decoration: none;
}
.ghcn-avatar {
  display: block;
  width: 40px;
  height: 40px;
  border-radius: 9999px;
  object-fit: cover;
}
.ghcn-sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}
@media (prefers-reduced-motion: reduce) {
  .ghcn-button, .ghcn-icon-button { transition: none; }
}
`;
  return componentCss(css, config.style);
}
