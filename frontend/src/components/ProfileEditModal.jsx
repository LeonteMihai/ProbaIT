import Styles from './ProfileEditModal.module.css';
import { useContext, useState } from 'react';
import toast from 'react-hot-toast';
import backend, { errorMessage } from '../api/backend';
import { AuthContext } from '../context/AuthContext';
import Modal from './Modal';
import IconInput from './IconInput';

function ProfileEditModal({ profile, onClose, onSaved }) {
    const { login } = useContext(AuthContext);
    const [nume, setNume] = useState(profile.nume);
    const [telefon, setTelefon] = useState(profile.telefon);
    const [email, setEmail] = useState(profile.email);
    const [isSaving, setIsSaving] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSaving(true);
        try {
            const res = await backend.post('/user/edit', { nume, telefon, email });
            // The token carries the name and e-mail, so the header and guards need the new one
            login(res.data.token);
            onSaved(res.data.user);
            toast.success(res.data.message);
            onClose();
        } catch (err) {
            toast.error(errorMessage(err));
            setIsSaving(false);
        }
    };

    return (
        <Modal label="Edit profile" className={Styles.modal} onClose={onClose}>
            <h2 className={Styles.title}>Edit Profile</h2>
            <form className={Styles.form} onSubmit={handleSubmit}>
                <IconInput icon="user" type="text" placeholder="Full name" autoComplete="name"
                    value={nume} onChange={(e) => setNume(e.target.value)} required />
                <IconInput icon="phone" type="tel" placeholder="Telephone" autoComplete="tel"
                    value={telefon} onChange={(e) => setTelefon(e.target.value)} required />
                <IconInput icon="email" type="email" placeholder="E-mail" autoComplete="email"
                    value={email} onChange={(e) => setEmail(e.target.value)} required />
                <button className={`btn ${Styles.btn}`} type="submit" disabled={isSaving}>Save</button>
            </form>
        </Modal>
    );
}

export default ProfileEditModal;
