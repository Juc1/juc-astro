/**
 * @file index.ts
 * @description Main entry point and barrel export for juc-astro component library.
 *
 * This package mirrors the Drupal 11 Single Directory Components (SDC) from `juc_sdc`:
 *
 * 1. Group (juc_sdc:group) - Flexbox container grouping component
 * 2. Heading (juc_sdc:heading) - Heading element with responsive typography & CVA styling
 * 3. Text (juc_sdc:text) - Body typography & rich text wrapper
 * 4. Section (juc_sdc:section) - Page section layout & multi-column grid wrapper
 *
 * All components maintain 1:1 props and slot parity with Drupal SDC definitions.
 */

// 1. Group
export { default as Group } from './components/Group.astro';
export type { Props as GroupProps } from './components/Group.astro';

// 2. Heading
export { default as Heading } from './components/Heading.astro';
export type { Props as HeadingProps } from './components/Heading.astro';

// 3. Text
export { default as Text } from './components/Text.astro';
export type { Props as TextProps } from './components/Text.astro';

// 4. Section
export { default as Section } from './components/Section.astro';
export type { Props as SectionProps } from './components/Section.astro';

export const VERSION = '0.2.0';
