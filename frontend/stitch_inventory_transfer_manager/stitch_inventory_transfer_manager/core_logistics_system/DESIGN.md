---
name: Core Logistics System
colors:
  surface: '#f8f9ff'
  surface-dim: '#cbdbf5'
  surface-bright: '#f8f9ff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#eff4ff'
  surface-container: '#e5eeff'
  surface-container-high: '#dce9ff'
  surface-container-highest: '#d3e4fe'
  on-surface: '#0b1c30'
  on-surface-variant: '#444653'
  inverse-surface: '#213145'
  inverse-on-surface: '#eaf1ff'
  outline: '#757684'
  outline-variant: '#c4c5d5'
  surface-tint: '#3755c3'
  primary: '#00288e'
  on-primary: '#ffffff'
  primary-container: '#1e40af'
  on-primary-container: '#a8b8ff'
  inverse-primary: '#b8c4ff'
  secondary: '#516070'
  on-secondary: '#ffffff'
  secondary-container: '#d5e4f8'
  on-secondary-container: '#576676'
  tertiary: '#611e00'
  on-tertiary: '#ffffff'
  tertiary-container: '#872d00'
  on-tertiary-container: '#ffa583'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#dde1ff'
  primary-fixed-dim: '#b8c4ff'
  on-primary-fixed: '#001453'
  on-primary-fixed-variant: '#173bab'
  secondary-fixed: '#d5e4f8'
  secondary-fixed-dim: '#b9c8db'
  on-secondary-fixed: '#0e1d2b'
  on-secondary-fixed-variant: '#3a4858'
  tertiary-fixed: '#ffdbce'
  tertiary-fixed-dim: '#ffb59a'
  on-tertiary-fixed: '#380d00'
  on-tertiary-fixed-variant: '#802a00'
  background: '#f8f9ff'
  on-background: '#0b1c30'
  surface-variant: '#d3e4fe'
typography:
  display:
    fontFamily: Inter
    fontSize: 30px
    fontWeight: '700'
    lineHeight: 38px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
    letterSpacing: -0.01em
  headline-md:
    fontFamily: Inter
    fontSize: 20px
    fontWeight: '600'
    lineHeight: 28px
  body-lg:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  body-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  table-header:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 16px
    letterSpacing: 0.05em
  label-md:
    fontFamily: Inter
    fontSize: 13px
    fontWeight: '500'
    lineHeight: 18px
  label-sm:
    fontFamily: Inter
    fontSize: 11px
    fontWeight: '600'
    lineHeight: 14px
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  unit: 4px
  container-margin: 24px
  gutter: 16px
  sidebar-width: 260px
  table-row-height: 48px
---

## Brand & Style

The design system is engineered for high-efficiency enterprise environments where accuracy and speed of information processing are paramount. It adopts a **Modern Corporate** aesthetic with a lean toward **Minimalism**, stripping away non-essential decorative elements to focus entirely on data utility.

The personality is authoritative, reliable, and precise. The interface should evoke a sense of organized stability, reducing the cognitive load of users managing complex inventory movements. It utilizes high-contrast ratios and a rigid structural alignment to ensure that critical status updates are immediately actionable.

## Colors

The palette is anchored by a deep primary blue to establish trust and professional hierarchy. 

- **Primary (#1E40AF):** Used for primary actions, active navigation states, and key brand touchpoints.
- **Secondary (#DBEAFE):** Used for subtle backgrounds, hover states on light elements, and as a tint for selected rows.
- **Surface:** The background is a clean white (#FFFFFF) to maximize contrast.
- **Neutral:** A range of grays from Slate-50 (#F8FAFC) for backgrounds to Slate-900 (#0F172A) for primary text.
- **Status:** Semantically mapped colors for immediate recognition of inventory states: Yellow for Pending, Blue for In Transit, Green for Completed, and Red for Failed/Alert.

## Typography

This design system utilizes **Inter** across all levels to ensure maximum legibility at small sizes, which is critical for dense inventory tables. 

The scale prioritizes a "Table-First" approach. Data points within grids use `body-md` (14px) for the best balance of density and readability. Numerical data and SKU references should use `label-md` with tabular lining figures if available. Secondary information or metadata should utilize `label-sm` in a medium gray tone to maintain visual hierarchy.

## Layout & Spacing

The design system employs a **Fixed-Fluid hybrid grid**. 
- **Navigation:** A fixed 260px left sidebar persists globally.
- **Content Area:** A fluid container with a max-width of 1600px for large desktop views to prevent excessive line lengths in data tables.
- **Spacing Rhythm:** Based on a 4px baseline grid. Standard component padding is 12px or 16px.

For mobile and tablet, the sidebar collapses into a hamburger menu or a slim icon-only rail (64px). Tables reflow into stacked cards on screens smaller than 768px.

## Elevation & Depth

To maintain a "Clean and Functional" style, this design system minimizes the use of heavy shadows. 

- **Tonal Layers:** Depth is primarily communicated through background color shifts. The main page background is a light gray (#F1F5F9), while cards and data containers are pure white (#FFFFFF) with a 1px border (#E2E8F0).
- **Subtle Shadows:** Only "Level 1" shadows are used for floating elements like dropdowns or modals (0px 4px 6px -1px rgba(0, 0, 0, 0.1)).
- **Focus States:** High-visibility focus rings (2px offset, Primary Blue) are mandatory for accessibility in keyboard-heavy workflows.

## Shapes

The design system uses "Soft" geometry. 
- **Standard UI Elements:** Buttons, input fields, and checkboxes use a 0.25rem (4px) radius. This provides a modern feel without appearing too casual or "bubbly."
- **Data Cards:** Use `rounded-lg` (0.5rem) to subtly distinguish dashboard sections from the more rigid data tables.
- **Status Badges:** Use a pill-shape (full radius) to instantly differentiate them from interactive buttons.

## Components

### Left Sidebar
The primary navigation uses a dark neutral or deep blue background. Active states are indicated by a 4px left-accent border in a lighter blue and a semi-transparent white hover overlay.

### Data Tables
Tables are the core of the system. 
- **Headers:** Sticky headers with a light gray background (#F8FAFC) and `table-header` typography.
- **Rows:** 48px height for density. Subtle divider lines (1px, #F1F5F9). No alternating zebra stripes; use hover states instead.
- **Cells:** Vertical alignment is centered. Numeric data is right-aligned.

### Status Badges
Small, high-contrast indicators. Use a "Subtle" style: a light background version of the status color with high-contrast text (e.g., Pending: Light Yellow BG / Dark Brown Text).

### Card-Based Metrics
Used for dashboard overviews. Each card includes a `label-md` title, a `display` size value, and a small trend indicator or sparkline. 

### Inputs & Buttons
- **Primary Buttons:** Solid Primary Blue with white text.
- **Secondary Buttons:** White background with 1px gray border.
- **Inputs:** 40px height, clear placeholder text, and error states using the "Failed" status color for borders and helper text.