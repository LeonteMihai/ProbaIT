import Styles from './VlogForm.module.css';
import { useEffect, useRef, useState } from 'react';
import toast from 'react-hot-toast';
import backend, { errorMessage } from '../api/backend';
import Modal from './Modal';

function VlogAddModal({ onClose, onCreated }) {
    const [file, setFile] = useState(null);
    const [previewUrl, setPreviewUrl] = useState(null);
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [tags, setTags] = useState('');
    const [progress, setProgress] = useState(null);
    const fileInput = useRef(null);

    // Free the previous preview URL when it changes and when the dialog closes
    useEffect(() => () => {
        if (previewUrl) URL.revokeObjectURL(previewUrl);
    }, [previewUrl]);

    const handleFileChange = (e) => {
        const selected = e.target.files[0];
        if (!selected) return;
        setFile(selected);
        setPreviewUrl(URL.createObjectURL(selected));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!file) {
            toast.error('Alege un video.');
            return;
        }

        const form = new FormData();
        form.append('title', title);
        form.append('description', description);
        form.append('tags', tags);
        form.append('file', file);

        setProgress(0);
        try {
            const res = await backend.post('/vlog/add', form, {
                onUploadProgress: (event) => {
                    if (event.total) setProgress(Math.round((event.loaded * 100) / event.total));
                }
            });
            toast.success(res.data.message);
            onCreated(res.data.vlog);
            onClose();
        } catch (err) {
            toast.error(errorMessage(err));
            setProgress(null);
        }
    };

    return (
        <Modal label="Create post" className={Styles.modal} onClose={onClose}>
            <form className={Styles.layout} onSubmit={handleSubmit}>
                <div className={Styles.media}>
                    {previewUrl && <video src={previewUrl} controls className={Styles.preview} />}
                    <button type="button" className={Styles.upload} onClick={() => fileInput.current.click()}>
                        <i className={`svg_mask ${Styles.clip}`}></i>
                        {file ? 'Change video' : 'Upload video'}
                    </button>
                    <input
                        ref={fileInput}
                        type="file"
                        accept="video/mp4,video/webm,video/ogg,video/quicktime"
                        hidden
                        onChange={handleFileChange}
                    />
                </div>
                <div className={Styles.fields}>
                    <label className={Styles.field}>
                        <span>Video name:</span>
                        <input value={title} onChange={(e) => setTitle(e.target.value)} required minLength={2} maxLength={100} />
                    </label>
                    <label className={Styles.field}>
                        <span>Description:</span>
                        <textarea rows={2} value={description} onChange={(e) => setDescription(e.target.value)} maxLength={2000} />
                    </label>
                    <label className={Styles.field}>
                        <span>Tags:</span>
                        <input placeholder="IT, Sport" value={tags} onChange={(e) => setTags(e.target.value)} />
                    </label>
                    <button className={`btn ${Styles.action}`} type="submit" disabled={progress !== null}>
                        {progress !== null ? `Uploading ${progress}%` : 'Post vlog'}
                    </button>
                </div>
            </form>
        </Modal>
    );
}

export default VlogAddModal;
