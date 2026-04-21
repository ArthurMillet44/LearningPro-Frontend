/**
 * Page d'oublié mot de passe
 * Permet aux utilisateurs de demander la réinitialisation de leur mot de passe
 */

import {useState} from 'react';
import {useForgotPassword} from '../../hooks/useForgotPassword';
import FormField from '../../components/common/FormField/FormField';
import Button from '../../components/common/Button/Button';
import {Alert} from '../../components/common/Alert/Alert';
import styles from './ForgotPasswordPage.module.css';

export const ForgotPasswordPage = () => {
	const {loading, error, success, email, submitForgotPassword, clearError, resetForm} = useForgotPassword();

	const [emailInput, setEmailInput] = useState('');
	const [emailError, setEmailError] = useState('');

	/**
	 * Gère les changements de valeur du champ email
	 */
	const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
		const {value} = e.target as HTMLInputElement;
		setEmailInput(value);

		if (emailError) {
			setEmailError('');
		}

		if (error) {
			clearError();
		}
	};

	/**
	 * Gère la soumission du formulaire
	 */
	const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
		e.preventDefault();

		if (!emailInput.trim()) {
			setEmailError('L\'adresse email est requise');
			return;
		}

		const result = await submitForgotPassword(emailInput.trim());

		if (!result.success && result.error) {
			setEmailError(result.error);
		}
	};

	/**
	 * Gère la demande d'un nouveau lien
	 */
	const handleResend = async () => {
		if (email) {
			await submitForgotPassword(email);
		}
	};

	/**
	 * Gère le retour au formulaire
	 */
	const handleNewEmail = () => {
		resetForm();
		setEmailInput('');
		setEmailError('');
	};

	return (
		<div className={styles['forgot-password-page']}>
			<div className={styles['forgot-password-container']}>
				<div className={styles['forgot-password-header']}>
					<h1 className={styles['forgot-password-title']}>Réinitialiser votre mot de passe</h1>
					<p className={styles['forgot-password-subtitle']}>
						Saisissez votre adresse email pour recevoir un lien de réinitialisation
					</p>
				</div>

				{error && (
					<Alert
						type="error"
						message={error}
						onClose={clearError}/>
				)}

				{success ? (
					<div className={styles['success-message']}>
						<div className={styles['success-icon']}>✅</div>
						<h2 className={styles['success-title']}>Email envoyé avec succès</h2>
						<p className={styles['success-text']}>
							Un lien de réinitialisation a été envoyé à<br/>
							<strong>{email}</strong>
						</p>
						<p className={styles['success-text-secondary']}>
							Vérifiez votre boîte email (et le dossier spam si nécessaire)
						</p>

						<div className={styles['resend-section']}>
							<p className={styles['resend-label']}>Vous n'avez pas reçu l'email ?</p>
							<button
								type="button"
								className={styles['resend-button']}
								onClick={handleResend}
								disabled={loading}
							>
								Renvoyer le lien
							</button>
						</div>

						<Button
							type="button"
							variant="primary"
							size="large"
							fullWidth
							onClick={handleNewEmail}
							style={{marginTop: '1.2rem'}}
						>
							Utiliser une autre adresse email
						</Button>
					</div>
				) : (
					<form onSubmit={handleSubmit} className={styles['forgot-password-form']} noValidate>
						<FormField
							name="email"
							type="email"
							label="Adresse email"
							value={emailInput}
							onChange={handleInputChange}
							error={emailError}
							placeholder="exemple@email.com"
							required
							autoComplete="email"
							disabled={loading}/>

						<Button
							type="submit"
							variant="primary"
							size="large"
							fullWidth
							disabled={loading}
						>
							{loading ? 'Envoi en cours...' : 'Envoyer le lien de réinitialisation'}
						</Button>
					</form>
				)}

				<div className={styles['forgot-password-footer']}>
					<p className={styles['footer-prompt']}>
						Vous vous souvenez de votre mot de passe ?{' '}
						<a href="/login" className={styles['footer-link']}>
							Se connecter
						</a>
					</p>
				</div>
			</div>
		</div>
	);
};

export default ForgotPasswordPage;



