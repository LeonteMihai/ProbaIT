import { useState } from 'react'
import SignUpPage from './pages/sign-up/SignUp.jsx'
import { Navigate, Route, Routes } from 'react-router-dom'

function App() {
  
  return (
    <div className='container'>
      <Routes>
      <Route path="/signup" element={<SignUpPage />} />
      <Route path="/" element={<Navigate to="/signup" replace />} />
      <Route path="*" element={<Navigate to="/signup" replace />} />
    </Routes>
    </div>
    
  )
}

export default App
