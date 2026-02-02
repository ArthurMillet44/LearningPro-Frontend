/**
 * Composant Alert
 * Affiche des messages d'information, de succès, d'avertissement ou d'erreur
 */

import React from 'react';
import  './Alert.module.css';

interface AlertProps {
  type: 'info' | 'success' | 'warning' | 'error';
  message: string;
  onClose?: () => void;
  className?: string;
}

export const Alert: React.FC<AlertProps> = ({
  type,
  message,
  onClose,
  className = '',
}) => {
  const getIcon = () => {
    switch (type) {
      case 'success':
        return '✓';
      case 'error':
        return '✕';
      case 'warning':
        return '⚠';
      case 'info':
      default:
        return 'ℹ';
    }
  };

  return (
    <div
      className={`alert alert-${type} ${className}`}
      role="alert"
      aria-live="polite"
    >
      <span className="alert-icon" aria-hidden="true">
        {getIcon()}
      </span>
      <span className="alert-message">{message}</span>
      {onClose && (
        <button
          type="button"
          className="alert-close"
          onClick={onClose}
          aria-label="Fermer le message"
        >
          ✕
        </button>
      )}
    </div>
  );
};
