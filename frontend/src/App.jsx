import SignUpPage from './pages/sign-up/SignUp.jsx'
import { Navigate, Route, Routes, NavLink } from 'react-router-dom'
import logo from './assets/logo.png'

function App() {
  return (
    <div className='container'>

      <nav className='navbar'>

        <div className='navbar-brand'>
          <span>Vlog</span>
          <img src={logo} alt='ProbaIT logo' />
        </div>

        <div className='navbar-links'>
          <a>Search</a>
          <NavLink to="/login">Login</NavLink>
          <NavLink to="/signup">Register</NavLink>
        </div>

      </nav>

      <main className='page-content'>

        <Routes>
          <Route path="/signup" element={<SignUpPage />} />
          <Route path="/" element={<Navigate to="/signup" replace />} />
          <Route path="*" element={<Navigate to="/signup" replace />} />
        </Routes>

      </main>

    </div>
  )
}

export default App
