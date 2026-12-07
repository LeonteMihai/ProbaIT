import Styles from './Modal.module.css';
import { useEffect } from 'react';
import { createPortal } from 'react-dom';

// Dialog shell: backdrop, close button, Escape key and page scroll lock
function Modal({ label, className = '', onClose, children }) {
    useEffect(() => {
        const handleEscape = (e) => {
            if (e.key === 'Escape') onClose();
        };
        document.addEventListener('keydown', handleEscape);
        document.body.style.overflow = 'hidden';
        return () => {
            document.removeEventListener('keydown', handleEscape);
            document.body.style.overflow = '';
        };
    }, [onClose]);

    const handleBackdropClick = (e) => {
        if (e.target === e.currentTarget) onClose();
    };

    return createPortal(
        <div className={Styles.backdrop} onClick={handleBackdropClick}>
            <div className={`${Styles.content} ${className}`} role="dialog" aria-modal="true" aria-label={label}>
                <button type="button" className={Styles.close} onClick={onClose} aria-label="Close">
                    <i className={`svg_mask ${Styles.xmark}`}></i>
                </button>
                {children}
            </div>
        </div>,
        document.body
    );
}

export default Modal;
