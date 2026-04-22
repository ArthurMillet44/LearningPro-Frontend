import { useState, type ChangeEvent, type FocusEvent, type ReactNode } from "react";
import { Eye, EyeOff } from "lucide-react";
import styles from "./PasswordField.module.css";

interface PasswordFieldProps {
  id: string;
  name: string;
  label: string;
  value: string;
  onChange: (e: ChangeEvent<HTMLInputElement>) => void;
  onBlur?: (e: FocusEvent<HTMLInputElement>) => void;
  error?: string;
  placeholder?: string;
  autoComplete?: string;
  disabled?: boolean;
  required?: boolean;
  labelExtra?: ReactNode;
}

const PasswordField = ({
  id,
  name,
  label,
  value,
  onChange,
  onBlur,
  error,
  placeholder,
  autoComplete,
  disabled,
  required,
  labelExtra,
}: PasswordFieldProps) => {
  const [show, setShow] = useState(false);

  return (
    <div className={styles.fieldGroup}>
      <div className={styles.labelRow}>
        <label htmlFor={id} className={styles.label}>{label}</label>
        {labelExtra}
      </div>
      <div className={styles.wrapper}>
        <input
          id={id}
          name={name}
          type={show ? "text" : "password"}
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          placeholder={placeholder}
          autoComplete={autoComplete}
          disabled={disabled}
          required={required}
          className={`${styles.input} ${error ? styles.inputError : ""}`}
        />
        <button
          type="button"
          className={styles.toggle}
          onClick={() => setShow((v) => !v)}
          aria-label={show ? "Masquer le mot de passe" : "Afficher le mot de passe"}
          tabIndex={-1}
        >
          {show ? <EyeOff size={18} /> : <Eye size={18} />}
        </button>
      </div>
      {error && <p className={styles.fieldError}>{error}</p>}
    </div>
  );
};

export default PasswordField;
