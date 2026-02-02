import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import type { FC } from 'react';
import '../../../style/index.css';
import ContactPage from '../../../pages/contact/ContactPage';
import CgvPage from '../../../pages/cgv/CgvPage';
import { CguPage } from '../../../pages/cgu/CguPage';
import MentionsLegales from '../../../pages/mentions-legales/MentionsLegales';
import { LoginPage } from '../../../pages/login/LoginPage';

import PolitiqueConfidentialite from '../../../pages/politique-confidentialite/PolitiqueConfidentialite';


/**
 * Composant racine de l'application LearningPro
 * Structure principale du site avec routage
 */
export const App: FC = () => {
  return (
    <Router>
      <Routes>
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/cgv" element={<CgvPage />} />
        <Route path="/cgu" element={<CguPage />} />
        <Route path="/mentions-legales" element={<MentionsLegales />} />
        <Route path="/login" element={<LoginPage />} />
        {/* Routes protégées */}
        <Route path="/politique-confidentialite" element={<PolitiqueConfidentialite />} />
        {/* Routes à ajouter : Home, Courses, Services, Shop, Blog, About */}
        <Route
          path="/"
          element={
            <main>
              <h1>LearningPro</h1>
              <p>Bienvenue sur la plateforme MVP. Structure prête pour le développement.</p>
              <nav>
                <a href="/contact">Page Contact</a>
                {' | '}
                <a href="/cgv">CGV</a>
                {' | '}
                <a href="/cgu">CGU</a>
                {' | '}
                <a href="/mentions-legales">Mentions Légales</a>
                {' | '}
                <a href="/login">Login</a>
                <a href="/politique-confidentialite">Politiques de confidentialités</a>
              </nav>
            </main>
          }
        />
      </Routes>
    </Router>
  );
}
