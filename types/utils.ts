/**
 * Shared TypeScript utility types for the Sticker Snack design system.
 * These types provide common patterns and utilities used across components.
 */

/**
 * Make specific properties optional in a type.
 */
export type PartialBy<T, K extends keyof T> = Omit<T, K> & Partial<Pick<T, K>>;

/**
 * Make specific properties required in a type.
 */
export type RequiredBy<T, K extends keyof T> = Omit<T, K> & Required<Pick<T, K>>;

/**
 * Extract the value type from an array or readonly array.
 */
export type ArrayElement<ArrayType extends readonly unknown[]> = 
  ArrayType extends readonly (infer ElementType)[] ? ElementType : never;

/**
 * Extract the return type of a function.
 */
export type FunctionReturnType<T extends (...args: any) => any> = ReturnType<T>;

/**
 * Extract the parameter types of a function.
 */
export type FunctionParameters<T extends (...args: any) => any> = Parameters<T>;

/**
 * Make all properties in T optional recursively.
 */
export type DeepPartial<T> = {
  [P in keyof T]?: T[P] extends object ? DeepPartial<T[P]> : T[P];
};

/**
 * Make all properties in T required recursively.
 */
export type DeepRequired<T> = {
  [P in keyof T]-?: T[P] extends object ? DeepRequired<T[P]> : T[P];
};

/**
 * Extract only the string keys from an object type.
 */
export type StringKeys<T> = Extract<keyof T, string>;

/**
 * Extract only the number keys from an object type.
 */
export type NumberKeys<T> = Extract<keyof T, number>;

/**
 * Create a type with specific keys from T.
 */
export type PickBy<T, K extends keyof T> = Pick<T, K>;

/**
 * Create a type without specific keys from T.
 */
export type OmitBy<T, K extends keyof T> = Omit<T, K>;

/**
 * Common size variants used across components.
 */
export type Size = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl';

/**
 * Common color variants used across components.
 */
export type ColorVariant = 'primary' | 'secondary' | 'success' | 'error' | 'warning' | 'info';

/**
 * Common spacing values using design tokens.
 */
export type Spacing = 'none' | 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '3xl';

/**
 * Common border radius values using design tokens.
 */
export type BorderRadius = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' | 'full';

/**
 * Common shadow levels using design tokens.
 */
export type ShadowLevel = 'none' | '1' | '2' | '3' | 'glass';

/**
 * Common animation durations using design tokens.
 */
export type Duration = 'fast' | 'base' | 'slow' | 'slower' | 'slowest';

/**
 * Common easing curves using design tokens.
 */
export type Easing = 'out' | 'spring' | 'bounce';

/**
 * Orientation for layout components.
 */
export type Orientation = 'horizontal' | 'vertical';

/**
 * Alignment options for flex layouts.
 */
export type AlignItems = 'start' | 'center' | 'end' | 'stretch';
export type JustifyContent = 'start' | 'center' | 'end' | 'between' | 'around' | 'evenly';

/**
 * Component variant pattern - many components use this.
 */
export type Variant<T extends string> = T;

import type React from 'react';

/**
 * Polymorphic component props - allows component to render as different elements.
 */
export type PolymorphicProps<As extends React.ElementType = 'div'> = {
  as?: As;
  children?: React.ReactNode;
} & Omit<React.ComponentPropsWithoutRef<As>, 'as' | 'children'>;

/**
 * Component with ref forwarding pattern.
 */
export type ComponentWithRef<T, P = {}> = React.ForwardRefExoticComponent<
  React.PropsWithoutRef<P> & React.RefAttributes<T>
>;

/**
 * Extract props from a component type.
 */
export type ComponentProps<T> = T extends React.ComponentType<infer P> ? P : never;

/**
 * Extract ref type from a component.
 */
export type ComponentRef<T> = T extends React.ForwardRefExoticComponent<infer P>
  ? P extends React.RefAttributes<infer R>
    ? R
    : never
  : never;

/**
 * Event handler types for common events.
 */
export type ClickHandler = (event: React.MouseEvent<HTMLElement>) => void;
export type ChangeHandler<T = string> = (value: T) => void;
export type FocusHandler = (event: React.FocusEvent<HTMLElement>) => void;
export type KeyboardHandler = (event: React.KeyboardEvent<HTMLElement>) => void;

/**
 * Common form input value types.
 */
export type InputValue = string | number | boolean | (string | number)[] | null | undefined;

/**
 * Validation state for form inputs.
 */
export type ValidationState = 'idle' | 'validating' | 'success' | 'error';

/**
 * Common status types.
 */
export type Status = 'idle' | 'loading' | 'success' | 'error' | 'warning';

/**
 * Breakpoint types for responsive design.
 */
export type Breakpoint = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl';

/**
 * Position types for tooltips, popovers, etc.
 */
export type Position = 'top' | 'bottom' | 'left' | 'right' | 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';

/**
 * Utility type to ensure a type is not null or undefined.
 */
export type NonNullable<T> = T extends null | undefined ? never : T;

/**
 * Utility type to create a union of string literals from an array.
 */
export type StringLiteralUnion<T extends readonly string[]> = T[number];

/**
 * Utility type to create a record with specific keys and values.
 */
export type RecordOf<T, K extends string | number | symbol> = Record<K, T>;

/**
 * Utility type for component className prop pattern.
 */
export interface ClassNameProps {
  className?: string;
}

/**
 * Utility type for component style prop pattern.
 */
export interface StyleProps {
  style?: React.CSSProperties;
}

/**
 * Utility type for component id prop pattern.
 */
export interface IdProps {
  id?: string;
}

/**
 * Utility type combining common HTML attributes.
 */
export interface CommonHTMLProps extends ClassNameProps, StyleProps, IdProps {
  'data-testid'?: string;
  'aria-label'?: string;
  'aria-labelledby'?: string;
  'aria-describedby'?: string;
}

