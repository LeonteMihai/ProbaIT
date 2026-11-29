import SignUpPage from './pages/sign-up/SignUp.jsx'
import SignInPage from './pages/sign-in/SignIn.jsx'
import { Navigate, Route, Routes, NavLink, useLocation } from 'react-router-dom'
import logo from './assets/logo.png'
import testosul from './assets/testosul.png'
import groupImage from './assets/Group.png'
import layerImage from './assets/Layer_1.png'

function App() {
  const { pathname } = useLocation()
  const isSignIn = pathname === '/login' || pathname === '/signin'

  return (
    <div className='container'>

      <nav className='navbar'>

        <div className='navbar-brand'>
          <span>Vlog</span>
          <img src={logo} alt='ProbaIT logo' />
        </div>

        <div className='navbar-links'>
          <a>Search</a>
          <NavLink
            to="/login"
            className={isSignIn ? 'active' : undefined}
          >
            Login
          </NavLink>
          <NavLink to="/signup">Register</NavLink>
        </div>

      </nav>

      <main className='page-content'>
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
          <Route path="/login" element={<SignInPage />} />
          <Route path="/signin" element={<SignInPage />} />
          <Route path="/signup" element={<SignUpPage />} />
          <Route path="/" element={<Navigate to="/signup" replace />} />
          <Route path="*" element={<Navigate to="/signup" replace />} />
        </Routes>

      </main>

    </div>
  )
}

export default App
