import Styles from './Vlogs.module.css';
import { useContext, useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import backend, { errorMessage } from '../api/backend';
import { AuthContext } from '../context/AuthContext';
import { useDebouncedValue } from '../utils/useDebouncedValue';
import CardTrack from '../components/CardTrack';
import TagFilter from '../components/TagFilter';
import VlogCard from '../components/VlogCard';
import VlogModal from '../components/VlogModal';
import phone from '../assets/Group.png';

// Loads a list and ignores the answer of a request that a newer one replaced
const loadList = (url, params, setList) => {
    const controller = new AbortController();
    backend.get(url, { params, signal: controller.signal })
        .then((res) => setList(res.data.vlogs))
        .catch((err) => {
            if (!controller.signal.aborted) toast.error(errorMessage(err));
        });
    return () => controller.abort();
};

function Vlogs() {
    const { user } = useContext(AuthContext);
    const [search, setSearch] = useState('');
    const [tag, setTag] = useState('');
    const debouncedSearch = useDebouncedValue(search.trim());
    const debouncedTag = useDebouncedValue(tag.trim());
    const [vlogs, setVlogs] = useState(null);
    const [best, setBest] = useState([]);
    const [selected, setSelected] = useState(null);

    // userId is a dependency because likedByCurrentUser changes with the account
    const userId = user?.userId;

    useEffect(
        () => loadList('/vlog/list', { search: debouncedSearch || undefined, tag: debouncedTag || undefined }, setVlogs),
        [debouncedSearch, debouncedTag, userId]
    );

    useEffect(() => loadList('/vlog/best', {}, setBest), [userId]);

    const patchVlog = (id, fields) => {
        const patch = (list) => list?.map((vlog) => (vlog.id === id ? { ...vlog, ...fields } : vlog));
        setVlogs(patch);
        setBest(patch);
    };

    return (
        <div className={Styles.page}>
            <img src={phone} className={Styles.phone} alt="" aria-hidden="true" />

            <label className={Styles.search}>
                <input
                    type="search"
                    placeholder="Search"
                    aria-label="Search vlogs"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />
                <i className={`svg_mask ${Styles.searchIcon}`}></i>
            </label>

            <div className={Styles.columns}>
                <section className={Styles.panel}>
                    <h2 className={Styles.panelTitle}>VLOGURI IT</h2>
                    <div className={Styles.toolbar}>
                        <TagFilter value={tag} onChange={setTag} />
                    </div>
                    <CardTrack columns={2} mediumColumns={1}>
                        {vlogs?.map((vlog) => (
                            <VlogCard key={vlog.id} vlog={vlog} onOpen={setSelected} onLiked={patchVlog} />
                        ))}
                    </CardTrack>
                    {vlogs?.length === 0 && <p className={Styles.empty}>No results</p>}
                </section>

                <section className={`${Styles.panel} ${Styles.best}`}>
                    <h2 className={Styles.panelTitle}>MOST LIKED</h2>
                    <CardTrack>
                        {best.map((vlog) => (
                            <VlogCard key={vlog.id} vlog={vlog} compact onOpen={setSelected} onLiked={patchVlog} />
                        ))}
                    </CardTrack>
                    {best.length === 0 && <p className={Styles.empty}>No results</p>}
                </section>
            </div>

            {selected && (
                <VlogModal vlog={selected} onClose={() => setSelected(null)} onChange={patchVlog} />
            )}
        </div>
    );
}

export default Vlogs;
