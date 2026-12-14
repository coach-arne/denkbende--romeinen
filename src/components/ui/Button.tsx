import type { ButtonHTMLAttributes } from 'react';
import { Link, type LinkProps } from 'react-router-dom';
import { cx } from '@/lib/classNames';
import styles from './Button.module.css';

export type ButtonVariant = 'primary' | 'secondary' | 'ghost';

const variantClass: Record<ButtonVariant, string | undefined> = {
  primary: styles.pri,
  secondary: styles.sec,
  ghost: styles.ghost,
};

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & { variant?: ButtonVariant };

export const Button = ({ variant = 'primary', className, type = 'button', ...rest }: ButtonProps) => (
  <button type={type} className={cx(variantClass[variant], className)} {...rest} />
);

type ButtonLinkProps = LinkProps & { variant?: ButtonVariant };

/** Een router-link die eruitziet als een knop. */
export const ButtonLink = ({ variant = 'primary', className, ...rest }: ButtonLinkProps) => (
  <Link className={cx(variantClass[variant], styles.link, className)} {...rest} />
);
