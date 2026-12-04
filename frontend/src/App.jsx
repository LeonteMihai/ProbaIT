import SignUpPage from './pages/sign-up/SignUp.jsx'
import SignInPage from './pages/sign-in/SignIn.jsx'
import HomePageLogat from './pages/home-page-logat/HomePageLogat.jsx'
import HomePageNelogat from './pages/home-page-nelogat/HomePageNelogat.jsx'
import ForgotPasswordPage from './pages/forgot-password/ForgotPassword.jsx'
import ProfilePage from './pages/profil/Profile.jsx'
import { Navigate, Route, Routes, NavLink, useLocation, useNavigate } from 'react-router-dom'
import { useState } from 'react'
import logo from './assets/logo.png'
import testosul from './assets/testosul.png'
import groupImage from './assets/Group.png'
import layerImage from './assets/Layer_1.png'

function App() {
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const [sessionId, setSessionId] = useState(() => sessionStorage.getItem('sessionId'))
  const [logoutError, setLogoutError] = useState('')
  const [isLoggingOut, setIsLoggingOut] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  const isSignIn = pathname === '/login' || pathname === '/signin'
  const isLoggedHome = pathname === '/home-logat'
  const isLoggedInPage = isLoggedHome || pathname === '/profil'
  const isHomePage = isLoggedHome || pathname === '/home-nelogat'

  function handleLogin(newSessionId) {
    sessionStorage.setItem('sessionId', newSessionId)
    setSessionId(newSessionId)
    navigate('/home-logat')
  }

  async function handleLogout() {
    setLogoutError('')
    setIsLoggingOut(true)

    try {
      const response = await fetch('http://localhost:2011/user-logout', {
        method: 'POST',
        headers: {
          'content-type': 'application/json'
        },
        body: JSON.stringify({ sessionId })
      })
      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Eroare la deconectare')
      }

      sessionStorage.removeItem('sessionId')
      setSessionId(null)
      navigate('/home-nelogat', { replace: true })
    } catch {
      setLogoutError('Nu s-a putut face logout. Verifică dacă serverul backend funcționează.')
    } finally {
      setIsLoggingOut(false)
    }
  }

  return (
    <div className='container'>

      <nav className='navbar'>

        <div className='navbar-brand'>
          <span>Vlog</span>
          <img src={logo} alt='ProbaIT logo' />
        </div>

        <button
          type="button"
          className="navbar-toggle"
          aria-label={isMobileMenuOpen ? 'Închide meniul' : 'Deschide meniul'}
          aria-expanded={isMobileMenuOpen}
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          <span />
          <span />
          <span />
        </button>

        <div
          className={`navbar-links${isHomePage ? ' home-navbar-links' : ''}${isMobileMenuOpen ? ' mobile-menu-open' : ''}`}
          onClick={() => setIsMobileMenuOpen(false)}
        >
          {isLoggedInPage ? (
            <>
              <button type="button">Search</button>
              <NavLink to="/profil" className={({ isActive }) => isActive ? 'active' : undefined}>
                Profil
              </NavLink>
              <button type="button" onClick={handleLogout} disabled={isLoggingOut}>
                {isLoggingOut ? 'Logout...' : 'Logout'}
              </button>
            </>
          ) : isHomePage ? (
            <>
              <button type="button">Search</button>
              <NavLink to="/login">Login</NavLink>
              <NavLink to="/signup">Register</NavLink>
            </>
          ) : (
            <>
              <button type="button">Search</button>
              <NavLink to="/login" className={isSignIn ? 'active' : undefined}>
                Login
              </NavLink>
              <NavLink to="/signup">Register</NavLink>
            </>
          )}
        </div>

      </nav>

      <main className={`page-content${isLoggedHome ? ' logged-home-content' : ''}`}>
        <div className="auth-background" aria-hidden="true">
          <div className="auth-testosul">
            <img src={testosul} alt="" />
          </div>
          <div className="auth-layer">
            <img src={layerImage} alt="" />
          </div>
          <div className="auth-group">
            <img src={groupImage} alt="" />
          </div>
        </div>

        <Routes>
          <Route path="/login" element={<SignInPage onLogin={handleLogin} />} />
          <Route path="/signin" element={<SignInPage onLogin={handleLogin} />} />
          <Route path="/signup" element={<SignUpPage />} />
          <Route path="/forgot-password" element={<ForgotPasswordPage />} />
          <Route path="/profil" element={sessionId ? <ProfilePage /> : <Navigate to="/home-nelogat" replace />} />
          <Route
            path="/home-logat"
            element={
              sessionId
                ? <HomePageLogat logoutError={logoutError} />
                : <Navigate to="/home-nelogat" replace />
            }
          />
          <Route path="/home-nelogat" element={<HomePageNelogat />} />
          <Route path="/" element={<Navigate to="/home-nelogat" replace />} />
          <Route path="*" element={<Navigate to="/home-nelogat" replace />} />
        </Routes>

      </main>

      {isLoggedHome && sessionId && (
        <section className="home-below">
          <p>Ai intrat in cont! Hatz cu vlog</p>
        </section>
      )}

    </div>
  )
}

export default App
