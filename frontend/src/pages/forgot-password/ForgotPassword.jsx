import './ForgotPassword.css'
import { useNavigate } from 'react-router-dom'

export default function ForgotPasswordPage() {
    const navigate = useNavigate()

    return (
        <div className="forgot-password-layout">
            <section className="forgot-password-container">
                <h1>Forgot password</h1>
                <form>
                    <textarea
                        aria-label="E-mail"
                        placeholder="E-mail"
                        rows={1}
                    />
                    <button type="button" onClick={() => navigate('/login')}>Send</button>
                </form>
            </section>
        </div>
    )
}
