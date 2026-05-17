/**
 * Champ checkbox réutilisable avec label et message d'erreur
 */
import type {ChangeEvent, FC, ReactNode} from 'react';
import styles from './CheckboxField.module.css';

interface CheckboxFieldProps {
    /** Nom du champ */
    name: string;
    /** Valeur cochée */
    checked: boolean;
    /** Gestion du changement */
    onChange: (event: ChangeEvent<HTMLInputElement>) => void;
    /** Libellé associé à la checkbox */
    label: ReactNode;
    /** Message d'erreur optionnel */
    error?: string;
    /** Classe CSS optionnelle */
    className?: string;
}

export const CheckboxField: FC<CheckboxFieldProps> = ({
    name,
    checked,
    onChange,
    label,
    error,
    className,
}) => {
    return (
        <section className={`${styles.group} ${className ?? ''}`.trim()}>
            <label className={styles.label}>
                <input
                    type="checkbox"
                    name={name}
                    checked={checked}
                    onChange={onChange}
                    className={styles.input}
                />
                <span className={styles.text}>{label}</span>
            </label>
            {error && <span className={styles.error}>{error}</span>}
        </section>
    );
};
