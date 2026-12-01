---
name: RECONNECT
description: A quiet, nature-led space for focus, learning and life beyond the screen.
colors:
  forest: "#20382b"
  deep: "#14271e"
  shell: "#172c21"
  sage: "#a3b899"
  lime: "#dce9b8"
  lime-hover: "#edf3d5"
  ivory: "#f5f2e8"
  ink: "#26382b"
  secondary-ink: "#526848"
  muted: "#596650"
  line: "#d8ddce"
  card: "#fbf9f1"
  task-paper: "#f8f7ef"
  focus-paper: "#f0f0e4"
  tool-surface: "#e8ecdd"
  field-line: "#c8d2bc"
  focus-ring: "#a0ab53"
  field-focus: "#6f895c"
  action-ink: "#182b20"
  outline-light: "#d9e1c5"
  outline-ink: "#2f4932"
  outline-line: "#8b9d79"
  outline-hover: "#e5ead8"
  active-filter: "#334d34"
  tag-surface: "#e9ecdf"
typography:
  display:
    fontFamily: "Bodoni, Georgia, serif"
    fontSize: "clamp(4.5rem, 6.8vw, 6rem)"
    fontWeight: 400
    lineHeight: 0.99
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "Bodoni, Georgia, serif"
    fontSize: "3.15rem"
    fontWeight: 500
    lineHeight: 1.2
    letterSpacing: "-0.035em"
  title:
    fontFamily: "Manrope, Arabic, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 700
    lineHeight: 1.08
    letterSpacing: "-0.02em"
  body:
    fontFamily: "Manrope, Arial, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.65
  label:
    fontFamily: "Manrope, Arial, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 700
    lineHeight: 1.4
  timer:
    fontFamily: "Manrope, Arial, sans-serif"
    fontSize: "4rem"
    fontWeight: 400
    lineHeight: 1.2
    letterSpacing: "-0.045em"
  arabic:
    fontFamily: "Arabic, Manrope, sans-serif"
    fontWeight: 400
    lineHeight: 1.65
  arabic-headline:
    fontFamily: "Arabic, Manrope, sans-serif"
    fontWeight: 500
    lineHeight: 1.55
    letterSpacing: "0"
rounded:
  detail: "4px"
  field-small: "5px"
  image: "8px"
  field: "9px"
  inset: "12px"
  surface: "14px"
  chip: "30px"
  pill: "100px"
  circle: "50%"
spacing:
  compact: "8px"
  control-gap: "12px"
  field-gap: "16px"
  medium: "20px"
  action-inline: "24px"
  card-inset: "28px"
  wide: "35px"
  tool-gap: "50px"
  section-mobile: "60px"
  section-tablet: "80px"
  section-desktop: "110px"
components:
  button-primary:
    backgroundColor: "{colors.lime}"
    textColor: "{colors.action-ink}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "13px 24px"
  button-primary-hover:
    backgroundColor: "{colors.lime-hover}"
    textColor: "{colors.action-ink}"
  button-outline:
    backgroundColor: "transparent"
    textColor: "#f2f1e1"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "13px 24px"
  button-outline-dark:
    backgroundColor: "transparent"
    textColor: "{colors.outline-ink}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "13px 24px"
  button-outline-dark-hover:
    backgroundColor: "{colors.outline-hover}"
    textColor: "{colors.forest}"
  icon-button:
    backgroundColor: "transparent"
    rounded: "{rounded.circle}"
    width: "40px"
    height: "40px"
  search-field:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.field}"
    padding: "0 18px"
  filter-chip:
    backgroundColor: "transparent"
    textColor: "#56694b"
    rounded: "{rounded.chip}"
    padding: "7px 15px"
  filter-chip-active:
    backgroundColor: "{colors.active-filter}"
    textColor: "#f4f4e5"
  resource-tag:
    backgroundColor: "{colors.tag-surface}"
    textColor: "#596d4f"
    rounded: "{rounded.detail}"
    padding: "3px 8px"
  gateway-card:
    backgroundColor: "{colors.card}"
    textColor: "{colors.ink}"
    rounded: "{rounded.surface}"
    padding: "11px 11px 18px"
  task-panel:
    backgroundColor: "{colors.task-paper}"
    textColor: "#2c412c"
    rounded: "{rounded.inset}"
    padding: "27px 25px"
  calculator:
    backgroundColor: "{colors.tool-surface}"
    rounded: "{rounded.surface}"
    padding: "45px 50px"
---

# Design System: RECONNECT

## Overview

**Creative North Star: "Forest and Ivory"**

RECONNECT feels like a quiet garden beside a place of study. Deep green fields, warm paper, lightly curved controls and generous photographic space support a humane transition from browsing toward a useful intention. Editorial English headlines provide expression; compact, readable tools provide practical direction.

The implemented world pairs living, sunlit and woodland photography with calm interfaces for learning, planning and focused work. The organic leaf mark recurs as a small brand signature. Activity belongs to the person using this device: empty charts and zero counts are valid states, and local progress should remain visually honest. This document records the current build; the homepage composition belongs to `.impeccable/surfaces/home.md`.

**Key Characteristics:**

- Forest fields and warm ivory with sage and soft lime accents.
- Bodoni Moda editorial expression, Manrope controls and Noto Sans Arabic.
- Generous reading space paired with useful, compact tools.
- Photographic nature and student life with live interface text.
- Equivalent care for responsive, RTL, keyboard and reduced-motion use.

Evidence: `src/styles/index.css` including its final readability overrides; `src/components/ui.tsx`; `src/components/layout/Shell.tsx`; `src/pages/Home.tsx`; `src/pages/ResourceDirectory.tsx`; `src/pages/FocusRoom.tsx`; the timer, task manager and calculator feature components; and desktop, mobile focus and Arabic home captures in `.impeccable/review/`. Product constraints come from `PRODUCT.md`. Font identities are confirmed by `public/fonts/*-LICENSE.txt`.

## Colors

The palette is botanical and warm: forest anchors, sage softens and pale lime directs action. Frontmatter values are normative; the sidecar's synthesized tonal strips are browsing aids, not additional implementation tokens.

### Primary

- **Forest** grounds broad statement sections and the identity of the platform.
- **Deep Forest** supports photography and immersive focus backgrounds.
- **Shell Green** frames navigation and footer content.
- **Soft Lime** identifies primary actions and selection highlights; its lighter hover sibling signals response.

### Secondary

- **Sage** colors leaves, supporting icons and quiet nature accents.
- **Active Filter Green** provides a filled selected state for directory categories.

### Neutral

- **Warm Ivory** is the principal canvas and light text over dark scenes.
- **Paper Card**, **Task Paper** and **Focus Paper** distinguish resources, working panels and the focus page without cooling the palette.
- **Tool Surface** is a pale green paper plane for the balance calculator.
- **Ink** is the dark reading color; **Secondary Ink** is the final readable secondary color used across tools and supporting content. **Muted** is a source custom property also used in the select-arrow artwork; it does not replace later secondary-text overrides.
- **Line** and **Field Line** separate content or delimit controls. **Focus Ring** and **Field Focus** make keyboard location visible.
- **Action Ink**, the outline tokens and **Tag Surface** complete control and metadata states.

**The Readable Quiet Rule.** Secondary information stays legible; preserve the final stylesheet's contrast and text-size overrides when extending an earlier component rule.

## Typography

**Display Font:** Bodoni Moda, registered locally as `Bodoni`, with Georgia and serif fallbacks. Its self-hosted face supports weights (400–600).

**Body Font:** Manrope, with Arial and sans-serif fallbacks. Its self-hosted face supports weights (400–800).

**Arabic Font:** Noto Sans Arabic, registered locally as `Arabic`, with Manrope and sans-serif fallbacks. Its self-hosted face supports weights (400–700). The Latin wordmark retains Bodoni in both languages.

**Character:** English pairs a high-contrast editorial serif with a clear, friendly sans serif. Arabic switches both reading and display roles to its native face, allowing extra line height and removing Latin tracking.

### Hierarchy

- **Display:** The frontmatter display role describes the desktop hero. Below the mobile breakpoint its scale becomes `clamp(3.65rem, 11vw, 4.7rem)` and line height (1.04); narrow phones use (3.35rem). This scale is for expressive headlines, not tool labels.
- **Headline:** The common section heading role sits below the hero. Editorial pairings also use (3.6rem) and introductory page headings (4.6rem); mobile examples reduce to (2.6rem) and (3.15rem) respectively.
- **Title:** Resource names use the sans-serif title role. Photographic gateway titles retain the display family at (1.8rem), while the task-manager heading uses (2rem).
- **Body:** The base reading role uses the frontmatter body scale. Editorial paragraphs have generous line height (1.9) and widths around (470px); directory descriptions reach (540px). The final cascade promotes gateway, editorial, resource, challenge, story and activity reading text to (1rem).
- **Label:** Main actions use the label role. The final cascade gives timer modes, task text, tool fields, category filters and resource tags a readable size (0.875rem). Supporting task metadata uses (0.75rem). Some footer, copyright and decorative captions are smaller; those are contextual details, not the default for new controls.
- **Timer:** Tabular sans-serif digits stay left-to-right in both locales. The main timer role grows in Zen mode to (5rem); mobile ordinary and Zen views use (3.6rem) and (4rem).
- **Arabic:** Global headings use zero letter spacing and line height (1.55), with responsive per-surface adjustments. The desktop Arabic hero uses (4.6rem / 1.45), reducing on mobile to (3.1rem / 1.5).

**The Native Script Rule.** Use the Arabic face and logical layout for Arabic; preserve the Latin wordmark and left-to-right timer digits.

## Layout

The shared content container is centered with a maximum width (1320px) and desktop gutters totaling (96px). The header uses its own wider frame with maximum width (1440px). Sections breathe vertically, using the desktop, tablet and mobile section steps in frontmatter. Working surfaces are denser than the editorial narrative while retaining clear grouping and visible labels.

The CSS uses wide-screen enhancement at (1600px), then adjustments at maximum widths (1250px), (1000px), (700px) and (370px). Container gutters total (64px) below the first breakpoint, (40px) on mobile and (32px) on narrow phones. At (1000px), navigation becomes an expandable full-width menu; the header height changes from (84px) to (74px), then (68px) on mobile.

Desktop editorial pairs and the focus workspace use two columns. Directories use two columns of ruled resource entries, becoming one column on mobile. The four photographic gateways become two columns on tablet and mobile; their overlap with the homepage hero is a surface-specific composition. Environment choices use six columns on desktop and two on mobile. Focus tools stack vertically on mobile, with the timer above the paper task panel. Do not impose the homepage's overlap or photograph on every future screen.

RTL uses logical margins, padding and inline positioning, mirrors relevant content order and photo shading, and moves the select indicator. User-entered text wraps within available width. Zen mode covers the viewport, uses dynamic viewport height and allows overflow rather than clipping controls.

## Elevation & Depth

Depth comes mainly from alternating forest and paper planes, photographic shade, borders and restrained soft shadows. Cards do not all need elevation: directory resources use dividers, and the calculator is a flat tonal surface. Translucency appears in small photo annotations and scene overlays rather than across routine forms.

### Shadow Vocabulary

- **Paper Lift** (`0 12px 32px rgba(26, 43, 27, 0.08)`): the shared gateway-card shadow, exposed by `--shadow`.
- **Settings Float** (`0 15px 45px #10211466`): the timer settings form above the immersive scene.
- **Menu Float** (`0 20px 30px #16281d35`): the expanded navigation below the compact header.
- **Session Notice** (`0 10px 40px #10211435`): the completion notice that floats over page content.

**The Paper and Field Rule.** Use tonal surfaces and fine lines for ordinary grouping; reserve soft lift for cards and content that actually floats.

## Shapes

Surfaces and photographs are gently curved: shared card and workspace corners use the surface radius, inset paper panels use the inset radius and nested images use the image radius from frontmatter. Search controls use the field radius; compact form controls use the smaller field radius. Text buttons and category choices are pill-shaped, icon actions are circular and metadata tags have modest detail corners.

Fine borders are part of the vocabulary: divider lines structure directories and tasks, while outline buttons remain visible against both light and dark surfaces. The organic leaf and the hero's curved underline provide restrained natural detail. The circular progress ring is a signature functional shape, not an ornament to repeat on unrelated content.

## Components

### Buttons

Friendly pills with enough room for a label and a small line icon. The canonical primary action uses the lime fill, dark action ink, label typography and padding recorded in frontmatter, with a minimum height (48px). Hover lightens the fill. Dark-scene outline actions use a pale border and pale text; light-scene outlines use green text and border. The smaller button variant has minimum height (42px) and padding (10px 17px). Disabled buttons reduce opacity to (0.42) and lose the pointer cursor.

Every keyboard target inherits a visible outline (3px) offset (5px). Fields use their own outline (2px) offset (3px). Link buttons gently follow a fine pointer only when reduced motion is not requested; ordinary button states remain usable without that motion. Icons are actual inline SVGs with accessible labels when the action has no visible text.

### Chips

Category filters are wrapping pill buttons with a green filled selected state and `aria-pressed`. Resource metadata tags are quieter, flat paper rectangles with small curved corners; they are text, not buttons. A recommended-resource tag has a pale green fill and a small SVG accent. Task filters instead use an underline and count, preserving the surrounding paper plane.

### Cards / Containers

Photographic gateways use warm card paper, a nested image, an overlapping green icon tile, an editorial title and a round arrow. The card is one link. It lifts slightly on hover (7px) and increases image saturation, with focus supplied by the shared outline. The task panel uses inset warm paper and tighter working density. The calculator is a two-column pale tonal container with a lower spanning result row. Directory entries use top rules rather than adding a card border and shadow to every item.

### Inputs / Fields

Search is an outlined flex row containing a visible SVG search symbol and a label connected to the input; its desktop minimum height is (54px), mobile (48px). Tool inputs use restrained strokes and transparent or paper backgrounds. The task-title input is an underline within its row; priority and estimate fields keep visible labels. Number inputs use tabular numerals, ranges have explicit accessible names and selections retain native keyboard operation. Required and bounded inputs use native validation; there is no separate custom error-component system to inherit.

### Navigation

The forest header contains the leaf wordmark, compact Manrope route links, a selected green pill and a language control. Hover adds a faint light-green plane. The compact menu expands below the header, exposes `aria-expanded`, closes when a route is selected and restores trigger focus on Escape. A skip link appears on keyboard focus; route changes can move focus to the main region. The footer extends the same dark plane and groups quieter links by intention.

### Focus Timer and Zen Workspace

The timer pairs an outlined circular SVG progress ring with tabular digits, a brief humane cue, selectable modes, reset, a primary start/pause action and settings. The homepage and Focus Room share its state rather than displaying a decorative timer image. Ambient sound starts through an explicit play action. Environment choices show a selected outline and check mark. Task completion uses a checked green square and struck-through title; an active intention uses emphasis without a competing bright accent.

Zen mode removes surrounding chrome and secondary task controls, centers the timer against the selected scene and keeps a visible exit action. The implemented fallback is an accessible modal workspace: entry focuses Exit, Tab and Shift+Tab stay among visible workspace controls, and Escape or Exit returns to the trigger. Fullscreen failure still leaves the usable viewport workspace. Settings are hidden in Zen mode.

Motion supports orientation: controls transition in roughly (0.22–0.35s), gateway lift uses (0.4s) and the shared easing is `cubic-bezier(0.19, 1, 0.22, 1)`. Home reveals, gentle photo parallax and word-color progression respect reduced motion. With reduced motion, durations collapse to (0.01ms), initial copy is visible, image transforms are removed and smooth scrolling is disabled. Preserve these alternatives when adding movement.

## Do's and Don'ts

### Do:

- **Do** use forest, warm paper, sage and soft lime according to their implemented roles.
- **Do** pair editorial English display type with readable Manrope tools and native Arabic typography.
- **Do** apply the final contrast and text-size overrides when reusing a component.
- **Do** keep meaningful copy and controls as live interface elements over separate image assets.
- **Do** preserve logical RTL layout, visible focus, keyboard containment and reduced-motion alternatives.
- **Do** show real browser-local activity and comfortable empty states.

### Don't:

- **Don't** replace the established nature and warm-paper identity with unrelated accent palettes or decorative type.
- **Don't** render routine reading text or task labels at the earlier, superseded small sizes.
- **Don't** turn every directory entry or tool grouping into a raised photographic card.
- **Don't** use animation or automatic audio as a requirement for using a tool.
- **Don't** invent community counts, completed activity or perfect-streak pressure to fill empty space.
- **Don't** encode translated headings with Latin tracking or force timer digits into RTL order.
