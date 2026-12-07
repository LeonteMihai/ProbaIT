import Styles from './Auth.module.css';
import { useState, useContext } from 'react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import backend, { errorMessage } from '../api/backend';
import { AuthContext } from '../context/AuthContext';
import BackgroundArea from '../components/BackgroundArea';
import IconInput from '../components/IconInput';

function Login() {
    const { login } = useContext(AuthContext);
    const [email, setEmail] = useState('');
    const [parola, setParola] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        try {
            const res = await backend.post('/user/login', { email, parola });
            login(res.data.token);
        } catch (err) {
            toast.error(errorMessage(err));
            setIsSubmitting(false);
        }
    };

    return (
        <BackgroundArea>
            <div className={Styles.dlg}>
                <div className={Styles.title}>
                    Bine ai revenit<br />influencer IT!
                </div>
                <form onSubmit={handleSubmit}>
                    <div className={Styles.body}>
                        <IconInput icon="email" type="email" placeholder="E-mail" autoComplete="email"
                            value={email} onChange={(e) => setEmail(e.target.value)} required />
                        <IconInput icon="lock" type="password" placeholder="Password" autoComplete="current-password"
                            value={parola} onChange={(e) => setParola(e.target.value)} required />
                    </div>
                    <div className={Styles.footer}>
                        <button className={`btn ${Styles.btn}`} type="submit" disabled={isSubmitting}>
                            Log in
                        </button>
                        <Link to="/forgot-password" className={Styles.link}>Forgot password</Link>
                        <span>
                            No account? Press here to <Link to="/register" className={Styles.accent}>sign up</Link>.
                        </span>
                    </div>
                </form>
            </div>
        </BackgroundArea>
    );
}

export default Login;
