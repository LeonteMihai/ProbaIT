import Styles from './LikeButton.module.css';
import { useContext, useState } from 'react';
import toast from 'react-hot-toast';
import backend, { errorMessage } from '../api/backend';
import { AuthContext } from '../context/AuthContext';
import liked from '../assets/icons/like-1.svg';
import notLiked from '../assets/icons/like-0.svg';

// Toggles the like and reports { likesCount, likedByCurrentUser } to the parent
function LikeButton({ vlog, onLiked, className = '' }) {
    const { user } = useContext(AuthContext);
    const [isBusy, setIsBusy] = useState(false);

    const handleClick = async () => {
        if (!user) {
            toast.error('Intră în cont ca să dai like.');
            return;
        }

        setIsBusy(true);
        try {
            const res = await backend.post('/vlog/like', { vlogId: vlog.id });
            onLiked(vlog.id, {
                likesCount: res.data.likesCount,
                likedByCurrentUser: res.data.likedByCurrentUser
            });
        } catch (err) {
            toast.error(errorMessage(err));
        } finally {
            setIsBusy(false);
        }
    };

    return (
        <button
            type="button"
            className={`${Styles.like} ${className}`}
            onClick={handleClick}
            disabled={isBusy}
            aria-pressed={vlog.likedByCurrentUser}
            title={vlog.likedByCurrentUser ? 'Unlike' : 'Like'}
        >
            <img src={vlog.likedByCurrentUser ? liked : notLiked} alt="" />
            <span>{vlog.likesCount}</span>
        </button>
    );
}

export default LikeButton;
