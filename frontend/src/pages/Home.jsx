import Styles from './Home.module.css';
import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import Footer from '../components/Footer';
import logoIt from '../assets/logo2.svg';
import turtle from '../assets/testosul.png';
import characters from '../assets/Layer_1.png';
import phone from '../assets/Group.png';

function Home() {
    const { user } = useContext(AuthContext);

    return (
        <div className={Styles.home}>
            <section className={Styles.hero}>
                <div className={Styles.frame} aria-hidden="true"></div>
                <img src={turtle} className={Styles.heroTurtle} alt="" />
                <img src={characters} className={Styles.heroCharacters} alt="" />
                <img src={phone} className={Styles.heroPhone} alt="" />
                <div className={Styles.logo}>
                    <img src={logoIt} alt="IT" />
                    <h1>VLOGS</h1>
                </div>
            </section>

            <section className={Styles.band}>
                <p>
                    {user
                        ? 'Ai intrat în cont! Hatz cu vlog'
                        : 'Bine ai venit la platforma de vloguri a departamentului de IT!'}
                </p>
            </section>

            <section className={Styles.lower}>
                <img src={phone} className={Styles.lowerPhone} alt="" />
                <img src={turtle} className={Styles.lowerTurtle} alt="" />
                <img src={characters} className={Styles.lowerCharacters} alt="" />
                <div className={Styles.footer}>
                    <Footer />
                </div>
            </section>
        </div>
    );
}

export default Home;
