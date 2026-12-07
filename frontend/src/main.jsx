import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

// Global styles first, so component CSS modules loaded after them can override shared classes such as .btn
import './main.css';
import App from './App.jsx';

createRoot(document.getElementById('root')).render(
    <StrictMode>
        <App />
    </StrictMode>
);
