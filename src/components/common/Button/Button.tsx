/**
 * Composant réutilisable pour les boutons
 */
import  { type FC, type ButtonHTMLAttributes } from 'react';
import styles from './Button.module.css';
import * as React from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary';
  size?: 'small' | 'medium' | 'large';
  isLoading?: boolean;
  children: React.ReactNode;
}

const Button: FC<ButtonProps> = ({
  variant = 'primary',
  size = 'medium',
  isLoading = false,
  children,
  className = '',
  disabled,
  ...props
}) => {
  const classes = `${styles.button} ${styles[variant]} ${styles[size]} ${className}`;

  return (
    <button
      className={classes}
      disabled={disabled || isLoading}
      {...props}
    >
      {isLoading ? (
        <>
          <span className={styles.spinner}></span>
          Traitement en cours...
        </>
      ) : (
        children
      )}
    </button>
  );
};

export default Button;
