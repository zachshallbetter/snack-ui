/**
 * UI Primitives Index
 * 
 * Central export point for all UI primitives.
 * These are atomic, reusable building blocks that sit between
 * the Design Language (tokens) and Component System.
 */

// Layout Primitives
export { Stack, type StackProps, type StackDirection, type StackAlign, type StackJustify, type StackGap } from './Stack';
export { Grid, type GridProps, type GridCols, type GridGap } from './Grid';
export { Container, type ContainerProps, type ContainerMaxWidth, type ContainerPadding } from './Container';

// Surface Primitives
export { Card, type CardProps, type CardVariant, type TextureType, type ShadowLevel, type TiltConfig } from './Card';
export { Surface, type SurfaceProps, type SurfaceVariant } from './Surface';

// Form Primitives
export { FormField, type FormFieldProps } from '../FormField';
export { Input, type InputProps } from './Input';
export { Checkbox, type CheckboxProps } from './Checkbox';
export { Radio, type RadioProps } from './Radio';

// Interactive Primitives
export { Button, type ButtonProps } from './Button';
export { Icon, type IconProps, type IconStyle } from './Icon';
export { Badge, type BadgeProps, type BadgeVariant } from './Badge';
export { Toggle, type ToggleProps, type ToggleVariant } from './Toggle';

// Typography Primitives
export * from './Typography';

// Shared Types & Utils
export * from './types';
export * from './utils';

