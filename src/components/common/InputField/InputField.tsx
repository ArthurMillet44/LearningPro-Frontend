import type { InputHTMLAttributes, ReactNode } from "react";
import styles from "./InputField.module.css";

interface InputFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  id: string;
  label: string;
  error?: string;
  labelExtra?: ReactNode;
  wrapperClassName?: string;
}

const InputField = ({
  id,
  label,
  error,
  labelExtra,
  wrapperClassName = "",
  required,
  className = "",
  ...props
}: InputFieldProps) => (
  <div className={`${styles.fieldGroup} ${wrapperClassName}`}>
    <div className={styles.labelRow}>
      <label htmlFor={id} className={styles.label}>
        {label}
        {required && <span className={styles.required}> *</span>}
      </label>
      {labelExtra}
    </div>
    <input
      id={id}
      required={required}
      className={`${styles.input} ${error ? styles.inputError : ""} ${className}`}
      {...props}
    />
    {error && <p className={styles.fieldError}>{error}</p>}
  </div>
);

export default InputField;
