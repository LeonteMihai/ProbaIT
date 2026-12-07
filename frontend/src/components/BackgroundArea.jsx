import Styles from './BackgroundArea.module.css';
import turtle from '../assets/testosul.png';
import characters from '../assets/Layer_1.png';
import phone from '../assets/Group.png';

// Decorative illustrations behind a page: turtle top left, characters bottom left, selfie phone right
function BackgroundArea({ children, showTurtle = true, showCharacters = true }) {
    return (
        <div className={Styles.root}>
            <div className={Styles.bg} aria-hidden="true">
                {showTurtle && <img src={turtle} className={Styles.turtle} alt="" />}
                {showCharacters && <img src={characters} className={Styles.characters} alt="" />}
                <img src={phone} className={Styles.phone} alt="" />
            </div>
            <div className={Styles.page}>
                {children}
            </div>
        </div>
    );
}

export default BackgroundArea;
