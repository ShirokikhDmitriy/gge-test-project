import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { cn } from '@shared/lib';
import './Button.css';

export type ButtonVariant = 'primary' | 'ghost';

type ButtonProps = {
    variant?: ButtonVariant;
    children: ReactNode;
    className?: string;
} & ButtonHTMLAttributes<HTMLButtonElement>;

export const Button = ({ variant = 'primary', className, children, ...props }: ButtonProps) => (
    <button className={cn('button', `button--${variant}`, className)} {...props}>
        {children}
    </button>
);
