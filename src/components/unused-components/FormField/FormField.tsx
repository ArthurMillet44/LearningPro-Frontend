/**
 * Composant FormField réutilisable
 * Gère input & textarea avec erreurs et accessibilité
 */

import type { FC } from 'react';
import styles from './FormField.module.css';
import * as React from 'react';

interface FormFieldProps {
  label: string;
  name: string;
  id?: string;
  type?: React.HTMLInputTypeAttribute;
  placeholder?: string;
  value: string;
  onChange: (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => void;

  onBlur?: (
    e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => void;

  error?: string;
  required?: boolean;

  /* textarea */
  multiline?: boolean;
  rows?: number;

  /* input options */
  autoComplete?: string;
  disabled?: boolean;

  /* optional end adornment (for inputs only) */
  endAdornment?: React.ReactNode;
}

const FormField: FC<FormFieldProps> = ({
  label,
  name,
  id,
  type = 'text',
  placeholder = '',
  value,
  onChange,
  onBlur,
  error,
  required = false,
  multiline = false,
  rows = 4,
  autoComplete,
  disabled = false,
  endAdornment,
}) => {
  const fieldId = id ?? name;
  const hasEndAdornment = !multiline && Boolean(endAdornment);

  return (
    <div className={styles.formGroup}>
      <label htmlFor={fieldId} className={styles.label}>
        {label}
        {required && <span className={styles.required}>*</span>}
      </label>

      {multiline ? (
        <textarea
          id={fieldId}
          name={name}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          rows={rows}
          required={required}
          disabled={disabled}
          className={`${styles.input} ${error ? styles.inputError : ''}`}
          aria-invalid={!!error}
          aria-describedby={error ? `${fieldId}-error` : undefined}
        />
      ) : (
        <>
          {hasEndAdornment ? (
            <div className={styles.inputWrapper}>
              <input
                id={fieldId}
                name={name}
                type={type}
                placeholder={placeholder}
                value={value}
                onChange={onChange}
                onBlur={onBlur}
                required={required}
                autoComplete={autoComplete}
                disabled={disabled}
                className={`${styles.input} ${styles.inputWithEndAdornment} ${
                  error ? styles.inputError : ''
                }`}
                aria-invalid={!!error}
                aria-describedby={error ? `${fieldId}-error` : undefined}
              />
              <div className={styles.endAdornment}>{endAdornment}</div>
            </div>
          ) : (
            <input
              id={fieldId}
              name={name}
              type={type}
              placeholder={placeholder}
              value={value}
              onChange={onChange}
              onBlur={onBlur}
              required={required}
              autoComplete={autoComplete}
              disabled={disabled}
              className={`${styles.input} ${error ? styles.inputError : ''}`}
              aria-invalid={!!error}
              aria-describedby={error ? `${fieldId}-error` : undefined}
            />
          )}
        </>
      )}

      {error && (
        <span
          id={`${fieldId}-error`}
          className={styles.errorMessage}
          role="alert"
        >
          {error}
        </span>
      )}
    </div>
  );
};

export default FormField;
