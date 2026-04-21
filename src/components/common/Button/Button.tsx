/**
 * Composant Button réutilisable
 * Bouton stylisé avec gestion loading & variantes
 */

import * as React from 'react';
import styles from './Button.module.css';

interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'small' | 'medium' | 'large';
  isLoading?: boolean;
  fullWidth?: boolean;
}

const Button = ({
  type = 'button',
  variant = 'primary',
  size = 'medium',
  isLoading = false,
  fullWidth = false,
  disabled,
  className = '',
  children,
  ...props
}: ButtonProps) => {
  const classes = [
    styles.button,
    styles[variant],
    styles[size],
    fullWidth ? styles.fullWidth : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <button
      type={type}
      className={classes}
      disabled={disabled || isLoading}
      aria-busy={isLoading}
      {...props}
    >
      {isLoading ? (
        <span className={styles.loadingContainer}>
          <span className={styles.spinner} aria-hidden="true" />
          <span className={styles.loadingText}>Chargement...</span>
        </span>
      ) : (
        children
      )}
    </button>
  );
};

export default Button;
