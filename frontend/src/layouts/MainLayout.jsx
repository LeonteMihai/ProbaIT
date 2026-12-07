import Styles from './MainLayout.module.css';
import { Outlet } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import Header from '../components/Header';

function MainLayout() {
    return (
        <>
            <Header />
            <main className={Styles.main}>
                <Outlet />
            </main>
            <Toaster />
        </>
    );
}

export default MainLayout;
