/**
 * @file index.ts
 * @description Main entry point and barrel export for the consolidated `juc-astro` component library.
 *
 * This package mirrors all Drupal 11 Single Directory Components (SDC) from `juc_sdc`:
 *
 * Custom / Layout & Typography (`src/components/custom/`):
 * 1. Group (juc_sdc:group) - Flexbox container grouping component
 * 2. Heading (juc_sdc:heading) - Heading element with responsive typography & styling
 * 3. Text (juc_sdc:text) - Body typography & rich text wrapper
 * 4. Section (juc_sdc:section) - Page section layout & multi-column grid wrapper
 *
 * DaisyUI 5 Components (`src/components/daisyui/`):
 * 5.  DaisyBadge (juc_sdc:daisy-badge)
 * 6.  DaisyButton (juc_sdc:daisy-button)
 * 7.  DaisyCardPricing (juc_sdc:daisy-card-pricing)
 * 8.  DaisyCardTeaser (juc_sdc:daisy-card-teaser)
 * 9.  DaisyCardTestimonial (juc_sdc:daisy-card-testimonial)
 * 10. DaisyCardWithSlots (juc_sdc:daisy-card-with-slots)
 * 11. DaisyDivider (juc_sdc:daisy-divider)
 * 12. DaisyDrawer (juc_sdc:daisy-drawer)
 * 13. DaisyHeroCentered (juc_sdc:daisy-hero-centered)
 * 14. DaisyHeroWithFigure (juc_sdc:daisy-hero-with-figure)
 * 15. DaisyHeroWithFigureSlots (juc_sdc:daisy-hero-with-figure-slots)
 * 16. DaisyList (juc_sdc:daisy-list)
 * 17. ThemeController (juc_sdc:theme_controller)
 * 18. ThemeControllerCircles (juc_sdc:theme_controller_circles)
 * 19. ThemeControllerToggle (juc_sdc:theme_controller_toggle)
 *
 * All components maintain 1:1 props and slot parity with Drupal `juc_sdc` definitions.
 */

// -----------------------------------------------------------------------------
// Custom / Layout & Typography Components (`src/components/custom/`)
// -----------------------------------------------------------------------------
export { default as Group } from './components/custom/Group.astro';
export type { Props as GroupProps } from './components/custom/Group.astro';

export { default as Heading } from './components/custom/Heading.astro';
export type { Props as HeadingProps } from './components/custom/Heading.astro';

export { default as Text } from './components/custom/Text.astro';
export type { Props as TextProps } from './components/custom/Text.astro';

export { default as Section } from './components/custom/Section.astro';
export type { Props as SectionProps } from './components/custom/Section.astro';

// -----------------------------------------------------------------------------
// DaisyUI 5 Components (`src/components/daisyui/`)
// -----------------------------------------------------------------------------
export { default as DaisyBadge } from './components/daisyui/DaisyBadge.astro';
export type { Props as DaisyBadgeProps } from './components/daisyui/DaisyBadge.astro';

export { default as DaisyButton } from './components/daisyui/DaisyButton.astro';
export type { Props as DaisyButtonProps } from './components/daisyui/DaisyButton.astro';

export { default as DaisyCardPricing } from './components/daisyui/DaisyCardPricing.astro';
export type { Props as DaisyCardPricingProps } from './components/daisyui/DaisyCardPricing.astro';

export { default as DaisyCardTeaser } from './components/daisyui/DaisyCardTeaser.astro';
export type { Props as DaisyCardTeaserProps } from './components/daisyui/DaisyCardTeaser.astro';

export { default as DaisyCardTestimonial } from './components/daisyui/DaisyCardTestimonial.astro';
export type { Props as DaisyCardTestimonialProps } from './components/daisyui/DaisyCardTestimonial.astro';

export { default as DaisyCardWithSlots } from './components/daisyui/DaisyCardWithSlots.astro';
export type { Props as DaisyCardWithSlotsProps } from './components/daisyui/DaisyCardWithSlots.astro';

export { default as DaisyDivider } from './components/daisyui/DaisyDivider.astro';
export type { Props as DaisyDividerProps } from './components/daisyui/DaisyDivider.astro';

export { default as DaisyDrawer } from './components/daisyui/DaisyDrawer.astro';
export type { Props as DaisyDrawerProps } from './components/daisyui/DaisyDrawer.astro';

export { default as DaisyHeroCentered } from './components/daisyui/DaisyHeroCentered.astro';
export type { Props as DaisyHeroCenteredProps } from './components/daisyui/DaisyHeroCentered.astro';

export { default as DaisyHeroWithFigure } from './components/daisyui/DaisyHeroWithFigure.astro';
export type { Props as DaisyHeroWithFigureProps } from './components/daisyui/DaisyHeroWithFigure.astro';

export { default as DaisyHeroWithFigureSlots } from './components/daisyui/DaisyHeroWithFigureSlots.astro';
export type { Props as DaisyHeroWithFigureSlotsProps } from './components/daisyui/DaisyHeroWithFigureSlots.astro';

export { default as DaisyList } from './components/daisyui/DaisyList.astro';
export type { Props as DaisyListProps } from './components/daisyui/DaisyList.astro';

export { default as ThemeController } from './components/daisyui/ThemeController.astro';
export type { Props as ThemeControllerProps } from './components/daisyui/ThemeController.astro';

export { default as ThemeControllerCircles } from './components/daisyui/ThemeControllerCircles.astro';
export type { Props as ThemeControllerCirclesProps } from './components/daisyui/ThemeControllerCircles.astro';

export { default as ThemeControllerToggle } from './components/daisyui/ThemeControllerToggle.astro';
export type { Props as ThemeControllerToggleProps } from './components/daisyui/ThemeControllerToggle.astro';

export const VERSION = '0.3.0';
