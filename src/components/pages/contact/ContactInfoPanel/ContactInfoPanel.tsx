/**
 * Panneau d'informations de contact (page Contact)
 */
import type {FC} from 'react';
import Article from '../../../common/Article/Article';
import Subsection from '../../../common/Subsection/Subsection';
import Paragraph from '../../../common/Paragraph/Paragraph';
import List from '../../../common/List/List';
import ExternalLink from '../../../common/ExternalLink/ExternalLink';
import styles from './ContactInfoPanel.module.css';

interface ContactInfoPanelProps {
    /** Classe CSS optionnelle pour le conteneur */
    className?: string;
}

export const ContactInfoPanel: FC<ContactInfoPanelProps> = ({className}) => {
    return (
        <aside className={`${styles.panel} ${className ?? ''}`.trim()}>
            <Article title="Informations de contact" className={styles.card}>
                <Subsection title="Adresse">
                    <List
                        items={['Learning Pro', 'Dreux (28)', 'France']}
                        className={styles.list}
                    />
                </Subsection>

                <Subsection title="Téléphone">
                    <Paragraph>
                        <ExternalLink href="tel:+33123456789" variant="phone">
                            +33 1 23 45 67 89
                        </ExternalLink>
                    </Paragraph>
                </Subsection>

                <Subsection title="Email">
                    <Paragraph>
                        <ExternalLink href="mailto:contact@learning-pro.com" variant="email">
                            contact@learning-pro.com
                        </ExternalLink>
                    </Paragraph>
                </Subsection>

                <Subsection title="Horaires">
                    <List items={['Lundi - Vendredi', '9h00 - 18h00']} className={styles.list} />
                </Subsection>
            </Article>

            <Article title="Besoin d'aide rapide ?" className={styles.card} showBorder={false}>
                <Paragraph>
                    Consultez notre page <strong>FAQ</strong> ou notre <strong>base de connaissance</strong> pour
                    des réponses immédiates.
                </Paragraph>
            </Article>
        </aside>
    );
};
