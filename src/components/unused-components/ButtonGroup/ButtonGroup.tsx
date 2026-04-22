/**
 * Composant ButtonGroup
 * Wrapper pour organiser les boutons avec un espacement uniforme
 */
import type {FC, ReactNode} from 'react';
import styles from './ButtonGroup.module.css';

interface ButtonGroupProps {
    /** Contenu du ButtonGroup (boutons) */
    children: ReactNode;
    /** Alignement des boutons */
    align?: 'left' | 'center' | 'right';
    /** Direction (horizontale ou verticale) */
    direction?: 'horizontal' | 'vertical';
    /** Espacement entre les boutons */
    gap?: 'small' | 'medium' | 'large';
    /** Classe CSS supplémentaire */
    className?: string;
}

const ButtonGroup: FC<ButtonGroupProps> = ({
    children,
    align = 'left',
    direction = 'horizontal',
    gap = 'medium',
    className = '',
}) => {
    const alignClass = styles[`align-${align}`];
    const directionClass = styles[`direction-${direction}`];
    const gapClass = styles[`gap-${gap}`];

    const finalClass = [
        styles.buttonGroup,
        alignClass,
        directionClass,
        gapClass,
        className
    ].filter(Boolean).join(' ');

    return <section className={finalClass}>{children}</section>;
};

export default ButtonGroup;
