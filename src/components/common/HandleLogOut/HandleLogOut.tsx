import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../../hooks/use-auth';

/**
 * Composant pour gérer la déconnexion
 * Appelle logout et redirige vers l'accueil
 */
const HandleLogout = () => {
    const navigate = useNavigate();
    const { logout } = useAuth();

    useEffect(() => {
        const performLogout = async () => {
            await logout();
            navigate('/', { replace: true });
        };

        performLogout();
    }, [logout, navigate]);

    return null;
};

export default HandleLogout;