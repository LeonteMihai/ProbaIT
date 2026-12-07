import Styles from './CardTrack.module.css';
import { useRef } from 'react';

// Card grid on desktop and medium screens; a one-card carousel with arrows on mobile
function CardTrack({ columns = 1, mediumColumns = 1, children }) {
    const trackRef = useRef(null);

    const scroll = (direction) => {
        const track = trackRef.current;
        track?.scrollBy({ left: direction * track.clientWidth, behavior: 'smooth' });
    };

    return (
        <div className={Styles.wrapper}>
            <button type="button" className={`${Styles.arrow} ${Styles.prev}`} onClick={() => scroll(-1)} aria-label="Previous">
                <i className={`svg_mask ${Styles.prevIcon}`}></i>
            </button>
            <div
                ref={trackRef}
                className={Styles.track}
                style={{ '--columns': columns, '--columns-md': mediumColumns }}
            >
                {children}
            </div>
            <button type="button" className={`${Styles.arrow} ${Styles.next}`} onClick={() => scroll(1)} aria-label="Next">
                <i className={`svg_mask ${Styles.nextIcon}`}></i>
            </button>
        </div>
    );
}

export default CardTrack;
