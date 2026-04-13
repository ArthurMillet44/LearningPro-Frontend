/**
 * Page de réinitialisation du mot de passe
 * Permet aux utilisateurs de réinitialiser leur mot de passe avec un token valide
 */

import {useEffect, useState} from 'react';
import {useNavigate, useSearchParams} from 'react-router-dom';
import {useResetPassword} from '../../hooks/useResetPassword';
import FormField from '../../components/common/FormField/FormField';
import Button from '../../components/common/Button/Button';
import {Alert} from '../../components/common/Alert/Alert';
import {validateResetPasswordForm} from '../../utils/validation-utils';
import type {ResetPasswordErrors} from '../../types/reset-password';
import styles from './ResetPasswordPage.module.css';

export const ResetPasswordPage = () => {
	const navigate = useNavigate();
	const [searchParams] = useSearchParams();
	const {loading, error, success, submitResetPassword, clearError} = useResetPassword();

	const token = searchParams.get('token');

	const [formData, setFormData] = useState({
		newPassword: '',
		confirmPassword: '',
	});

	const [validationErrors, setValidationErrors] = useState<ResetPasswordErrors>({});
	const [showPassword, setShowPassword] = useState(false);
	const [showConfirmPassword, setShowConfirmPassword] = useState(false);

	/**
	 * Valide que le token est présent
	 */
	useEffect(() => {
		if (!token) {
			setValidationErrors({
				general: 'Token de réinitialisation invalide ou manquant.',
			});
		}
	}, [token]);

	/**
	 * Gère les changements de valeur des champs
	 */
	const handleInputChange = (
		e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
	) => {
		const {name, value} = e.target as HTMLInputElement;

		setFormData(prev => ({
			...prev,
			[name]: value,
		}));

		// Efface l'erreur du champ modifié
		if (validationErrors[name as keyof ResetPasswordErrors]) {
			setValidationErrors(prev => ({
				...prev,
				[name]: undefined,
			}));
		}

		// Efface l'erreur générale
		if (error) {
			clearError();
		}
	};

	/**
	 * Gère la validation lors de la perte de focus
	 */
	const handleInputBlur = (
		e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>
	) => {
		const {name} = e.target as HTMLInputElement;
		const errors = validateResetPasswordForm(formData);

		if (errors[name as keyof ResetPasswordErrors]) {
			setValidationErrors(prev => ({
				...prev,
				[name]: errors[name as keyof ResetPasswordErrors],
			}));
		}
	};

	/**
	 * Bascule l'affichage du mot de passe
	 */
	const togglePasswordVisibility = () => {
		setShowPassword(prev => !prev);
	};

	/**
	 * Bascule l'affichage de la confirmation de mot de passe
	 */
	const toggleConfirmPasswordVisibility = () => {
		setShowConfirmPassword(prev => !prev);
	};

	/**
	 * Gère la soumission du formulaire
	 */
	const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
		e.preventDefault();

		if (!token) {
			setValidationErrors({
				general: 'Token manquant. Veuillez utiliser le lien reçu par email.',
			});
			return;
		}

		const errors = validateResetPasswordForm(formData);
		setValidationErrors(errors as ResetPasswordErrors);

		if (Object.keys(errors).length > 0) {
			return;
		}

		const result = await submitResetPassword(token, formData);

		if (result.success) {
			setTimeout(() => {
				navigate('/login');
			}, 2000);
		} else if (result.errors) {
			setValidationErrors(result.errors as ResetPasswordErrors);
		}
	};

	// Affichage si token invalide
	if (!token) {
		return (
			<div className={styles['reset-password-page']}>
				<div className={styles['reset-password-container']}>
					<div className={styles['reset-password-header']}>
						<h1 className={styles['reset-password-title']}>Lien invalide</h1>
						<p className={styles['reset-password-subtitle']}>
							Le lien de réinitialisation est manquant ou invalide.
						</p>
					</div>

					<Alert
						type="error"
						message="Veuillez demander un nouveau lien de réinitialisation."
						onClose={clearError}
					/>

					<Button
						type="button"
						variant="primary"
						size="large"
						fullWidth
						onClick={() => navigate('/forgot-password')}
					>
						Demander un nouveau lien
					</Button>

					<div className={styles['reset-password-footer']}>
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
	}

	return (
		<div className={styles['reset-password-page']}>
			<div className={styles['reset-password-container']}>
				<div className={styles['reset-password-header']}>
					<h1 className={styles['reset-password-title']}>Réinitialiser votre mot de passe</h1>
					<p className={styles['reset-password-subtitle']}>
						Choisissez un nouveau mot de passe sécurisé
					</p>
				</div>

				{success && (
					<Alert
						type="success"
						message="Mot de passe réinitialisé avec succès ! Redirection en cours..."
					/>
				)}

				{error && (
					<Alert
						type="error"
						message={error}
						onClose={clearError}
					/>
				)}

				{validationErrors.general && (
					<Alert
						type="error"
						message={validationErrors.general}
						onClose={() =>
							setValidationErrors(prev => ({
								...prev,
								general: undefined,
							}))
						}
					/>
				)}

				{!success && (
					<form onSubmit={handleSubmit} className={styles['reset-password-form']} noValidate>
						<div className={styles['password-input-wrapper']}>
							<FormField
								name="newPassword"
								type={showPassword ? 'text' : 'password'}
								label="Nouveau mot de passe"
								value={formData.newPassword}
								onChange={handleInputChange}
								onBlur={handleInputBlur}
								error={validationErrors.newPassword}
								placeholder="Entrez votre nouveau mot de passe"
								required
								disabled={loading}
							/>

							<button
								type="button"
								className={styles['password-toggle']}
								onClick={togglePasswordVisibility}
								aria-label={showPassword ? 'Masquer le mot de passe' : 'Afficher le mot de passe'}
								disabled={loading}
							>
								{showPassword ? '🙈' : '👁️'}
							</button>
						</div>

						<div className={styles['password-requirements']}>
							<div className={styles['requirement-title']}>Critères de sécurité :</div>
							<div className={styles['requirement']}>
								<span>{formData.newPassword.length >= 8 ? '✅' : '❌'}</span>
								<span>Au moins 8 caractères</span>
							</div>
							<div className={styles['requirement']}>
								<span>{/[A-Za-z]/.test(formData.newPassword) ? '✅' : '❌'}</span>
								<span>Au moins une lettre</span>
							</div>
							<div className={styles['requirement']}>
								<span>{/\d/.test(formData.newPassword) ? '✅' : '❌'}</span>
								<span>Au moins un chiffre</span>
							</div>
						</div>

						<div className={styles['password-input-wrapper']}>
							<FormField
								name="confirmPassword"
								type={showConfirmPassword ? 'text' : 'password'}
								label="Confirmer le mot de passe"
								value={formData.confirmPassword}
								onChange={handleInputChange}
								onBlur={handleInputBlur}
								error={validationErrors.confirmPassword}
								placeholder="Confirmez votre nouveau mot de passe"
								required
								disabled={loading}
							/>

							<button
								type="button"
								className={styles['password-toggle']}
								onClick={toggleConfirmPasswordVisibility}
								aria-label={showConfirmPassword ? 'Masquer le mot de passe' : 'Afficher le mot de passe'}
								disabled={loading}
							>
								{showConfirmPassword ? '🙈' : '👁️'}
							</button>
						</div>

						<Button
							type="submit"
							variant="primary"
							size="large"
							fullWidth
							disabled={loading || !token}
						>
							{loading ? 'Réinitialisation en cours...' : 'Réinitialiser mon mot de passe'}
						</Button>
					</form>
				)}

				<div className={styles['reset-password-footer']}>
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

export default ResetPasswordPage;

