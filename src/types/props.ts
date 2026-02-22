import type { ReactNode } from 'react';

// Basic props - required primitives
export interface UserCardProps {
  name: string;
  age: number;
  isActive: boolean;
}

// Option and defaults
export interface BadgeProps {
  label?: string;
}

// Children and composition
export interface PanelProps {
  title: string;
  children: ReactNode;
}

// Variant props - union of string literals
export const BUTTON_VARIANTS = ['primary', 'secondary', 'ghost'] as const;
export type ButtonVariant = (typeof BUTTON_VARIANTS)[number];

export interface ButtonProps {
  variant?: ButtonVariant;
  children: ReactNode;
}

// Event handlers - typed callbacks
export interface CounterProps {
  initalCount?: number;
  onChange?: (count: number) => void;
}

// Spreading & extending - extend native button
export type IconButtonProps = Omit<
  React.ComponentProps<'button'>,
  'children'
> & {
  icon: ReactNode;
  'aria-label': string;
};

// Generics - List with render prop
export interface ListProps<T> {
  items: T[];
  renderItem: (item: T) => ReactNode;
  keyExtractor: (item: T) => string | number;
}
