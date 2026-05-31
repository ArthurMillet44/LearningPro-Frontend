import {BrowserRouter as Router, Navigate, Route, Routes, useNavigate} from "react-router-dom";
import type {FC} from "react";
import {useEffect} from "react";
import "../../../style/index.css";
import ContactPage from "../../../pages/contact/ContactPage";
import CgvPage from "../../../pages/cgv/CgvPage";
import {CguPage} from "../../../pages/cgu/CguPage";
import MentionsLegales from "../../../pages/mentions-legales/MentionsLegales";
import { LoginPage } from "../../../pages/login/LoginPage";
import { SignupPage } from "../../../pages/signup/SignupPage";
import BoutiquePage from "../../../pages/boutique/BoutiquePage";
import AnimationDetail from "../../../pages/boutique/animation-detail/AnimationDetail";
import FormationDetail from "../../../pages/boutique/formation-detail/FormationDetail";
import {ForgotPasswordPage} from "../../../pages/forgot-password/ForgotPasswordPage";
import {ResetPasswordPage} from "../../../pages/reset-password/ResetPasswordPage";
import PolitiqueConfidentialite from "../../../pages/politique-confidentialite/PolitiqueConfidentialite";
import VerifyEmailPending from "../../../pages/verify-email-pending/VerifyEmailPending";
import EmailVerification from "../../../pages/email-verification/EmailVerification";
import {useVerifyEmail} from "../../../hooks/useVerifyEmail";
import Navbar from "../Navbar/Navbar";
import Footer from "../Footer/Footer";
import { AuthProvider } from "./AuthProvider";
import HandleLogout from "../HandleLogOut/HandleLogOut.tsx";
import { useTokenRefresh } from "../../../hooks/useTokenRefresh.ts";
import CheckoutPage from "../../../pages/checkout/CheckoutPage";
import CheckoutSuccessPage from "../../../pages/checkout/CheckoutSuccessPage";
import CheckoutCancelPage from "../../../pages/checkout/CheckoutCancelPage";
import { ProtectedRoute } from "../ProtectedRoute/protected-route";
import AdminRoute from "../AdminRoute/AdminRoute";
import HomePageComponent from "../../../pages/home/HomePage";
import ProfilePage from "../../../pages/profile/ProfilePage";
import BackofficePage from "../../../pages/backoffice/BackofficePage";

const VerifyEmailPendingPage: FC = () => {
	const {email, handleResendEmail} = useVerifyEmail();
	return <VerifyEmailPending email={email} onResendEmail={handleResendEmail}/>;
};

const VerifyEmailTestPage: FC = () => {
	const navigate = useNavigate();
	useEffect(() => {
		navigate("/verify-email", {
			state: {email: "test.user@example.com"},
			replace: true,
		});
	}, [navigate]);
	return null;
};

const TokenRefreshProvider: FC = () => {
  useTokenRefresh();
  return null;
};

export const App: FC = () => {
	return (
		<Router>
			<AuthProvider>
			<TokenRefreshProvider />
			<Navbar />
			<Routes>
				<Route path="/" element={<HomePageComponent />} />
				<Route path="/boutique" element={<BoutiquePage />} />
				<Route path="/boutique/animations/:id" element={<AnimationDetail />} />
				<Route path="/formations" element={<Navigate to="/boutique" replace />} />
				<Route path="/formations/:id" element={<FormationDetail />} />
				<Route path="/contact" element={<ContactPage />} />
				<Route path="/cgv" element={<CgvPage />} />
				<Route path="/cgu" element={<CguPage />} />
				<Route path="/mentions-legales" element={<MentionsLegales />} />
				<Route path="/politique-confidentialite" element={<PolitiqueConfidentialite />} />
				<Route path="/login" element={<LoginPage />} />
				<Route path="/forgot-password" element={<ForgotPasswordPage />} />
				<Route path="/reset-password" element={<ResetPasswordPage />} />
				<Route path="/verify-email" element={<VerifyEmailPendingPage />} />
				<Route path="/verify-email-test" element={<VerifyEmailTestPage />} />
				<Route path="/email-verification" element={<EmailVerification />} />
				<Route path="/signup" element={<SignupPage />} />
				<Route path="/logout" element={<HandleLogout />} />
				<Route
					path="/checkout"
					element={
						<ProtectedRoute>
							<CheckoutPage />
						</ProtectedRoute>
					}
				/>
				<Route
					path="/checkout/success"
					element={
						<ProtectedRoute>
							<CheckoutSuccessPage />
						</ProtectedRoute>
					}
				/>
				<Route
					path="/checkout/cancel"
					element={
						<ProtectedRoute>
							<CheckoutCancelPage />
						</ProtectedRoute>
					}
				/>
				<Route
					path="/profile"
					element={
						<ProtectedRoute>
							<ProfilePage />
						</ProtectedRoute>
					}
				/>
				<Route
					path="/backoffice"
					element={
						<AdminRoute>
							<BackofficePage />
						</AdminRoute>
					}
				/>
			</Routes>
			<Footer />
			</AuthProvider>
		</Router>
	);
};
