import Styles from './VlogForm.module.css';
import { useState } from 'react';
import toast from 'react-hot-toast';
import backend, { errorMessage, videoUrl } from '../api/backend';
import Modal from './Modal';

// Opened from the three dots on a profile card: details and delete
function VlogInfoModal({ vlog, onClose, onDeleted }) {
    const [isDeleting, setIsDeleting] = useState(false);

    const handleDelete = async () => {
        if (!window.confirm('Ștergi acest vlog?')) return;

        setIsDeleting(true);
        try {
            const res = await backend.post('/vlog/remove', { vlogId: vlog.id });
            toast.success(res.data.message);
            onDeleted(vlog.id);
            onClose();
        } catch (err) {
            toast.error(errorMessage(err));
            setIsDeleting(false);
        }
    };

    return (
        <Modal label="Vlog details" className={Styles.modal} onClose={onClose}>
            <div className={Styles.layout}>
                <div className={`${Styles.media} ${Styles.mediaSmall}`}>
                    <video src={videoUrl(vlog.id)} controls playsInline className={Styles.preview} />
                </div>
                <div className={Styles.fields}>
                    <div className={Styles.field}>
                        <span>Video name:</span>
                        <span className={Styles.value}>{vlog.title}</span>
                    </div>
                    <div className={Styles.field}>
                        <span>Description:</span>
                        <span className={Styles.value}>{vlog.description || 'NONE'}</span>
                    </div>
                    <div className={Styles.field}>
                        <span>Tags:</span>
                        <span className={Styles.value}>{vlog.tags.length ? vlog.tags.join(', ') : 'NONE'}</span>
                    </div>
                </div>
            </div>
            <div className={Styles.actions}>
                <button type="button" className={`btn ${Styles.action}`} onClick={handleDelete} disabled={isDeleting}>
                    {isDeleting ? 'Deleting...' : 'Delete video'}
                </button>
            </div>
        </Modal>
    );
}

export default VlogInfoModal;
