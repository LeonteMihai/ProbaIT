import Styles from './IconInput.module.css';

// Text input with an icon and a white underline, as in the auth dialogs
function IconInput({ icon, ...inputProps }) {
    return (
        <label className={Styles.wrapper}>
            <i className={`svg_mask ${Styles.icon} ${Styles[icon]}`}></i>
            <input className={Styles.input} aria-label={inputProps.placeholder} {...inputProps} />
        </label>
    );
}

export default IconInput;
