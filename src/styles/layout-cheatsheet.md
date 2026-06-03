# Layout & CSS Cheat Sheet

A plain-English guide to the CSS and Tailwind classes used in this project.
Aimed at beginners. Best-practice notes are marked **Best practice:**.

---

## The Big Picture: How a Page Is Built

Think of your page as a series of nested boxes.  
The outermost box is the full screen. Inside it, you place a narrower "content column" to
keep text readable. Inside *that*, you place your sections and cards.

```
┌─────────────────────────── full screen ───────────────────────────┐
│  padding (px-6)                                                    │
│  ┌──────────────── max-width content column (max-w-6xl) ────────┐ │
│  │                                                               │ │
│  │  ┌──── card ────┐   ┌──── card ────┐                        │ │
│  │  │              │   │              │                        │ │
│  │  └──────────────┘   └──────────────┘                        │ │
│  └───────────────────────────────────────────────────────────── ┘ │
└───────────────────────────────────────────────────────────────────┘
```

---

## Tailwind Basics

Tailwind works by putting small, single-purpose CSS class names directly on your HTML/JSX.
Instead of writing a separate `.css` file full of rules, you compose styles inline.

Each class maps to roughly one CSS property:

| Tailwind class | What it does in CSS |
|---|---|
| `p-8` | `padding: 2rem` |
| `text-center` | `text-align: center` |
| `bg-white` | `background-color: white` |

**Best practice:** Tailwind is "mobile-first". Write styles for small screens first,
then use prefixes like `md:` to override on larger screens.

---

## Spacing: Padding & Margin

Spacing is the single biggest factor in whether a layout looks professional or amateur.

### Padding — space *inside* an element

```
px-6   →  padding-left + padding-right: 1.5rem
py-16  →  padding-top + padding-bottom: 4rem
p-8    →  padding on all four sides: 2rem
p-3    →  padding on all four sides: 0.75rem
```

**Best practice:** Always add horizontal padding (`px-`) to your outermost content
wrapper. Without it, text will touch the screen edge on mobile — a classic beginner mistake.

### Margin — space *outside* an element (pushes away from neighbours)

```
mb-4   →  margin-bottom: 1rem
mb-12  →  margin-bottom: 3rem
mx-auto  →  margin-left: auto; margin-right: auto  (centres the element horizontally)
gap-6  →  (inside a grid or flex container) 1.5rem space between children
gap-3  →  0.75rem space between children
```

**Best practice:** Use `gap` inside flex/grid containers to space children — it's
cleaner than adding `margin` to every child individually.

---

## Width & Centering

### Constraining width

Long lines of text are hard to read. A comfortable line length is 60–80 characters
(roughly 40–65rem). Always constrain your content column.

```
max-w-6xl   →  max-width: 72rem (1152px)  — the outer content column
max-w-2xl   →  max-width: 42rem (672px)   — narrower, for body text
```

### Centering a block element

`mx-auto` only works when the element has a width narrower than its parent.
It tells the browser to split the leftover space equally on both sides.

```
max-w-6xl mx-auto   →  constrain width, then centre it
```

**Best practice:** Every page should have one "content column" wrapper with a `max-w-*`
and `mx-auto`. Nest narrower wrappers inside it for body copy.

---

## Height & Full-Screen Layouts

```
min-h-screen  →  min-height: 100vh  (at least as tall as the browser window)
```

Use `min-h-screen` rather than `h-screen` on your outermost wrapper.  
`h-screen` forces *exactly* 100vh — content that overflows gets clipped.  
`min-h-screen` allows the page to grow taller if the content needs it.

---

## Backgrounds & Gradients

```
bg-white               →  background-color: white
bg-green-100           →  a very light green
bg-linear-to-b         →  linear gradient going top → bottom
from-blue-50 to-green-50  →  gradient starts at a pale blue, ends at a pale green
```

**Best practice:** Subtle gradients (very light tones, similar hues) look polished.
High-contrast gradients usually look garish. When in doubt, use a solid colour.

---

## Flexbox: Aligning Things in a Row

`flex` turns an element into a "flex container". Its direct children line up in a row
(by default) and you can control how they align and space out.

```
flex            →  display: flex  (children sit side by side)
items-center    →  align-items: center  (vertically centre children)
gap-3           →  1.5rem space between each child
```

Example from the card header (icon + heading side by side, vertically centred):
```jsx
<div className="flex items-center gap-3">
  <IconWrapper />
  <h2>Annual Savings</h2>
</div>
```

**Best practice:** Use flex for one-dimensional layouts (a row of icons, a nav bar).
Use grid for two-dimensional layouts (a card grid, a form with labels and inputs).

---

## CSS Grid: Multi-Column Layouts

```
grid               →  display: grid
md:grid-cols-2     →  on medium screens and above, split into 2 equal columns
gap-6              →  1.5rem gutter between grid cells
```

The `md:` prefix means "apply this only on screens ≥ 768px wide". On smaller screens
the grid defaults to a single column — cards stack vertically. This is mobile-first
responsive design.

**Best practice:** Don't hard-code column counts for mobile. Let content stack
naturally on small screens, then introduce columns at `md:` or `lg:`.

---

## Cards: Visual Grouping

Cards are boxes that visually group related content. The key properties are:

```
bg-white              →  white background (lifts off the page background)
rounded-lg            →  border-radius: 0.5rem  (softly rounded corners)
p-8                   →  generous internal padding
shadow-lg             →  a pronounced drop shadow (gives depth)
border-2 border-green-200  →  a 2px coloured border (adds subtle colour accent)
```

**Best practice:** Use the combination of white background + shadow to make cards
"float" off the page. Don't use both a heavy border *and* a heavy shadow — pick one
as the dominant treatment.

---

## Typography Utility Classes

```
text-[3rem]         →  font-size: 3rem (arbitrary value in square brackets)
text-[1.25rem]      →  font-size: 1.25rem
leading-tight       →  line-height: 1.25  (compact, good for large headings)
leading-none        →  line-height: 1     (no extra space, for display numbers)
text-center         →  text-align: center
text-green-600      →  a mid-tone green colour for text
```

**Best practice:** Large display text (hero headings, big numbers) benefits from
`leading-tight` or `leading-none` — default line-height looks too spacious at big sizes.
Body text should keep a comfortable `leading-relaxed` (1.625) for readability.

---

## Icon Sizing

```
w-8 h-8   →  width: 2rem; height: 2rem  (32px icon)
rounded-full  →  border-radius: 9999px  (makes a square div into a circle)
```

A common pattern: wrap an icon in a circle of the same colour family:

```jsx
<div className="bg-green-100 p-3 rounded-full">
  <PoundSterling className="w-8 h-8 text-green-600" />
</div>
```

This creates a coloured "badge" around the icon.

---

## theme.css: Design Tokens

### CSS Custom Properties (Variables)

Variables let you define a value once and reuse it everywhere.
If you change the variable, every element using it updates automatically.

```css
:root {
  --primary: #030213;   /* define it */
}

button {
  color: var(--primary);  /* use it */
}
```

`:root` means "applies globally to the whole page" — it's where you store
design-wide values like colours, font sizes, and border radii.

### The Colour Token System

Rather than scattering hex codes across your CSS, this project names colours by
*role*, not *value*:

| Token | Role |
|---|---|
| `--background` | Page background |
| `--foreground` | Default text colour |
| `--primary` | Main brand colour (buttons, links) |
| `--muted-foreground` | Secondary/subdued text |
| `--card` | Card background |
| `--border` | Subtle dividing lines |
| `--destructive` | Errors, delete actions |

**Best practice:** Never hardcode colours like `#d4183d` directly on elements.
Always go through a token (`var(--destructive)`). This makes redesigns and dark mode
trivial to implement.

### oklch() Colours

`oklch(lightness chroma hue)` is a modern colour format that's more predictable than
hex or `hsl`. The values mean:

- **lightness**: 0 = black, 1 = white
- **chroma**: 0 = grey, higher = more vivid
- **hue**: 0–360 degrees around the colour wheel

You don't need to write these by hand — design tools export them for you.

### Dark Mode

```css
.dark {
  --background: oklch(0.145 0 0);  /* near-black */
  --foreground: oklch(0.985 0 0);  /* near-white */
}
```

The `.dark` class overrides all the colour tokens. To enable dark mode, add the
`dark` class to the `<html>` element. Every component automatically inherits the
new values — no individual component changes needed.

```css
@custom-variant dark (&:is(.dark *));
```

This line teaches Tailwind what `dark:` means — "apply this style when the element
is inside a `.dark` parent".

### @theme inline

```css
@theme inline {
  --color-primary: var(--primary);
}
```

This is Tailwind v4 specific. It bridges your CSS variables into Tailwind's utility
system so you can write `text-primary`, `bg-muted`, etc. in your JSX and have them
resolve to your custom tokens automatically.

### @layer base

```css
@layer base {
  h1 { font-size: var(--text-2xl); }
}
```

`@layer base` sets sensible defaults for bare HTML elements (h1, h2, p, button).
Because it's in a layer, any Tailwind utility class you add later (`text-[3rem]`,
`text-sm`) automatically wins over it — no `!important` needed.

### @apply

```css
body {
  @apply bg-background text-foreground;
}
```

`@apply` lets you use Tailwind utility classes *inside* a CSS file. It's handy for
base styles where you can't add class names to the HTML directly.

---

## Quick Reference: Common Responsive Prefixes

| Prefix | Min screen width | Typical use |
|---|---|---|
| *(none)* | 0px | Mobile — your default |
| `sm:` | 640px | Large phones |
| `md:` | 768px | Tablets |
| `lg:` | 1024px | Laptops |
| `xl:` | 1280px | Desktops |

Always write the mobile style first, then override with `md:` etc.

---

## UI Best Practice Summary

1. **Constrain line length.** Wrap body content in `max-w-2xl` or similar. Long lines exhaust readers.
2. **Breathe.** Generous padding (`py-16`, `p-8`) makes layouts feel spacious and professional. Cramped spacing looks amateurish.
3. **Pad the edges.** Always add `px-4` or `px-6` so content never touches the screen edge on mobile.
4. **Stack on mobile, grid on desktop.** Default to a single column; introduce `md:grid-cols-2` only on larger screens.
5. **Use tokens for colour.** Never hardcode hex values on elements — go through CSS variables.
6. **Limit your colour palette.** Pick one brand colour and use it at different lightness levels. Avoid mixing unrelated hues.
7. **Consistent border-radius.** Stick to one `rounded-*` size for cards and a different one for small elements (buttons, badges). Mixing sizes looks inconsistent.
8. **Shadow or border, not both.** Use a shadow to lift a card, or a coloured border for accent — using both at full strength is visually noisy.
9. **Typography hierarchy.** Your heading should be noticeably larger than body text. Three distinct sizes (heading, subheading, body) is plenty for most pages.
10. **Test at 375px wide.** That's an iPhone SE — the most constrained common screen. If it looks good there, it'll look good everywhere.
