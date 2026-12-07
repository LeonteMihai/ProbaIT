import Styles from './Profile.module.css';
import { useContext, useEffect, useRef, useState } from 'react';
import toast from 'react-hot-toast';
import backend, { errorMessage, avatarUrl } from '../api/backend';
import { AuthContext } from '../context/AuthContext';
import { useDebouncedValue } from '../utils/useDebouncedValue';
import BackgroundArea from '../components/BackgroundArea';
import TagFilter from '../components/TagFilter';
import VlogCard from '../components/VlogCard';
import VlogModal from '../components/VlogModal';
import VlogInfoModal from '../components/VlogInfoModal';
import VlogAddModal from '../components/VlogAddModal';
import ProfileEditModal from '../components/ProfileEditModal';

function Profile() {
    const { user } = useContext(AuthContext);
    const [profile, setProfile] = useState(null);
    const [vlogs, setVlogs] = useState(null);
    const [tag, setTag] = useState('');
    const debouncedTag = useDebouncedValue(tag.trim());
    // Which dialog is open: { type: 'open' | 'info' | 'add' | 'edit', vlog? }
    const [dialog, setDialog] = useState(null);
    const avatarInput = useRef(null);

    useEffect(() => {
        const controller = new AbortController();
        backend.get('/user/get', { signal: controller.signal })
            .then((res) => setProfile(res.data.user))
            .catch((err) => {
                if (!controller.signal.aborted) toast.error(errorMessage(err));
            });
        return () => controller.abort();
    }, []);

    useEffect(() => {
        const controller = new AbortController();
        backend.get('/vlog/my', { params: { tag: debouncedTag || undefined }, signal: controller.signal })
            .then((res) => setVlogs(res.data.vlogs))
            .catch((err) => {
                if (!controller.signal.aborted) toast.error(errorMessage(err));
            });
        return () => controller.abort();
    }, [debouncedTag]);

    const closeDialog = () => setDialog(null);

    const patchVlog = (id, fields) => {
        setVlogs((list) => list?.map((vlog) => (vlog.id === id ? { ...vlog, ...fields } : vlog)));
    };

    const handleAvatarChange = async (e) => {
        const file = e.target.files[0];
        e.target.value = '';
        if (!file) return;

        const form = new FormData();
        form.append('file', file);
        try {
            const res = await backend.post('/user/avatar', form);
            setProfile((current) => ({ ...current, avatarUploadId: res.data.user.avatarUploadId }));
            toast.success(res.data.message);
        } catch (err) {
            toast.error(errorMessage(err));
        }
    };

    return (
        <BackgroundArea>
            <div className={Styles.profile}>
                <div className={Styles.header}>
                    <button
                        type="button"
                        className={Styles.avatar}
                        onClick={() => avatarInput.current.click()}
                        title="Change profile picture"
                        aria-label="Change profile picture"
                    >
                        {profile?.avatarUploadId
                            ? <img src={avatarUrl(user.userId, profile.avatarUploadId)} alt="" />
                            : <i className={`svg_mask ${Styles.camera}`}></i>}
                    </button>
                    <input ref={avatarInput} type="file" accept="image/jpeg,image/png,image/gif,image/webp" hidden onChange={handleAvatarChange} />
                    <div className={Styles.identity}>
                        <h1 className={`truncate ${Styles.name}`}>{profile?.nume ?? user.nume}</h1>
                        <div className={Styles.meta}>
                            <span>Subscribers : {profile?.subscribersCount ?? 0}</span>
                            <button type="button" className={`btn btn-sm ${Styles.headerBtn}`} disabled={!profile}
                                onClick={() => setDialog({ type: 'edit' })}>
                                Edit Profile
                            </button>
                        </div>
                    </div>
                </div>

                <div className={Styles.toolbar}>
                    <button type="button" className={`btn btn-sm ${Styles.headerBtn}`} onClick={() => setDialog({ type: 'add' })}>
                        Create Post
                    </button>
                    <h2 className={Styles.title}>My Vlogs</h2>
                    <TagFilter value={tag} onChange={setTag} />
                </div>

                <div className={Styles.grid}>
                    {vlogs?.map((vlog) => (
                        <VlogCard
                            key={vlog.id}
                            vlog={vlog}
                            variant="mine"
                            onOpen={(item) => setDialog({ type: 'open', vlog: item })}
                            onMenu={(item) => setDialog({ type: 'info', vlog: item })}
                        />
                    ))}
                </div>
                {vlogs?.length === 0 && <p className={Styles.empty}>No results</p>}
            </div>

            {dialog?.type === 'open' && (
                <VlogModal vlog={dialog.vlog} onClose={closeDialog} onChange={patchVlog} />
            )}
            {dialog?.type === 'info' && (
                <VlogInfoModal
                    vlog={dialog.vlog}
                    onClose={closeDialog}
                    onDeleted={(id) => setVlogs((list) => list.filter((vlog) => vlog.id !== id))}
                />
            )}
            {dialog?.type === 'add' && (
                <VlogAddModal onClose={closeDialog} onCreated={(vlog) => setVlogs((list) => [vlog, ...(list ?? [])])} />
            )}
            {dialog?.type === 'edit' && (
                <ProfileEditModal profile={profile} onClose={closeDialog} onSaved={setProfile} />
            )}
        </BackgroundArea>
    );
}

export default Profile;
