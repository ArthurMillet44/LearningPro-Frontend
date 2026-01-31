/**
 * Composant FormRow
 * Wrapper pour organiser les champs de formulaire sur une ou plusieurs colonnes
 */
import type {FC, ReactNode} from 'react';
import styles from './FormRow.module.css';

interface FormRowProps {
    /** Contenu du FormRow (champs de formulaire) */
    children: ReactNode;
    /** Nombre de colonnes (1 ou 2) */
    columns?: 1 | 2;
    /** Classe CSS supplémentaire */
    className?: string;
}

const FormRow: FC<FormRowProps> = ({children, columns = 2, className = ''}) => {
    const rowClass = columns === 2 ? styles.twoColumns : styles.oneColumn;
    const finalClass = className ? `${rowClass} ${className}` : rowClass;

    return <section className={finalClass}>{children}</section>;
};

export default FormRow;
