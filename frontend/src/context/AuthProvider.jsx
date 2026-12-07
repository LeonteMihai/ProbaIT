import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { jwtDecode } from 'jwt-decode';
import { AuthContext } from './AuthContext';
import backend from '../api/backend';

const decode = (token) => {
    try {
        return jwtDecode(token);
    } catch {
        return null;
    }
};

export const AuthProvider = ({ children }) => {
    const navigate = useNavigate();
    const [token, setToken] = useState(() => localStorage.getItem('token'));
    const user = token ? decode(token) : null;

    const login = (jwtToken) => {
        localStorage.setItem('token', jwtToken);
        setToken(jwtToken);
    };

    const logout = () => {
        localStorage.removeItem('token');
        setToken(null);
        navigate('/', { replace: true });
    };

    // Refresh the token 5 seconds before it expires; log out when it already expired
    useEffect(() => {
        const decoded = token ? decode(token) : null;
        if (!decoded?.exp) return;

        const clear = () => {
            localStorage.removeItem('token');
            setToken(null);
        };

        const refresh = async () => {
            try {
                const res = await backend.post('/user/refresh');
                localStorage.setItem('token', res.data.token);
                setToken(res.data.token);
            } catch {
                clear();
            }
        };

        const msUntilExpiry = decoded.exp * 1000 - Date.now();
        const timer = setTimeout(msUntilExpiry <= 5000 ? clear : refresh, Math.max(0, msUntilExpiry - 5000));
        return () => clearTimeout(timer);
    }, [token]);

    return (
        <AuthContext.Provider value={{ user, token, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
};
