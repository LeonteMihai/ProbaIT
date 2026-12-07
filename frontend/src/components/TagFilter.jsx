import Styles from './TagFilter.module.css';
import { useState } from 'react';

// "Filters" button that opens the FILTER BY TAGS panel
function TagFilter({ value, onChange }) {
    const [isOpen, setIsOpen] = useState(Boolean(value));

    return (
        <div className={Styles.root}>
            <button
                type="button"
                className={`btn btn-sm ${Styles.toggle}`}
                onClick={() => setIsOpen(!isOpen)}
                aria-expanded={isOpen}
            >
                <i className={`svg_mask ${Styles.icon}`}></i>
                Filters
            </button>
            {isOpen && (
                <div className={Styles.panel}>
                    <div className={Styles.title}>FILTER BY TAGS</div>
                    <input
                        type="search"
                        className={Styles.input}
                        placeholder="Search..."
                        aria-label="Filter by tag"
                        value={value}
                        onChange={(e) => onChange(e.target.value)}
                    />
                </div>
            )}
        </div>
    );
}

export default TagFilter;
