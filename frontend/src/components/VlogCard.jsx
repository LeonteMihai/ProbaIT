import Styles from './VlogCard.module.css';
import { videoUrl } from '../api/backend';
import LikeButton from './LikeButton';

// variant "feed": vlogs page card; variant "mine": profile card with a menu button
function VlogCard({ vlog, variant = 'feed', compact = false, onOpen, onLiked, onMenu }) {
    return (
        <article className={`${Styles.card} ${compact ? Styles.compact : ''}`}>
            <button type="button" className={Styles.thumb} onClick={() => onOpen(vlog)} aria-label={`Play ${vlog.title}`}>
                {/* #t=0.5 makes the browser show a frame from half a second in, as a thumbnail */}
                <video src={`${videoUrl(vlog.id)}#t=0.5`} preload="metadata" muted playsInline tabIndex={-1} />
                <i className={`svg_mask ${Styles.play}`}></i>
            </button>

            {variant === 'mine' ? (
                <div className={Styles.mine}>
                    <div className={Styles.row}>
                        <h3 className={`truncate ${Styles.mineTitle}`} title={vlog.title}>{vlog.title}</h3>
                        <button type="button" className={Styles.dots} onClick={() => onMenu(vlog)} aria-label="Vlog details">
                            <i className={`svg_mask ${Styles.dotsIcon}`}></i>
                        </button>
                    </div>
                    <span className={Styles.mineViews} title={`${vlog.views} views`}>
                        <i className={`svg_mask ${Styles.playSolid}`}></i>{vlog.views}
                    </span>
                </div>
            ) : (
                <div className={Styles.info}>
                    <div className={Styles.row}>
                        <h3 className={Styles.title} title={vlog.title}>{vlog.title}</h3>
                        <LikeButton vlog={vlog} onLiked={onLiked} className={Styles.like} />
                    </div>
                    <span className={Styles.views}>{vlog.views} views</span>
                    {vlog.tags.length > 0 && (
                        <div className={Styles.tags}>
                            <span>Tags:</span>
                            {vlog.tags.map((tag) => <span key={tag} className="chip">{tag}</span>)}
                        </div>
                    )}
                </div>
            )}
        </article>
    );
}

export default VlogCard;
