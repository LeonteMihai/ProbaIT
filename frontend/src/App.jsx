import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';

import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import ForgotPassword from './pages/ForgotPassword';
import Vlogs from './pages/Vlogs';
import Profile from './pages/Profile';

import { AuthProvider } from './context/AuthProvider';
import PrivateRoute from './components/PrivateRoute';
import RedirectIfAuthenticated from './components/RedirectIfAuthenticated';

function App() {
    return (
        <BrowserRouter>
            <AuthProvider>
                <Routes>
                    <Route path="/" element={<MainLayout />}>
                        <Route index element={<Home />} />
                        <Route path="login" element={
                            <RedirectIfAuthenticated>
                                <Login />
                            </RedirectIfAuthenticated>
                        } />
                        <Route path="register" element={
                            <RedirectIfAuthenticated>
                                <Register />
                            </RedirectIfAuthenticated>
                        } />
                        <Route path="forgot-password" element={
                            <RedirectIfAuthenticated>
                                <ForgotPassword />
                            </RedirectIfAuthenticated>
                        } />
                        <Route path="vlogs" element={<Vlogs />} />
                        <Route path="profile" element={
                            <PrivateRoute>
                                <Profile />
                            </PrivateRoute>
                        } />
                        <Route path="*" element={<Navigate to="/" replace />} />
                    </Route>
                </Routes>
            </AuthProvider>
        </BrowserRouter>
    );
}

export default App;
