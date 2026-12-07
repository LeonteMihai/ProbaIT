import Styles from './VlogModal.module.css';
import { useContext, useEffect, useRef, useState } from 'react';
import toast from 'react-hot-toast';
import backend, { errorMessage, videoUrl } from '../api/backend';
import { AuthContext } from '../context/AuthContext';
import { timeAgo } from '../utils/format';
import Modal from './Modal';
import LikeButton from './LikeButton';

// Vlog page opened from a card: player, likes, views, author, description and comments
function VlogModal({ vlog: initialVlog, onClose, onChange }) {
    const { user } = useContext(AuthContext);
    const [vlog, setVlog] = useState(initialVlog);
    const [comments, setComments] = useState([]);
    const [commentText, setCommentText] = useState('');
    const [isSending, setIsSending] = useState(false);
    const viewCounted = useRef(false);

    useEffect(() => {
        const controller = new AbortController();
        backend.get('/vlog/get', { params: { id: initialVlog.id }, signal: controller.signal })
            .then((res) => {
                setVlog(res.data.vlog);
                setComments(res.data.comments);
            })
            .catch((err) => {
                if (!controller.signal.aborted) toast.error(errorMessage(err));
            });
        return () => controller.abort();
    }, [initialVlog.id]);

    // Keep this dialog and the list behind it in sync
    const update = (fields) => {
        setVlog((current) => ({ ...current, ...fields }));
        onChange(initialVlog.id, fields);
    };

    // One view per opening, counted when playback starts
    const handlePlay = async () => {
        if (viewCounted.current) return;
        viewCounted.current = true;
        try {
            const res = await backend.post('/vlog/view', { vlogId: initialVlog.id });
            update({ views: res.data.views });
        } catch {
            viewCounted.current = false;
        }
    };

    const author = vlog.author;
    const canSubscribe = Boolean(user && author && author.id !== user.userId);

    const handleSubscribe = async () => {
        try {
            const res = await backend.post('/user/subscribe', { channelId: author.id });
            setVlog((current) => ({
                ...current,
                author: {
                    ...current.author,
                    subscribedByCurrentUser: res.data.subscribed,
                    subscribersCount: res.data.subscribersCount
                }
            }));
        } catch (err) {
            toast.error(errorMessage(err));
        }
    };

    const handleComment = async (e) => {
        e.preventDefault();
        const text = commentText.trim();
        if (!text) return;

        setIsSending(true);
        try {
            const res = await backend.post('/vlog/comment', { vlogId: initialVlog.id, text });
            setComments((current) => [res.data.comment, ...current]);
            setCommentText('');
        } catch (err) {
            toast.error(errorMessage(err));
        } finally {
            setIsSending(false);
        }
    };

    return (
        <Modal label={vlog.title} className={Styles.modal} onClose={onClose}>
            <video className={Styles.video} src={videoUrl(initialVlog.id)} controls playsInline onPlay={handlePlay} />

            <div className={Styles.header}>
                <h2 className={Styles.title}>{vlog.title}</h2>
                <LikeButton vlog={vlog} onLiked={(_, fields) => update(fields)} className={Styles.like} />
            </div>

            <div className={Styles.meta}>
                <span>{vlog.views} views</span>
                <span>{timeAgo(vlog.createdAt)}</span>
                {vlog.tags.length > 0 && (
                    <span className={Styles.tags}>
                        Tags:
                        {vlog.tags.map((tag) => <span key={tag} className="chip">{tag}</span>)}
                    </span>
                )}
            </div>

            {author && (
                <div className={Styles.author}>
                    <span>by <strong>{author.nume}</strong></span>
                    <span>{author.subscribersCount} subscribers</span>
                    {canSubscribe && (
                        <button type="button" className="btn btn-sm" onClick={handleSubscribe}>
                            {author.subscribedByCurrentUser ? 'Unsubscribe' : 'Subscribe'}
                        </button>
                    )}
                </div>
            )}

            {vlog.description && <p className={Styles.description}>{vlog.description}</p>}

            <div className={Styles.commentsTitle}>{comments.length} Comments</div>
            <form onSubmit={handleComment}>
                <input
                    className={Styles.commentInput}
                    placeholder={user ? 'Leave a comment...' : 'Intră în cont ca să comentezi'}
                    aria-label="Leave a comment"
                    disabled={!user || isSending}
                    maxLength={500}
                    value={commentText}
                    onChange={(e) => setCommentText(e.target.value)}
                />
            </form>
            {comments.length > 0 && (
                <ul className={Styles.comments}>
                    {comments.map((comment) => (
                        <li key={comment.id}>
                            <div className={Styles.commentHead}>
                                <strong>{comment.userName}</strong>
                                <span>{timeAgo(comment.createdAt)}</span>
                            </div>
                            <p>{comment.text}</p>
                        </li>
                    ))}
                </ul>
            )}
        </Modal>
    );
}

export default VlogModal;
