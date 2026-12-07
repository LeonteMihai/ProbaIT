import Styles from './Header.module.css';
import { NavLink } from 'react-router-dom';
import { useContext, useState, useEffect } from 'react';
import { AuthContext } from '../context/AuthContext';
import logo from '../assets/logo.png';

function Header() {
    const { user, logout } = useContext(AuthContext);
    const [isOpen, setIsOpen] = useState(false);

    // Close the mobile menu when the window grows to desktop width
    useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth >= 576) setIsOpen(false);
        };
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    return (
        <header className={Styles.header}>
            <NavLink to="/" className={Styles.brand}>
                <span>Vlog</span>
                <img src={logo} alt="IT" />
            </NavLink>
            <button
                type="button"
                className={Styles.toggle}
                aria-label={isOpen ? 'Închide meniul' : 'Deschide meniul'}
                aria-expanded={isOpen}
                onClick={() => setIsOpen(!isOpen)}
            >
                <span />
                <span />
                <span />
            </button>
            <nav className={isOpen ? Styles.navOpen : Styles.nav} onClick={() => setIsOpen(false)}>
                <NavLink to="/vlogs">Search</NavLink>
                {user ?
                    <>
                        <NavLink to="/profile">Profil</NavLink>
                        <button type="button" onClick={logout}>Logout</button>
                    </>
                    :
                    <>
                        <NavLink to="/login">Login</NavLink>
                        <NavLink to="/register">Register</NavLink>
                    </>
                }
            </nav>
        </header>
    );
}

export default Header;
