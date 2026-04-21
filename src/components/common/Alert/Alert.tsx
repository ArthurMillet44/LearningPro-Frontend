/**
 * Composant Alert
 * Affiche des messages d'information, de succès, d'avertissement ou d'erreur.
 * Supporte les modes clair et sombre avec animations fluides.
 *
 * @example
 * <Alert type="success" message="Connexion réussie" />
 * <Alert type="error" message="Erreur réseau" onClose={() => setError(null)} />
 */

import React, {useEffect, useState} from 'react';
import styles from './Alert.module.css';
import Button from "../Button/Button.tsx";

export interface AlertProps {
	/** Type d'alerte (détermine la couleur et l'icône) */
	type: 'info' | 'success' | 'warning' | 'error';
	/** Message à afficher */
	message: string;
	/** Callback appelé au clic sur le bouton fermer */
	onClose?: () => void;
	/** Délai avant fermeture automatique (ms), undefined = pas de fermeture auto */
	autoCloseDuration?: number;
	/** Classes CSS additionnelles */
	className?: string;
	/** ID accessible unique */
	id?: string;
}

/**
 * Retourne l'icône textuelle appropriée selon le type d'alerte
 */
const getIcon = (type: AlertProps['type']) => {
	const icons = {
		success: '✓',
		error: '✕',
		warning: '⚠',
		info: 'ℹ',
	};
	return icons[type];
};

/**
 * Composant Alert - Affiche des messages informatifs avec style cohérent
 */
export const Alert: React.FC<AlertProps> = ({
	                                            type,
	                                            message,
	                                            onClose,
	                                            autoCloseDuration,
	                                            className = '',
	                                            id = `alert-${type}-${Date.now()}`,
                                            }) => {
	const [isVisible, setIsVisible] = useState(true);

	// Fermeture automatique après la durée définie
	useEffect(() => {
		if (!autoCloseDuration || !isVisible) return;

		const timer = setTimeout(() => {
			setIsVisible(false);
			// Attendre la fin de l'animation avant appeler onClose
			setTimeout(() => {
				onClose?.();
			}, 300);
		}, autoCloseDuration);

		return () => clearTimeout(timer);
	}, [autoCloseDuration, isVisible, onClose]);

	const handleClose = () => {
		setIsVisible(false);
		// Attendre la fin de l'animation avant appeler onClose
		setTimeout(() => {
			onClose?.();
		}, 300);
	};

	if (!isVisible) return null;

	return (
		<div
			id={id}
			className={`${styles.alertWrapper} ${styles[type]} ${className}`}
			role="alert"
			aria-live={type === 'error' || type === 'warning' ? 'assertive' : 'polite'}
			aria-atomic="true"
		>
			<div className={styles.iconWrapper}>
        <span className={styles.icon} aria-hidden="true">
          {getIcon(type)}
        </span>
			</div>

			<div className={styles.messageWrapper}>
				<p className={styles.message}>{message}</p>
			</div>

			{onClose && (
				<div className={styles.buttonWrapper}>
					<Button
						variant="primary"
						onClick={handleClose}
						aria-label={`Fermer le message d'alerte: ${message}`}
						title="Fermer"
					>
						X
					</Button>
				</div>
			)}
		</div>
	);
};
