import "./SignIn.css"
import Inputul from "../sign-up/input/input.jsx"

import mailImage from "../../assets/mail.png"
import lockImage from "../../assets/lock.png"
import { useState } from "react"
import { Link } from "react-router-dom"

export default function SignInPage({ onLogin }) {
    const [rememberemail, setRememberEmail] = useState('');
    const [rememberpassword, setRememberPassword] = useState('');
    const [loginError, setLoginError] = useState('');

    async function handleSignIn() {
        setLoginError('');

        try {
            const response = await fetch('http://localhost:2011/user-login', {
                method: 'POST',
                headers: {
                    'content-type': 'application/json'
                },
                body: JSON.stringify({
                    email: rememberemail,
                    parola: rememberpassword
                })
            });

            const data = await response.json();

            if (!response.ok) {
                setLoginError(data.message || 'E-mail sau parola gresita');
                return;
            }

            onLogin(data.sessionId)
        } catch {
            setLoginError('E-mail sau parola gresita');
        }
    }

    return (
        <div className="signin-layout">
            <div className="signin-container">
                <div className="signin-title">
                    <p>Bine ai revenit!</p>
                </div>
                <div className="signin-inputs">
                    <Inputul text="E-mail" image={mailImage} setThing={setRememberEmail} type="email" />
                    <Inputul text="Password" image={lockImage} setThing={setRememberPassword} type="password" />
                </div>
                <div className="signin-button">
                    <button onClick={handleSignIn}>
                        Log in
                    </button>
                </div>
                {loginError && (
                    <p className="signin-error" role="alert">
                        {loginError}
                    </p>
                )}
                <div className="after-login">
                    <div className="forgot-password">
                        <Link to="/forgot-password">Forgot password</Link>
                    </div>
                    <div className="no-account">
                        <p>
                            No account? Press here to
                            <Link to="/signup"> sign up</Link>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    )
}