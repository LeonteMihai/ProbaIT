import Styles from './Auth.module.css';
import toast from 'react-hot-toast';
import BackgroundArea from '../components/BackgroundArea';
import IconInput from '../components/IconInput';

// Password reset by e-mail is disabled: the backend has no mail provider, so nothing is sent
const NOT_SENT = 'Emailul de resetare nu se trimite: funcția este dezactivată în această versiune.';

function ForgotPassword() {
    const handleSubmit = (e) => {
        e.preventDefault();
        toast(NOT_SENT);
    };

    return (
        <BackgroundArea>
            <div className={Styles.dlg}>
                <div className={Styles.title}>
                    Forgot password
                </div>
                <form onSubmit={handleSubmit}>
                    <div className={Styles.body}>
                        <IconInput icon="email" type="email" placeholder="E-mail" autoComplete="email" />
                    </div>
                    <div className={Styles.footer}>
                        <button className={`btn ${Styles.btn}`} type="submit">Send</button>
                    </div>
                </form>
                <p className={Styles.notice}>{NOT_SENT}</p>
            </div>
        </BackgroundArea>
    );
}

export default ForgotPassword;
