/**
 * @file index.ts
 *
 * @version 1.0.0
 * @author mmesquita23
 * @contributors
 * @license MIT
 *
 * @description
 * Exports Card component for easy import.
 *
 * @since 2025-10-25
 * @updated 2025-10-25
 */
// ---------- EXPORTS
export { Card } from './card';
export { CardHeader } from './card-header';
export { CardBody } from './card-body';
export { CardFooter } from './card-footer';
export {
  VARIANT_CLASSES,
  SIZE_CLASSES,
  ANIMATION_CLASSES,
} from './card.constants';
export type {
  CardProps,
  CardVariant,
  CardSize,
  CardAnimation,
} from './card.types';
export type { CardHeaderProps } from './card-header';
export type { CardBodyProps } from './card-body';
export type { CardFooterProps } from './card-footer';
