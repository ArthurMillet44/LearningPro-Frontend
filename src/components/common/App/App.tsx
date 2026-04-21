import {BrowserRouter as Router, Route, Routes, useNavigate} from "react-router-dom";
import type {FC} from "react";
import {useEffect} from "react";
import "../../../style/index.css";
import ContactPage from "../../../pages/contact/ContactPage";
import CgvPage from "../../../pages/cgv/CgvPage";
import {CguPage} from "../../../pages/cgu/CguPage";
import MentionsLegales from "../../../pages/mentions-legales/MentionsLegales";
import { LoginPage } from "../../../pages/login/LoginPage";
import { SignupPage } from "../../../pages/signup/SignupPage";
import FormationsPage from "../../../pages/formations/FormationsPage";
import FormationDetail from "../../../pages/formations/formation-detail/FormationDetail.tsx";
import {ForgotPasswordPage} from "../../../pages/forgot-password/ForgotPasswordPage";
import {ResetPasswordPage} from "../../../pages/reset-password/ResetPasswordPage";

import PolitiqueConfidentialite from "../../../pages/politique-confidentialite/PolitiqueConfidentialite";
import VerifyEmailPending from "../../../pages/verify-email-pending/VerifyEmailPending";
import EmailVerification from "../../../pages/email-verification/EmailVerification";
import {useVerifyEmail} from "../../../hooks/useVerifyEmail";
import Navbar from "../Navbar/Navbar";
import { useAuth } from "../../../hooks/use-auth.ts";
import HandleLogout from "../HandleLogOut/HandleLogOut.tsx";
import { useTokenRefresh } from "../../../hooks/useTokenRefresh.ts";
import CartPage from "../../../pages/cart/CartPage";
import { ProtectedRoute } from "../ProtectedRoute/protected-route";
/**
 * Composant wrapper pour VerifyEmailPending avec logique de resend email
 */
const VerifyEmailPendingPage: FC = () => {
	const {email, handleResendEmail} = useVerifyEmail();

	return <VerifyEmailPending email={email} onResendEmail={handleResendEmail}/>;
};

/**
 * Composant de test qui navigue vers /verify-email avec email dans le state
 */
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

/**
 * Composant HomePage avec liens de test
 */
const HomePage: FC = () => {
	const { isAuthenticated } = useAuth();return (
		<main>
			<h1>LearningPro</h1>
			<p>
				Bienvenue sur la plateforme MVP. Structure prête pour le développement.
			</p>
			<nav>
				<a href="/contact">Page Contact</a>
				{" | "}
				<a href="/cgv">CGV</a>
				{" | "}
				<a href="/cgu">CGU</a>
				{" | "}
				<a href="/mentions-legales">Mentions Légales</a>
				{" | "}
				<a href="/politique-confidentialite">Politiques de confidentialités</a>{" | "}
        {isAuthenticated ? (
            <a href={"/logout"}>Logout</a>
				) : (
				<a href={"/login"}>Login</a>
        )}
				{" | "}
				<a href="/email-verification?token=demo">Vérif Email (Succès)</a>
				{" | "}
				<a href="/verify-email-test">Test Redirection Vérif Email</a>
				{" | "}
				<a href="/signup">Inscription</a>

			</nav>
		</main>
	);
};

/**
 * Composant racine de l'application LearningPro
 * Structure principale du site avec routage
 */
const TokenRefreshProvider: FC = () => {
  useTokenRefresh();
  return null;
};

export const App: FC = () => {
	return (
		<Router>
			<TokenRefreshProvider />
      <Navbar/>
			<Routes>
				<Route path="/" element={<HomePage/>}/>
				<Route path="/formations" element={<FormationsPage />} />
        <Route path="/formations/:id" element={<FormationDetail />} />
        <Route path="/contact" element={<ContactPage/>}/>
				<Route path="/cgv" element={<CgvPage/>}/>
				<Route path="/cgu" element={<CguPage/>}/>
				<Route path="/mentions-legales" element={<MentionsLegales/>}/>
				<Route
					path="/politique-confidentialite"
					element={<PolitiqueConfidentialite/>}
				/>
				<Route path="/login" element={<LoginPage/>}/>
				<Route path="/forgot-password" element={<ForgotPasswordPage/>}/>
				<Route path="/reset-password" element={<ResetPasswordPage/>}/>
				<Route path="/forgot-password" element={<ForgotPasswordPage/>}/>
				<Route path="/reset-password" element={<ResetPasswordPage/>}/>
				<Route path="/verify-email" element={<VerifyEmailPendingPage/>}/>
				<Route path="/verify-email-test" element={<VerifyEmailTestPage/>}/>
				<Route path="/email-verification" element={<EmailVerification/>}/>
				<Route path="/signup" element={<SignupPage/>} />
			<Route path="/logout" element={<HandleLogout />} />
        <Route
          path="/cart"
          element={
            <ProtectedRoute>
              <CartPage />
            </ProtectedRoute>
          }
        />
      </Routes>
		</Router>
	);
};
