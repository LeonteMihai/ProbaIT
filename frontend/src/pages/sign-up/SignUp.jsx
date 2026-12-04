import "./SignUp.css"
import Inputul from "./input/input.jsx"

import nameImage from "../../assets/fullnameicon.png"
import phoneImage from "../../assets/phone.png"
import mailImage from "../../assets/mail.png"
import lockImage from "../../assets/lock.png"
import { useState } from "react"
import { useNavigate } from "react-router-dom"


export default function SignUpPage() {
    const navigate = useNavigate()
    const [remembername, setRememberName] = useState('');
    const [rememberphone, setRememberPhone] = useState('');
    const [rememberemail, setRememberEmail] = useState('');
    const [rememberpassword, setRememberPassword] = useState('');
    const [rememberconfirmpassword, setRememberConfirmPassword] = useState('');
    const [signupError, setSignupError] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);

    const server = 'http://localhost:2011'
    async function handleSignUp() {
        setSignupError('');

        if (!remembername.trim() || !rememberphone.trim() || !rememberemail.trim() || !rememberpassword) {
            setSignupError('Completează toate câmpurile.');
            return;
        }

        if (rememberpassword !== rememberconfirmpassword) {
            setSignupError('Parolele nu coincid.');
            return;
        }

        setIsSubmitting(true);

        try {
            const response = await fetch(server + '/user-post', {
                method: 'POST',
                headers: { 'content-type': 'application/json' },
                body: JSON.stringify({
                    nume: remembername.trim(),
                    parola: rememberpassword,
                    email: rememberemail.trim(),
                    telefon: rememberphone.trim()
                })
            })

            if (!response.ok) {
                const data = await response.json()
                setSignupError(data.message || 'Nu s-a putut crea contul.')
                return
            }

            navigate('/login')
        } catch {
            setSignupError('Nu s-a putut contacta serverul. Verifică dacă backend-ul funcționează.')
        } finally {
            setIsSubmitting(false)
        }
    }

    return (
    
    <div className="signup-layout">
        <div className="signup-container">
            <div className="title-wrapper">
                <p>
                    Pregatit sa devii influencer IT?
                </p>
            </div>
            <div className="inputs-wrapper">

                <Inputul text={'Full name'} image={nameImage} setThing={setRememberName}/>
                <Inputul text="Telephone" image={phoneImage} setThing={setRememberPhone}/>
                <Inputul text="E-mail" image={mailImage} setThing={setRememberEmail} type="email"/>
                <Inputul text="Password" image={lockImage} setThing={setRememberPassword} type="password"/>
                <Inputul text="Confirm Password" image={lockImage} setThing={setRememberConfirmPassword} type="password"/>

            </div>
            <div className="button-wrapper">
                <button onClick={handleSignUp} disabled={isSubmitting}>
                    {isSubmitting ? 'Se creează contul...' : 'Sign Up'}
                </button>
            </div>
            {signupError && (
                <p className="signup-error" role="alert">
                    {signupError}
                </p>
            )}
        </div>
    </div>
        
        

    )
}