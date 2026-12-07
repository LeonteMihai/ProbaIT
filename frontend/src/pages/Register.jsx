import Styles from './Auth.module.css';
import { useState, useContext } from 'react';
import toast from 'react-hot-toast';
import backend, { errorMessage } from '../api/backend';
import { AuthContext } from '../context/AuthContext';
import BackgroundArea from '../components/BackgroundArea';
import IconInput from '../components/IconInput';

function Register() {
    const { login } = useContext(AuthContext);
    const [nume, setNume] = useState('');
    const [telefon, setTelefon] = useState('');
    const [email, setEmail] = useState('');
    const [parola, setParola] = useState('');
    const [confirmParola, setConfirmParola] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (parola !== confirmParola) {
            toast.error('Parolele nu coincid!');
            return;
        }

        setIsSubmitting(true);
        try {
            const res = await backend.post('/user/register', { nume, telefon, email, parola });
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
                    Pregatit sa devii influencer IT?
                </div>
                <form onSubmit={handleSubmit}>
                    <div className={`${Styles.body} ${Styles.bodyCompact}`}>
                        <IconInput icon="user" type="text" placeholder="Full name" autoComplete="name"
                            value={nume} onChange={(e) => setNume(e.target.value)} required />
                        <IconInput icon="phone" type="tel" placeholder="Telephone" autoComplete="tel"
                            value={telefon} onChange={(e) => setTelefon(e.target.value)} required />
                        <IconInput icon="email" type="email" placeholder="E-mail" autoComplete="email"
                            value={email} onChange={(e) => setEmail(e.target.value)} required />
                        <IconInput icon="lock" type="password" placeholder="Password" autoComplete="new-password"
                            value={parola} onChange={(e) => setParola(e.target.value)} required minLength={8} />
                        <IconInput icon="lock" type="password" placeholder="Confirm Password" autoComplete="new-password"
                            value={confirmParola} onChange={(e) => setConfirmParola(e.target.value)} required />
                    </div>
                    <div className={Styles.footer}>
                        <button className={`btn ${Styles.btn}`} type="submit" disabled={isSubmitting}>
                            Sign up
                        </button>
                    </div>
                </form>
            </div>
        </BackgroundArea>
    );
}

export default Register;
