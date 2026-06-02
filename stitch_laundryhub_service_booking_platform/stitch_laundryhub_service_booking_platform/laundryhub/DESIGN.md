---
name: LaundryHub
colors:
  surface: '#f8f9fa'
  surface-dim: '#d9dadb'
  surface-bright: '#f8f9fa'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f3f4f5'
  surface-container: '#edeeef'
  surface-container-high: '#e7e8e9'
  surface-container-highest: '#e1e3e4'
  on-surface: '#191c1d'
  on-surface-variant: '#444651'
  inverse-surface: '#2e3132'
  inverse-on-surface: '#f0f1f2'
  outline: '#757682'
  outline-variant: '#c5c5d3'
  surface-tint: '#4059aa'
  primary: '#00236f'
  on-primary: '#ffffff'
  primary-container: '#1e3a8a'
  on-primary-container: '#90a8ff'
  inverse-primary: '#b6c4ff'
  secondary: '#45607e'
  on-secondary: '#ffffff'
  secondary-container: '#c1dcff'
  on-secondary-container: '#46617f'
  tertiary: '#003211'
  on-tertiary: '#ffffff'
  tertiary-container: '#004b1e'
  on-tertiary-container: '#22c55e'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#dce1ff'
  primary-fixed-dim: '#b6c4ff'
  on-primary-fixed: '#00164e'
  on-primary-fixed-variant: '#264191'
  secondary-fixed: '#d0e4ff'
  secondary-fixed-dim: '#adc9eb'
  on-secondary-fixed: '#001d35'
  on-secondary-fixed-variant: '#2d4965'
  tertiary-fixed: '#6bff8f'
  tertiary-fixed-dim: '#4ae176'
  on-tertiary-fixed: '#002109'
  on-tertiary-fixed-variant: '#005321'
  background: '#f8f9fa'
  on-background: '#191c1d'
  surface-variant: '#e1e3e4'
typography:
  headline-xl:
    fontFamily: Inter
    fontSize: 40px
    fontWeight: '700'
    lineHeight: 48px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Inter
    fontSize: 32px
    fontWeight: '700'
    lineHeight: 40px
    letterSpacing: -0.02em
  headline-lg-mobile:
    fontFamily: Inter
    fontSize: 28px
    fontWeight: '700'
    lineHeight: 34px
    letterSpacing: -0.01em
  headline-md:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  label-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '500'
    lineHeight: 20px
    letterSpacing: 0.01em
  label-sm:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 16px
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  base: 4px
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 40px
  2xl: 64px
  gutter: 16px
  margin-mobile: 16px
  margin-desktop: 32px
  max-width: 1280px
---

## Brand & Style
The design system is anchored in the concept of "Effortless Purity." It serves a modern Ghanaian audience that values time, reliability, and technical sophistication. The aesthetic is a refined **Corporate / Modern** style with a strong **SaaS lean**, emphasizing high-quality execution over decorative flourish.

The emotional response should be one of immediate relief and trust. By utilizing generous whitespace, a structured card-based layout, and a crisp "startup" aesthetic, the interface communicates that the user’s items are in professional hands. The visual language is intentionally breathable to mirror the freshness of clean laundry.

## Colors
The palette is built on a foundation of "Trust Blue" and "Freshness Green."

- **Primary (#1E3A8A):** A deep, authoritative blue used for key actions, brand moments, and primary navigation to establish stability.
- **Secondary (#BFDBFE):** A soft sky blue used for subtle backgrounds, secondary buttons, and active states to provide a sense of lightness.
- **Tertiary/Accent (#22C55E):** A vibrant green reserved for success states, completed orders, and positive feedback loops.
- **Neutral (#F9FAFB):** A clean off-white used for the main canvas to prevent eye strain and maintain a premium feel.

**Dark Mode Implementation:**
When transitioning to dark mode, the neutral background shifts to a deep charcoal (#0F172A). Surface cards should use a slightly lighter slate (#1E293B) to maintain elevation hierarchy. Primary and Success colors remain constant, while text transitions to a high-contrast off-white (#F8FAFC).

## Typography
The typography system utilizes **Inter** exclusively to achieve a functional, systematic, and utilitarian look that feels right at home in a high-end SaaS product.

The scale is designed for high legibility. Headlines use a tighter letter spacing and heavier weights to command attention, while body text is optimized for reading order details and service descriptions. Label styles are frequently used for status indicators (e.g., "In Progress") and metadata, employing a slightly heavier weight to ensure they don't get lost in the layout.

## Layout & Spacing
This design system employs a **Fluid Grid** approach with a 12-column structure for desktop and a 4-column structure for mobile. 

The spacing logic follows an 8pt rhythm, ensuring all components sit harmoniously on the page. 
- **Desktop:** 12 columns, 24px gutters, 32px side margins.
- **Tablet:** 8 columns, 16px gutters, 24px side margins.
- **Mobile:** 4 columns, 16px gutters, 16px side margins.

Content is organized primarily in card containers that span specific column counts (e.g., Service Selection cards span 4 columns on desktop, 12 on mobile). Padding within components should consistently use the `md` (16px) or `lg` (24px) tokens to maintain a feeling of spaciousness.

## Elevation & Depth
Depth is conveyed through **Ambient Shadows** and **Tonal Layers**, avoiding heavy borders to maintain the "clean" startup feel.

The elevation system uses three distinct levels:
1.  **Level 0 (Base):** The #F9FAFB background.
2.  **Level 1 (Card):** White surfaces with a very soft, diffused shadow (0px 4px 20px rgba(30, 58, 138, 0.05)). This is used for order tracking cards and service items.
3.  **Level 2 (Interaction):** Raised state for hovered cards or modals, with a more pronounced shadow (0px 10px 30px rgba(30, 58, 138, 0.12)).

Subtle 1px borders in a very light neutral shade (#E2E8F0) may be used on cards to define edges when background contrast is low, particularly in dark mode.

## Shapes
The shape language is **Rounded**, communicating friendliness and modern accessibility. 

Standard components (Cards, Input Fields) use a 0.5rem (8px) radius. Larger containers or prominent marketing sections utilize 1rem (16px) to emphasize the soft, premium nature of the brand. Buttons and Tags may occasionally use a fully rounded (pill-shaped) style for specific "Action" or "Status" callouts to differentiate them from structural layout elements.

## Components
- **Buttons:** Primary buttons are solid Deep Blue with white text. Secondary buttons use the Soft Sky Blue background with Primary Blue text. Hover states should involve a subtle shift in brightness or a slight elevation increase.
- **Cards:** Cards are the primary vessel for information. They must have a white background, 8px corner radius, and Level 1 elevation. Internal padding is strictly 24px.
- **Input Fields:** Fields use a 1px border (#E2E8F0) and an 8px corner radius. On focus, the border transitions to Primary Blue with a subtle blue outer glow (2px spread).
- **Chips/Status:** For order statuses like "Ready" or "Delivered," use the Fresh Green accent at 10% opacity for the background and 100% opacity for the text, following a pill-shaped geometry.
- **Service Lists:** Lists should be clear and high-contrast, with icons (e.g., washing machine, iron) enclosed in Soft Sky Blue circles to add visual interest without clutter.
- **Bottom Sheets (Mobile):** For quick actions like "Add to Basket," use bottom sheets with a 16px top-corner radius to provide a native-app feel on mobile browsers.