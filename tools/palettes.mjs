/*  Generates src/scss/10_foundations/palettes/_palettes.scss
    Run with:  npm run palettes   (then npm run build)

    Each alternative palette is described by a handful of its own colours per
    mode. Everything else is derived the same way for every palette:

    - Grey steps: Primary's 14 greys are placed between the palette's anchor
      colours (lightest surface, background, text, strongest text) at the same
      OKLab lightness spacing Primary Classic uses, so contrast between
      background, borders and text stays like Primary's.
    - Colour scales: each palette colour becomes the main step of its scale
      (nudged until it reads on the background), and the other steps keep
      Primary's lightness offsets around it.
    - Buttons use the palette's accent, darkened if needed so the button text
      stays readable.
    - Callouts, alternative checkboxes and Obsidian's standard colours (canvas,
      graph) are mapped onto the palette's colours, since Primary hardcodes them.

    A palette is switched on with the body class `palette-<name>`, which the
    Style Settings "Palette" option sets. Style Settings colour overrides still
    win, because Style Settings' own CSS loads after the theme. */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const CLASSIC = fs.readFileSync(path.join(ROOT, 'src/scss/10_foundations/palettes/_classic-original.scss'), 'utf8');
const OUT = path.join(ROOT, 'src/scss/10_foundations/palettes/_palettes.scss');

/*  Kanagawa (rebelot/kanagawa.nvim): Lotus for light, Wave for dark. Shared
    by the two Kanagawa entries, which differ in their accent, tab colours
    and light paper: instead of Lotus's yellow paper (#f2ecbc), Sakura gets
    a pale blossom pink and Crystal a pale blue, each tinted towards its
    accent. Dark mode follows the same idea: Sakura a deep wine with pinkish
    text, Crystal a navy instead of Wave's sumiInk; s0 is a lighter version of the same paper. fg0 in Wave is a
    slightly brighter fujiWhite. */
const KANAGAWA = {
    light: { s0: '#fefcf0', bg: '#faf6df', fg: '#545464', fg0: '#43436c', tint: 0.7,
             red: '#c84053', orange: '#cc6d00', yellow: '#de9800', green: '#6f894e',
             cyan: '#597b75', blue: '#4d699b', purple: '#624c83', pink: '#b35b79',
             highlight: '#ffc400' },
    dark:  { s0: '#16161d', bg: '#1f1f28', fg: '#dcd7ba', fg0: '#ebe6ca',
             red: '#e46876', orange: '#ffa066', yellow: '#e6c384', green: '#98bb6c',
             cyan: '#7aa89f', blue: '#7e9cd8', purple: '#957fb8', pink: '#d27e99' },
};
const kanagawa = (label, light, dark, tabs, paper, night) => ({
    label, tabs,
    light: { ...KANAGAWA.light, ...paper, accent: light },
    dark:  { ...KANAGAWA.dark,  ...night, accent: dark },
});

/*  Palette definitions. Per mode:
      s0   lightest surface (light) / darkest surface (dark), e.g. cards, tables
      bg   main background
      fg   normal text
      fg0  strongest text (headings)
      red orange yellow green cyan blue purple pink
      accent   button colour
      tint     (optional) keep the background's hue through the border and
               icon greys instead of fading to grey; 1 = Primary Classic's
               build-up of colour with depth
      greys    (optional) extra fixed grey steps, { step: colour }
    Per palette:
      sidebar  (optional) a dark left sidebar in light mode: overrides to the
               palette's dark colours, used only there
      vars     (optional) extra theme variables: both, light, dark, and
               sidebar for the dark left sidebar
      tabs     the three colours active tabs rotate through (Primary Classic:
               yellow, red, blue), picked from the palette's signature
               colours, accent first
      neutral  (optional) no colour at all: rounding leaves white as
               hsl(55, 100%, 100%), whose hue shows up again in color-mix()
      emphasis (optional) the colours of bold and italic text; without it
               they take the second and third tab colour, as in Primary
               Classic (yellow leads, bold is red, italic is blue)
      webLink  (optional) colour of web links, where the usual green is
               already taken by note links or italic. Note links always
               take the first tab colour, the palette's lead
    Per mode:
      highlight (optional, light mode) highlighter yellow, where the
               palette's own yellow is too dull for one
      onAccent (optional) text colour on buttons, where the accent is too
               light for the usual near-white                         */
export const PALETTES = {
    everforest: {
        label: 'Everforest',
        // Paper: sage green in light mode, a deep green in dark
        tabs: ['green', 'orange', 'blue'],
        webLink: 'purple',                    // note links are green; yellow is too near the text
        light: { s0: '#fafdf3', bg: '#f1f6e3', fg: '#5c6a72', fg0: '#384148', tint: 0.7,
                 red: '#f85552', orange: '#f57d26', yellow: '#dfa000', green: '#8da101',
                 cyan: '#35a77c', blue: '#3a94c5', purple: '#df69ba', pink: '#df69ba',
                 accent: '#8da101' },
        dark:  { s0: '#08140b', bg: '#0f2114', tint: 0.7, fg: '#d3c6aa', fg0: '#e7dcc4',
                 red: '#e67e80', orange: '#e69875', yellow: '#dbbc7f', green: '#a7c080',
                 cyan: '#83c092', blue: '#7fbbb3', purple: '#d699b6', pink: '#d699b6',
                 accent: '#a7c080' },
    },
    rosepine: {
        label: 'Rosé Pine',
        tabs: ['purple', 'pink', 'cyan'],     // iris, rose, foam
        webLink: 'yellow',                    // its green (pine) is too close to foam
        // its orange is a pink-rose; warnings use gold, as Rosé Pine itself does
        warning: 'yellow',
        // Rosé Pine has no green: pine (teal) stands in for it, foam for blue
        // Paper: peach in light mode, Rosé Pine "main" (its darkest variant)
        // in dark, with that variant's own greys: base for the page, _nc for
        // the sidebars, overlay to subtle for borders, icons and faint text
        light: { s0: '#fff8f1', bg: '#fdece0', fg: '#575279', fg0: '#464261', tint: 0.7,
                 red: '#b4637a', orange: '#d7827e', yellow: '#ea9d34', green: '#286983',
                 cyan: '#56949f', blue: '#56949f', purple: '#907aa9', pink: '#d7827e',
                 accent: '#907aa9' },
        dark:  { s0: '#110f18', bg: '#191724', fg: '#e0def4', fg0: '#f0effa',
                 greys: { 120: '#16141f', 90: '#1f1d2e', 80: '#26233a', 70: '#403d52', 60: '#524f67', 50: '#6e6a86', 40: '#908caa' },
                 red: '#eb6f92', orange: '#ebbcba', yellow: '#f6c177', green: '#31748f',
                 cyan: '#9ccfd8', blue: '#9ccfd8', purple: '#c4a7e7', pink: '#ebbcba',
                 accent: '#c4a7e7' },
    },
    flexoki: {
        label: 'Flexoki',
        tabs: ['pink', 'orange', 'cyan'],     // magenta, orange, cyan
        // Flexoki's own scheme: paper and ink, 600 colours in light mode and
        // 400 in dark. Paper is the note background, so s0 is a touch lighter;
        // dark uses Flexoki's black as the background. Accent: magenta.
        light: { s0: '#fffef8', bg: '#fffcf0', fg: '#1c1b1a', fg0: '#100f0f',
                 red: '#af3029', orange: '#bc5215', yellow: '#ad8301', green: '#66800b',
                 cyan: '#24837b', blue: '#205ea6', purple: '#5e409d', pink: '#a02f6f',
                 highlight: '#d0a215',        // its brighter yellow (400)
                 accent: '#a02f6f' },
        dark:  { s0: '#0b0a0a', bg: '#100f0f', fg: '#cecdc3', fg0: '#e6e4d9',
                 red: '#d14d41', orange: '#da702c', yellow: '#d0a215', green: '#879a39',
                 cyan: '#3aa99f', blue: '#4385be', purple: '#8b7ec8', pink: '#ce5d97',
                 accent: '#ce5d97' },
    },
    ios: {
        label: 'iOS',
        tabs: ['blue', 'orange', 'green'],
        webLink: 'cyan',                      // italic is green
        // Apple's system colours and system greys (light: white page on
        // grouped-grey sidebars; dark: true-black sidebars, #1c1c1e page).
        // Cyan is teal; accent is system blue.
        light: { s0: '#ffffff', bg: '#fafafc', fg: '#1c1c1e', fg0: '#000000',
                 greys: { 40: '#f2f2f7', 60: '#d1d1d6', 70: '#c7c7cc', 80: '#aeaeb2', 90: '#8e8e93', 100: '#636366' },
                 red: '#ff3b30', orange: '#ff9500', yellow: '#ffcc00', green: '#34c759',
                 cyan: '#30b0c7', blue: '#007aff', purple: '#af52de', pink: '#ff2d55',
                 accent: '#007aff' },
        dark:  { s0: '#000000', bg: '#1c1c1e', fg: '#e5e5ea', fg0: '#ffffff',
                 greys: { 80: '#2c2c2e', 70: '#3a3a3c', 60: '#48484a', 50: '#636366', 40: '#8e8e93' },
                 red: '#ff453a', orange: '#ff9f0a', yellow: '#ffd60a', green: '#30d158',
                 cyan: '#40c8e0', blue: '#0a84ff', purple: '#bf5af2', pink: '#ff375f',
                 accent: '#0a84ff' },
    },
    keep: {
        label: 'Keep',
        tabs: ['yellow', 'red', 'blue'],      // the same trio as Primary Classic
        // Google Keep: a white page with Google's near-black text and pale
        // yellow sidebars (light), a very dark sticky-note gold (dark).
        // Accent: Keep's yellow, darkened so the button text reads.
        light: { s0: '#ffffff', bg: '#ffffff', fg: '#202124', fg0: '#121316',
                 greys: { 30: '#fffbef', 40: '#fef7e0', 60: '#ece5cf', 70: '#c9c3b1', 80: '#9b978b', 100: '#5f6368' },
                 red: '#ea4335', orange: '#fa7b17', yellow: '#fbbc04', green: '#34a853',
                 cyan: '#129eaf', blue: '#4285f4', purple: '#a142f4', pink: '#f538a0',
                 accent: '#c98a00' },
        dark:  { s0: '#171102', bg: '#261d05', fg: '#e8e3d0', fg0: '#fbf7e6', tint: 0.7,
                 red: '#f28b82', orange: '#fcad70', yellow: '#fbbc04', green: '#81c995',
                 cyan: '#78d9ec', blue: '#8ab4f8', purple: '#c58af9', pink: '#ff8bcb',
                 accent: '#c98a00' },
    },
    bear: {
        label: 'Bear',
        tabs: ['red', 'red', 'red'],          // Bear has a single accent
        emphasis: ['yellow', 'blue'],         // the other two primaries beside its red
        // Details that follow Bear instead of Primary: grey tag pills, links
        // in the accent, code in plain text, and (dark) Dark
        // Graphite's light grey selected file. Its headings are a pale blue
        // to go with its blue accent; here they are a very faint red instead.
        vars: {
            both: { '--link-external-color': 'var(--link-color)', '--link-external-color-hover': 'var(--link-color-hover)',
                    '--tag-border-color': 'transparent', '--tag-border-color-hover': 'transparent',
                    '--tag-shadow': 'none', '--tag-shadow-active': 'none' },
            light: { '--link-color': 'var(--color-l-red-30)', '--link-color-hover': 'var(--color-l-red-20)',
                     '--tag-color': '#444444', '--tag-color-hover': '#2b2b2d', '--tag-background': '#e4e5e6', '--tag-background-hover': '#d9dadb',
                     '--inline-code-color': '#444444', '--inline-code-bg': '#f3f5f7' },
            dark: { '--link-color': 'var(--color-d-red-20)', '--link-color-hover': 'var(--color-d-red-10)',
                    '--tag-color': '#dfe0e0', '--tag-color-hover': '#ffffff', '--tag-background': '#454647', '--tag-background-hover': '#535354',
                    '--inline-code-color': '#dfe0e0', '--inline-code-bg': '#2e2f30',
                    '--nav-item-background-active': '#535354', '--nav-item-color-active': '#dfe0e0',
                    ...Object.fromEntries(['h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'inline-title'].map(h => [`--${h}-color`, '#e8dad9'])) },
            sidebar: { '--nav-item-background-active': '#474747', '--nav-item-color-active': '#ffffff' },
        },
        // Bear's Red Graphite (light) and Dark Graphite (dark, with Red
        // Graphite's accent). As in Bear, the dark sidebars are lighter than
        // the page, so steps 110-130 are pinned above the background. In
        // light mode the left sidebar is dark graphite, also as in Bear.
        sidebar: { bg: '#2e3235', s0: '#232628', fg: '#d1d1d1', fg0: '#ffffff',
                   greys: { 130: '#25282b', 120: '#2e3235', 110: '#383c3e', 90: '#383c3e', 80: '#44484b', 70: '#4d5154', 60: '#606467', 50: '#98999a', 40: '#b4b6b7' } },
        light: { s0: '#ffffff', bg: '#ffffff', fg: '#444444', fg0: '#2b2b2d',
                 greys: { 30: '#f8f8f8', 40: '#f3f5f7', 50: '#e4e5e6', 60: '#d9d9d9' },
                 red: '#dd4c4f', orange: '#d9772b', yellow: '#a2920e', green: '#3ca414',
                 cyan: '#2f9a9a', blue: '#3b82c4', purple: '#8a63b8', pink: '#c9528a',
                 highlight: '#e8c400',
                 accent: '#dd4c4f' },
        dark:  { s0: '#17181a', bg: '#1d1e1f', fg: '#dfe0e0', fg0: '#f4f4f4',
                 greys: { 130: '#252627', 120: '#2c2d2f', 110: '#252627', 90: '#333436', 80: '#3a3c3e', 70: '#454647', 60: '#535354', 50: '#7b7c7c', 40: '#a2a3a4' },
                 red: '#dd4c4f', orange: '#e0a070', yellow: '#d2b889', green: '#89d291',
                 cyan: '#7cc4c4', blue: '#44a2e5', purple: '#b39ad6', pink: '#d98fb0',
                 accent: '#dd4c4f' },
    },
    ink: {
        label: 'Ink',
        neutral: true,
        tabs: ['red', 'red', 'red'],          // black in light mode, near-white in dark
        emphasis: ['red', 'blue'],
        // Black, white and greys only, for e-ink screens (after the White
        // light of DavidHurtadoAI/frontlight-e-ink-reader). Every shade is one
        // of the 16 greys (#000, #111 … #fff) an e-ink panel shows without
        // dithering. The "colours" are shades of ink; the open file is an
        // inverted row, since a faint tint would vanish on e-ink.
        // As in Frontlight, everything is one sheet of paper: sidebars, frame,
        // cards, tables and inputs share the page colour and thin lines divide
        // them. Only code and hovered/selected items get a faint tint.
        vars: {
            light: { '--tag-background': 'transparent', '--tag-border-color': '#999999', '--setting-items-border-width': '1px',
                     '--setting-items-border-color': '#999999', '--text-input-border-color': '#999999',
                     '--text-input-bg-active': '#ffffff', '--kanban-item-bg': '#ffffff',
                     '--kanban-item-shadow': 'inset 0 0 0 1px #999999', '--kanban-lane-border': '1px solid #999999',
                     '--callout-color-opacity': '0%', '--callout-border-opacity': '1',
                     '--callout-content-background': '#ffffff', '--embed-background': '#ffffff',
                     '--blockquote-background-color': 'transparent', '--code-background': '#eeeeee',
                     '--inline-code-bg': '#eeeeee', '--kbd-background': '#eeeeee', '--background-modifier-hover': '#eeeeee',
                     '--nav-item-background-hover': '#eeeeee', '--menu-item-bg-hover': '#eeeeee',
                     '--breadcrumb-bg-hover': '#eeeeee', '--search-result-background-hover': '#eeeeee',
                     '--search-result-dest-file-bg-hover': '#eeeeee', '--menu-item-bg-active': '#dddddd',
                     '--prompt-suggestion-background-selected': '#dddddd', '--progress-background': '#cccccc',
                     '--slider-track-background': '#cccccc',
                     '--background-modifier-border': '#999999',
                     '--nav-item-background-active': '#111111', '--nav-item-color-active': '#ffffff',
                     '--nav-item-background-selected': '#555555', '--nav-item-background-selected-hover': '#444444' },
            dark: { '--tag-background': 'transparent', '--tag-border-color': '#555555', '--setting-items-border-width': '1px',
                     '--setting-items-border-color': '#555555', '--text-input-border-color': '#555555',
                     '--text-input-bg-active': '#111111', '--kanban-item-bg': '#111111',
                     '--kanban-item-shadow': 'inset 0 0 0 1px #555555', '--kanban-lane-border': '1px solid #555555',
                     '--callout-color-opacity': '0%', '--callout-border-opacity': '1',
                     '--callout-content-background': '#111111', '--embed-background': '#111111',
                     '--blockquote-background-color': 'transparent', '--code-background': '#222222',
                     '--inline-code-bg': '#222222', '--kbd-background': '#222222', '--background-modifier-hover': '#222222',
                     '--nav-item-background-hover': '#222222', '--menu-item-bg-hover': '#222222',
                     '--breadcrumb-bg-hover': '#222222', '--search-result-background-hover': '#222222',
                     '--search-result-dest-file-bg-hover': '#222222', '--menu-item-bg-active': '#333333',
                     '--prompt-suggestion-background-selected': '#333333', '--progress-background': '#444444',
                     '--slider-track-background': '#444444',
                     '--interactive-normal': '#222222', '--interactive-hover': '#333333',
                     '--background-modifier-border': '#555555',
                    '--nav-item-background-active': '#eeeeee', '--nav-item-color-active': '#000000',
                    '--nav-item-background-selected': '#555555', '--nav-item-background-selected-hover': '#666666',
                    // light ticks, icons and switches carry black marks
                    '--toggle-bg-enabled': '#dddddd', '--toggle-thumb-color': '#000000',
                    '--checkbox-color': '#dddddd', '--checkbox-color-hover': '#ffffff', '--checkbox-marker-color': '#000000',
                    ...Object.fromEntries(['important', 'question', 'star', 'info', 'amount', 'quote'].map(k => [`--${k}-chbx-icon-color`, '#000000'])) },
        },
        light: { s0: '#ffffff', bg: '#ffffff', fg: '#111111', fg0: '#000000',
                 greys: { 30: '#ffffff', 40: '#ffffff', 50: '#dddddd', 60: '#cccccc', 70: '#777777', 80: '#666666', 90: '#555555', 100: '#555555', 110: '#333333', 120: '#222222' },
                 red: '#111111', orange: '#333333', yellow: '#555555', green: '#444444',
                 cyan: '#666666', blue: '#333333', purple: '#555555', pink: '#222222',
                 highlight: '#999999',
                 accent: '#111111' },
        dark:  { s0: '#000000', bg: '#111111', fg: '#eeeeee', fg0: '#ffffff',
                 greys: { 130: '#111111', 120: '#111111', 110: '#111111', 90: '#222222', 80: '#333333', 70: '#444444', 60: '#777777', 50: '#888888', 40: '#aaaaaa', 30: '#cccccc' },
                 red: '#eeeeee', orange: '#cccccc', yellow: '#aaaaaa', green: '#bbbbbb',
                 cyan: '#999999', blue: '#cccccc', purple: '#aaaaaa', pink: '#dddddd',
                 accent: '#dddddd', onAccent: '#000000' },
    },
    'kanagawa-sakura':  kanagawa('Kanagawa · Sakura', '#b35b79', '#d27e99', ['pink', 'yellow', 'blue'],
                                    { s0: '#fff7f9', bg: '#fceaf0' },
                                    { s0: '#170b10', bg: '#251219', fg: '#e6d1d8', fg0: '#f6e6ec', tint: 0.7 }),
    'kanagawa-crystal': kanagawa('Kanagawa · Crystal', '#4d699b', '#7e9cd8', ['blue', 'pink', 'yellow'],
                                    { s0: '#f6faff', bg: '#e8f0fa', tint: 0.7 },
                                    { s0: '#071120', bg: '#0b1a2e', tint: 0.7 }),
};

/*  Text colours, following Primary Classic's logic: note links (yellow) in the
    palette's lead colour, bold (red) and italic (blue) in its other two, with
    matching highlights. Only what differs from Classic's colours is written;
    a palette's own vars win. */
for (const p of Object.values(PALETTES)) {
    const [bold, italic] = p.emphasis || p.tabs.slice(1);
    const color = c => `var(--color-${c})`;
    const wash = c => `color-mix(in srgb, ${color(c)} 20%, transparent)`;
    const hover = c => `color-mix(in srgb, ${color(c)} 85%, white)`;
    const text = {};
    if (bold !== 'red') Object.assign(text, { '--bold-color': color(bold), '--bold-highlight-bg': wash(bold) });
    if (italic !== 'blue') Object.assign(text, { '--italic-color': color(italic), '--italic-highlight-bg': wash(italic) });
    if (p.tabs[0] !== 'yellow') Object.assign(text, { '--link-color': color(p.tabs[0]), '--link-color-hover': hover(p.tabs[0]) });
    if (p.webLink) Object.assign(text, { '--link-external-color': color(p.webLink), '--link-external-color-hover': hover(p.webLink) });
    // #tags share italic's colour, as in Classic
    if (italic !== 'blue') Object.assign(text, { '--tag-color': color(italic), '--tag-color-hover': hover(italic) });
    // Property pills rotate through the same trio: lead, bold, italic. Their
    // text is a step darker in light mode, to read on the tinted pill.
    const light = {}, dark = {};
    const trio = [p.tabs[0], bold, italic];
    if (trio.join() !== 'yellow,red,blue') trio.forEach((c, i) => {
        text[`--pill-tag-bg-${i + 1}`] = wash(c);
        light[`--pill-tag-color-${i + 1}`] = `color-mix(in srgb, ${color(c)} 80%, black)`;
        dark[`--pill-tag-color-${i + 1}`] = color(c);
    });
    // Light mode: --color-yellow is darkened until it reads as text, which
    // makes a brown highlighter, so highlights use the palette's own yellow.
    // Inline code gets the red that reads on the page, not the paler step.
    const marker = p.light.highlight || p.light.yellow;
    const mark = `color-mix(in srgb, ${marker} 30%, transparent)`;
    Object.assign(light, {
        '--text-highlight-bg-rgb': [1, 3, 5].map(i => parseInt(marker.slice(i, i + 2), 16)).join(', '),
        '--text-highlight-bg': mark, '--normal-highlight-bg': mark, '--strikethrough-highlight-bg': mark,
        ...(bold === 'yellow' && { '--bold-highlight-bg': mark }),
        ...(italic === 'yellow' && { '--italic-highlight-bg': mark }),
        '--inline-code-color': color('red'),
    });
    p.vars = { ...p.vars, both: { ...text, ...p.vars?.both },
               light: { ...light, ...p.vars?.light }, dark: { ...dark, ...p.vars?.dark } };
}

/*────────── colour maths ──────────*/
const hex2rgb = h => [0, 2, 4].map(i => parseInt(h.replace('#', '').slice(i, i + 2), 16) / 255);
const lin = c => c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
const unlin = c => c <= 0.0031308 ? 12.92 * c : 1.055 * c ** (1 / 2.4) - 0.055;
function rgb2lab([r, g, b]) {
    [r, g, b] = [r, g, b].map(lin);
    const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
    const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
    const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
    return [0.2104542553 * l + 0.7936177850 * m - 0.0040720468 * s,
            1.9779984951 * l - 2.4285922050 * m + 0.4505937099 * s,
            0.0259040371 * l + 0.7827717662 * m - 0.8086757660 * s];
}
function lab2rgb([L, a, b]) {
    const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3;
    const m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3;
    const s = (L - 0.0894841775 * a - 1.2914855480 * b) ** 3;
    return [ 4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
            -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
            -0.0041960863 * l - 0.7034186147 * m + 1.7076147010 * s]
        .map(c => Math.min(1, Math.max(0, unlin(Math.max(0, c)))));
}
const mix = (A, B, t) => A.map((v, i) => v + (B[i] - v) * t);
function rgb2hsl([r, g, b]) {
    const mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2;
    let h = 0, s = 0;
    if (mx !== mn) {
        const d = mx - mn;
        s = l > 0.5 ? d / (2 - mx - mn) : d / (mx + mn);
        h = mx === r ? (g - b) / d + (g < b ? 6 : 0) : mx === g ? (b - r) / d + 2 : (r - g) / d + 4;
        h *= 60;
    }
    return [h, s * 100, l * 100];
}
function hsl2rgb([h, s, l]) {
    s /= 100; l /= 100;
    const k = n => (n + h / 30) % 12, a = s * Math.min(l, 1 - l);
    return [0, 8, 4].map(n => l - a * Math.max(-1, Math.min(k(n) - 3, 9 - k(n), 1)));
}
let digits = 0;                               // lightness decimals; neutral palettes need 1 to hit their exact greys
const hsla = (rgb, a = 1) => { const [h, s, l] = rgb2hsl(rgb); return `hsla(${h.toFixed(0)}, ${s.toFixed(0)}%, ${l.toFixed(digits)}%, ${a})`; };
const rgbFn = rgb => `rgb(${rgb.map(c => Math.round(c * 255)).join(', ')})`;
const triplet = rgb => rgb.map(c => Math.round(c * 255)).join(', ');
const lum = rgb => { const [r, g, b] = rgb.map(lin); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
const contrast = (x, y) => { const a = lum(x), b = lum(y); return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05); };

/*────────── Primary Classic's own steps ──────────*/
function classicSteps(mode, f = lab => lab[0]) {
    const o = {};
    for (const m of CLASSIC.matchAll(new RegExp(`--color-${mode}-([a-z]+)-(\\d+): (hsla?\\([^)]*\\))`, 'g'))) {
        const [h, s, l] = m[3].match(/[\d.]+/g).map(Number);
        (o[m[1]] ||= {})[m[2]] = f(rgb2lab(hsl2rgb([h, s, l])));
    }
    return o;
}
const CLASSIC_L = { l: classicSteps('l'), d: classicSteps('d') };
const chroma = ([, a, b]) => Math.hypot(a, b);
const CLASSIC_CHROMA = { l: classicSteps('l', chroma).gray, d: classicSteps('d', chroma).gray };

const ANCHORS = { l: { 10: 's0', 20: 'bg', 130: 'fg', 140: 'fg0' },
                  d: { 140: 's0', 100: 'bg', 20: 'fg', 10: 'fg0' } };
const MAIN_STEP = { l: 30, d: 20 };
const HUES = ['red', 'orange', 'yellow', 'green', 'blue', 'purple'];

function build(pal, mode, opts = {}) {
    digits = opts.neutral ? 1 : 0;
    const A = Object.fromEntries(Object.entries(pal).filter(([, v]) => typeof v === 'string').map(([k, v]) => [k, rgb2lab(hex2rgb(v))]));
    const out = {};
    const gl = CLASSIC_L[mode].gray;
    const steps = Object.keys(gl).map(Number);
    // Anchor colours: [step, OKLab]. A palette may pin extra grey steps
    // (pal.greys, e.g. iOS's system greys).
    const anchors = [
        ...Object.entries(ANCHORS[mode]).map(([s, n]) => [Number(s), A[n]]),
        ...Object.entries(pal.greys || {}).map(([s, hex]) => [Number(s), rgb2lab(hex2rgb(hex))]),
    ];
    // Tinted light greys (pal.tint): a plain mix from a warm paper to a
    // bluish ink passes through grey for the borders, sidebars and icons,
    // which washes a palette out. Instead keep the paper's hue for steps
    // 10–90 and let the chroma build up with depth the way Primary Classic's
    // does (scaled by pal.tint), then mix from there into the ink for text.
    // In dark mode the same goes for steps 90–50 (borders, inactive tabs,
    // icons, faint text), counted from the background at step 100.
    if (pal.tint) {
        const cc = CLASSIC_CHROMA[mode], [, ba, bb] = A.bg, bC = Math.hypot(ba, bb), hue = Math.atan2(bb, ba);
        const [base, tinted] = mode === 'l' ? [20, [30, 40, 50, 60, 70, 80, 90]] : [100, [90, 80, 70, 60, 50]];
        for (const s of tinted) {
            const C = bC + (cc[s] - cc[base]) * pal.tint;
            anchors.push([s, [gl[s], C * Math.cos(hue), C * Math.sin(hue)]]);
        }
    }
    anchors.sort((a, b) => gl[a[0]] - gl[b[0]]);

    // Greys
    const grey = {};
    for (const s of steps.sort((a, b) => a - b)) {
        const L = gl[s];
        let lo = anchors[0], hi = anchors[anchors.length - 1];
        for (let i = 0; i < anchors.length - 1; i++)
            if (L >= gl[anchors[i][0]] && L <= gl[anchors[i + 1][0]]) { lo = anchors[i]; hi = anchors[i + 1]; }
        const t = Math.min(1, Math.max(0, (L - gl[lo[0]]) / ((gl[hi[0]] - gl[lo[0]]) || 1)));
        grey[s] = lab2rgb(mix(lo[1], hi[1], t));
        out[`--color-${mode}-gray-${s}`] = hsla(grey[s]);
    }
    const bg = grey[mode === 'l' ? 20 : 100];
    const onAccent = pal.onAccent ? hex2rgb(pal.onAccent) : grey[10];
    if (pal.onAccent) out['--text-on-accent'] = pal.onAccent;
    out[`--color-${mode}-alpha-gray`] = hsla(grey[mode === 'l' ? 70 : 50], mode === 'l' ? 0.15 : 0.2);

    // Colour scales
    const main = {};
    const readable = (lab, min = 4.5) => {
        let X = lab;
        for (let i = 0; i < 80 && contrast(lab2rgb(X), bg) < min; i++) X = [X[0] + (mode === 'l' ? -0.01 : 0.01), X[1], X[2]];
        return X;
    };
    for (const h of HUES) {
        const X = readable(A[h]);
        main[h] = lab2rgb(X);
        const cl = CLASSIC_L[mode][h], Lm = cl[MAIN_STEP[mode]];
        for (const s of Object.keys(cl)) out[`--color-${mode}-${h}-${s}`] = hsla(lab2rgb([X[0] + (cl[s] - Lm), X[1], X[2]]));
        out[`--color-${mode}-alpha-${h}`] = hsla(main[h], 0.2);
    }
    main.cyan = lab2rgb(readable(A.cyan));
    main.pink = lab2rgb(readable(A.pink));

    // Active tab colours (and the ribbon/file/modal touches that share them):
    // Primary uses step 30 of each colour, step 40 on hover. Cyan and pink
    // have no scale of their own, so they borrow the red scale's offsets.
    const tabs = opts.tabs || ['yellow', 'red', 'blue'];
    tabs.forEach((h, i) => {
        const X = readable(A[h]), cl = CLASSIC_L[mode][HUES.includes(h) ? h : 'red'], Lm = cl[MAIN_STEP[mode]];
        out[`--alternating-color-${i + 1}`] = hsla(lab2rgb([X[0] + (cl[30] - Lm), X[1], X[2]]));
        out[`--alternating-color-${i + 1}-hover-active`] = hsla(lab2rgb([X[0] + (cl[40] - Lm), X[1], X[2]]));
    });
    main.gray = grey[mode === 'l' ? 80 : 50];

    // Obsidian's standard colours (callouts fall back to these, canvas, graph)
    for (const k of ['gray', 'red', 'orange', 'yellow', 'green', 'cyan', 'blue', 'purple', 'pink']) {
        out[`--color-${k}-rgb`] = triplet(main[k]);
        out[`--color-${k}`] = hsla(main[k]);
    }

    // Selected items in lists (Primary: a translucent dark blue)
    out['--nav-item-background-selected'] = hsla(lab2rgb(mix(rgb2lab(main.blue), [0, 0, 0], 0.35)), 0.5);
    out['--nav-item-background-selected-hover'] = hsla(lab2rgb(mix(rgb2lab(main.blue), [0, 0, 0], 0.35)), 0.4);

    // Callouts: Primary's own choices, moved onto the palette's colours
    const soft = c => lab2rgb(mix(rgb2lab(c), rgb2lab(grey[mode === 'l' ? 70 : 50]), 0.45));
    const callouts = {
        general: soft(main.cyan), note: soft(main.orange), summary: main.yellow, abstract: main.blue,
        tldr: main.pink, info: main.blue, todo: main.blue, tip: main.cyan, hint: main.cyan,
        important: main.red, success: main.green, check: main.green, done: main.green,
        question: main.blue, help: main.orange, faq: main.blue,
        warning: main[opts.warning || 'orange'], caution: main[opts.warning || 'orange'], attention: main[opts.warning || 'orange'],
        fail: main.red, missing: main.red, danger: main.red, error: main.red,
        bug: main.purple, example: soft(main.red), quote: soft(main.green), cite: soft(main.yellow),
    };
    for (const [k, c] of Object.entries(callouts)) out[`--callout-rgb-${k}`] = rgbFn(c);

    // Alternative checkboxes
    const boxes = {
        inprogress: main.yellow, resched: main.cyan, sched: main.gray, important: main.orange,
        cancelled: main.gray, question: main.purple, star: main.yellow, note: main.red,
        location: main.red, info: main.cyan, amount: main.green, quote: main.blue, idea: main.orange,
        pro: main.green, con: main.red, bookmark: main.orange, fire: main.orange, clock: main.blue,
        down: main.red, up: main.green, key: main.yellow, law: main.purple, language: main.blue,
        telephone: main.cyan, win: main.yellow,
    };
    for (const [k, c] of Object.entries(boxes)) out[`--${k}-chbx-color`] = hsla(c);
    out['--inprogress-chbx-color-hover'] = hsla(lab2rgb(mix(rgb2lab(main.yellow), [1, 0, 0], 0.15)));

    // Delete/warning buttons: Primary paints them with red-30 and the button
    // text colour. Pastel reds (most dark palettes) are too light for that,
    // so darken the red until the text reads, hover a step lighter.
    let err = rgb2lab(hex2rgb(pal.red));
    while (err[0] > 0.2 && contrast(lab2rgb(err), onAccent) < 3.5) err = [err[0] - 0.01, err[1], err[2]];
    out['--background-modifier-error'] = hsla(lab2rgb(err));
    out['--background-modifier-error-hover'] = hsla(lab2rgb([err[0] + 0.05, err[1], err[2]]));

    // Buttons: Primary derives the button colour (accent-1) from these numbers
    // as hsl(h - 1, s * 1.01, l * 1.075). Darken the accent until the button
    // text (gray-10) reads on that.
    let [h, s, l] = rgb2hsl(hex2rgb(pal.accent));
    const button = () => hsl2rgb([h - 1, Math.min(100, s * 1.01), Math.min(100, l * 1.075)]);
    while (l > 5 && contrast(button(), onAccent) < 3.5) l -= 1;
    out['--accent-h'] = h.toFixed(0);
    out['--accent-s'] = s.toFixed(0) + '%';
    out['--accent-l'] = l.toFixed(0) + '%';

    if (opts.neutral) for (const k in out) out[k] = out[k].replace(/^hsla\(\d+, \d+%/, 'hsla(0, 0%');

    return out;
}

let scss = `/*────────── Alternative Palettes ──────────*/

/*  GENERATED by tools/palettes.mjs — edit the palette definitions there and
    run \`npm run palettes\`, don't edit this file by hand.

    Each palette replaces Primary Classic's base colours (greys, colour
    scales, accent, callout and checkbox colours); everything else in the
    theme is built from those, so it follows automatically. Switched on by
    the Style Settings "Color Palette" option (body class palette-<name>).
    The "Dark Mode Palette" option (body class dark-palette-<name>) picks a
    different palette for dark mode; its default, dark-palette-same, keeps
    the Color Palette. */
`;
/*  Selector for a palette in one mode. In dark mode, a dark-palette-<name>
    class wins over the Color Palette: the palette-<name> rule only applies
    while no dark palette is picked (dark-palette-classic means Primary
    Classic's own .theme-dark colours, so it just switches the others off). */
const DARK_PICKS = ['classic', ...Object.keys(PALETTES)].map(n => `:not(.dark-palette-${n})`).join('');
const sel = (key, name, extra = '') => key === 'light'
    ? `body.theme-light${extra}.palette-${name}`
    : `body.theme-dark${extra}.palette-${name}${DARK_PICKS},\nbody.theme-dark${extra}.dark-palette-${name}`;
for (const [name, p] of Object.entries(PALETTES)) {
    for (const [mode, key] of [['l', 'light'], ['d', 'dark']]) {
        const vars = build(p[key], mode, p);
        scss += `\n/* ${p.label}, ${key} */\n${sel(key, name)} {\n`;
        scss += Object.entries(vars).map(([k, v]) => `    ${k}: ${v};`).join('\n') + '\n}\n';
    }
}
/*  Extra variables (pal.vars). :where() keeps these as weak as the theme's
    own .theme-light/.theme-dark rules, so Style Settings still overrides
    them; the .is-mobile copy beats the theme's own mobile tag colours. */
for (const [name, p] of Object.entries(PALETTES)) {
    if (!p.vars) continue;
    for (const key of ['light', 'dark']) {
        const on = key === 'light' ? `:where(.palette-${name})` : `:where(.palette-${name}${DARK_PICKS}, .dark-palette-${name})`;
        if (!Object.keys({ ...p.vars.both, ...p.vars[key] }).length) continue;
        scss += `\n/* ${p.label}, ${key}: details */\n.theme-${key}${on},\n.theme-${key}.is-mobile${on} {\n`;
        scss += Object.entries({ ...p.vars.both, ...p.vars[key] }).map(([k, v]) => `    ${k}: ${v};`).join('\n') + '\n}\n';
    }
}
/*  Dark left sidebar in light mode (pal.sidebar): Primary Classic's whole
    dark-mode block is repeated on the left sidebar and ribbon, since the
    variables on <body> have already been worked out from the light greys.
    BODY_VARS are the ones other scss files (file explorer, Bases) and
    Obsidian itself set on <body>. The ribbon only goes dark while the sidebar is open; it is
    .mod-primary instead of .mod-left since Obsidian 1.16. */
const BODY_VARS = {
    '--nav-folder-color': 'var(--nav-item-color)',
    '--nav-folder-bg-color-hover': 'var(--nav-item-background-hover)',
    '--nav-folder-collapse-color': 'var(--nav-collapse-icon-color)',
    '--bases-table-header-background': 'var(--table-header-background)',
    '--bases-table-header-background-hover': 'color-mix(in srgb, var(--table-header-background), var(--text-normal) 6%)',
    '--bases-table-summary-background': 'var(--table-header-background)',
    '--bases-table-summary-background-hover': 'var(--bases-table-header-background-hover)',
    '--bases-table-row-background-hover': 'color-mix(in srgb, var(--table-header-background) 50%, var(--table-background))',
    '--bases-cards-background': 'var(--kanban-item-bg)',
    '--bases-cards-cover-background': 'var(--table-header-background)',
    '--bases-kanban-column-background': 'var(--kanban-lane-bg)',
    '--bases-kanban-card-background': 'var(--kanban-item-bg)',
    '--bases-kanban-cover-background': 'var(--table-header-background)',
    // Obsidian's own, from its app.css (tab bars of stacked panels, and what
    // the Properties view, tables, code and inputs use there)
    '--bases-embed-border-color': 'var(--background-modifier-border)',
    '--bases-filter-input-background': 'var(--background-modifier-form-field)',
    '--bases-group-heading-property-color': 'var(--text-muted)',
    '--bases-table-group-background': 'var(--background-primary-alt)',
    '--bases-table-header-color': 'var(--text-normal)',
    '--bases-table-cell-background-active': 'var(--background-primary)',
    '--bases-table-cell-background-disabled': 'var(--background-primary-alt)',
    '--callout-bug': 'var(--color-red)',
    '--callout-default': 'var(--color-blue)',
    '--callout-error': 'var(--color-red)',
    '--callout-example': 'var(--color-purple)',
    '--callout-fail': 'var(--color-red)',
    '--callout-important': 'var(--color-cyan)',
    '--callout-info': 'var(--color-blue)',
    '--callout-question': 'var(--color-orange)',
    '--callout-success': 'var(--color-green)',
    '--callout-summary': 'var(--color-cyan)',
    '--callout-tip': 'var(--color-cyan)',
    '--callout-todo': 'var(--color-blue)',
    '--callout-warning': 'var(--color-orange)',
    '--code-border-color': 'var(--background-modifier-border)',
    '--code-bracket-background': 'var(--background-modifier-hover)',
    '--code-background': 'var(--background-primary-alt)',
    '--code-normal': 'var(--text-normal)',
    '--code-comment': 'var(--text-faint)',
    '--code-function': 'var(--color-yellow)',
    '--code-important': 'var(--color-orange)',
    '--code-keyword': 'var(--color-pink)',
    '--code-operator': 'var(--color-red)',
    '--code-property': 'var(--color-cyan)',
    '--code-punctuation': 'var(--text-muted)',
    '--code-string': 'var(--color-green)',
    '--code-tag': 'var(--color-red)',
    '--code-value': 'var(--color-purple)',
    '--date-picker-day-background-hover': 'var(--background-modifier-hover)',
    '--date-picker-day-color-hover': 'var(--text-normal)',
    '--date-picker-day-selected-background': 'var(--interactive-accent)',
    '--drag-item-background': 'var(--background-primary)',
    '--dropdown-background': 'var(--interactive-normal)',
    '--dropdown-background-hover': 'var(--interactive-hover)',
    '--embed-actions-background': 'color-mix(in srgb, var(--background-primary) 80%, transparent)',
    '--embed-action-color': 'var(--text-normal)',
    '--file-header-background': 'var(--background-primary)',
    '--file-header-background-focused': 'var(--background-primary)',
    '--flair-background': 'var(--interactive-normal)',
    '--flair-color': 'var(--text-normal)',
    '--footnote-divider-color': 'var(--metadata-divider-color)',
    '--footnote-id-color-no-occurrences': 'var(--text-faint)',
    '--footnote-id-color': 'var(--text-muted)',
    '--footnote-input-background-active': 'var(--metadata-input-background-active)',
    '--footnote-ref-color': 'var(--text-muted)',
    '--footnote-ref-background': 'var(--background-primary-alt)',
    '--footnote-ref-border-color': 'var(--background-modifier-border)',
    '--heading-formatting': 'var(--text-faint)',
    '--highlight-background': 'var(--text-highlight-bg, var(--highlight-background-yellow))',
    '--highlight-background-red': 'color-mix(in oklch, var(--color-red) var(--highlight-opacity), transparent)',
    '--highlight-background-orange': 'color-mix(in oklch, var(--color-orange) var(--highlight-opacity), transparent)',
    '--highlight-background-yellow': 'color-mix(in oklch, var(--color-yellow) var(--highlight-opacity), transparent)',
    '--highlight-background-green': 'color-mix(in oklch, var(--color-green) var(--highlight-opacity), transparent)',
    '--highlight-background-blue': 'color-mix(in oklch, var(--color-blue) var(--highlight-opacity), transparent)',
    '--highlight-background-purple': 'color-mix(in oklch, var(--color-purple) var(--highlight-opacity), transparent)',
    '--input-placeholder-color': 'var(--text-faint)',
    '--input-date-separator': 'var(--text-faint)',
    '--nav-tag-color': 'var(--text-faint)',
    '--nav-tag-color-hover': 'var(--text-muted)',
    '--nav-tag-color-active': 'var(--text-muted)',
    '--metadata-border-color': 'var(--background-modifier-border)',
    '--metadata-property-background-active': 'var(--background-modifier-hover)',
    '--metadata-label-text-color': 'var(--text-muted)',
    '--metadata-label-text-color-hover': 'var(--text-muted)',
    '--sidebar-tab-container-background': 'var(--tab-container-background)',
    '--slider-fill-background': 'var(--interactive-accent)',
    '--stepper-background': 'var(--interactive-normal)',
    '--stepper-background-hover': 'var(--interactive-hover)',
    '--table-border-color': 'var(--background-modifier-border)',
    '--table-header-color': 'var(--text-normal)',
    '--table-row-background-hover': 'var(--table-background)',
    '--table-row-alt-background': 'var(--table-background)',
    '--table-row-alt-background-hover': 'var(--table-background)',
    '--table-selection-border-color': 'var(--interactive-accent)',
    '--table-drag-handle-color': 'var(--text-faint)',
    '--table-add-button-border-color': 'var(--background-modifier-border)',
    '--toggle-background': 'var(--background-modifier-border-hover)',
    '--bases-table-border-color': 'var(--table-border-color)',
    '--table-header-border-color': 'var(--table-border-color)',
    '--table-drag-handle-background-active': 'var(--table-selection-border-color)',
};
function darkBlock() {
    const css = CLASSIC.slice(CLASSIC.indexOf('.theme-dark {') + '.theme-dark {'.length)
        .replace(/\/\*[\s\S]*?\*\//g, '').replace(/^\s*\/\/.*$/gm, '').replace(/;\s*\/\/.*$/gm, ';');
    // Split into the block's own declarations and its nested rules
    const nested = {};
    let own = '', buf = '', name = '', depth = 0;
    for (const c of css) {
        if (c === '{') {
            if (depth++ === 0) { const i = Math.max(buf.lastIndexOf(';'), -1) + 1; own += buf.slice(0, i); name = buf.slice(i).trim(); buf = ''; continue; }
        } else if (c === '}') {
            if (depth-- === 0) { own += buf; break; }
            if (depth === 0) { nested[name] = buf; buf = ''; continue; }
        }
        buf += c;
    }
    const tidy = t => t.split('\n').filter(l => l.trim()).join('\n');
    return { own: tidy(own), nested: Object.fromEntries(Object.entries(nested).map(([k, v]) => [k, tidy(v)])) };
}
for (const [name, p] of Object.entries(PALETTES)) {
    if (!p.sidebar) continue;
    const { own, nested } = darkBlock();
    const vars = build({ ...p.dark, ...p.sidebar }, 'd', p);
    const decl = o => Object.entries(o).map(([k, v]) => `    ${k}: ${v};`).join('\n');
    const at = ':is(.is-left-sidedock-open > .workspace-ribbon:is(.mod-left, .mod-primary), .workspace-split.mod-left-split, .workspace-drawer.mod-left)';
    const body = `body.theme-light.palette-${name}`;
    scss += `\n/* ${p.label}, light: dark left sidebar */\n${body} ${at} {\n${own}\n${decl({ ...vars, ...BODY_VARS, ...p.vars?.both, ...p.vars?.dark, ...p.vars?.sidebar })}\n`;
    scss += `    --titlebar-background: var(--color-d-gray-120);\n    background-color: var(--color-d-gray-120);\n    color: var(--text-normal);\n}\n`;
    for (const [k, v] of Object.entries(nested).filter(([k]) => k !== '&.theme-dark'))
        scss += k.startsWith('&') ? `${body}${k.slice(1)} ${at} {\n${v}\n}\n` : `${body} ${at} ${k} {\n${v}\n}\n`;
}
/*  "Use Palette Accent" (body class palette-accent): Obsidian applies its
    Appearance → Accent color as inline styles on <body>, which beat any
    theme rule. With this switch on, the palette's accent wins instead, via
    !important. Primary Classic's own accent comes first (no palette class
    needed); a palette's rule is more specific, so it wins when selected. */
const classicAccent = mode => {
    const block = CLASSIC.slice(CLASSIC.indexOf(mode === 'l' ? '.theme-light {' : '.theme-dark {'));
    const get = k => block.match(new RegExp(`--accent-${k}: ([^;]+);`))[1];
    return { '--accent-h': get('h'), '--accent-s': get('s'), '--accent-l': get('l') };
};
const important = (sel, vars, mode) =>
    `${sel} {\n` + Object.entries({ ...vars, '--text-on-accent': vars['--text-on-accent'] || `var(--color-${mode}-gray-10)` })
        .map(([k, v]) => `    ${k}: ${v} !important;`).join('\n') + '\n}\n';
scss += `\n/*────────── Use Palette Accent ──────────*/\n`;
for (const [mode, key] of [['l', 'light'], ['d', 'dark']]) {
    scss += `\n/* Primary Classic, ${key} */\n` + important(`body.theme-${key}.palette-accent`, classicAccent(mode), mode);
    for (const [name, p] of Object.entries(PALETTES)) {
        const v = build(p[key], mode, p);
        const acc = { '--accent-h': v['--accent-h'], '--accent-s': v['--accent-s'], '--accent-l': v['--accent-l'],
                      ...(p[key].onAccent && { '--text-on-accent': p[key].onAccent }) };
        scss += `\n/* ${p.label}, ${key} */\n` + important(sel(key, name, '.palette-accent'), acc, mode);
    }
}

fs.writeFileSync(OUT, scss);
console.log(`wrote ${path.relative(ROOT, OUT)} (${Object.keys(PALETTES).join(', ')})`);
