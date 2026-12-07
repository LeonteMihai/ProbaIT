const UNITS = [
    ['y', 365 * 24 * 3600],
    ['mo', 30 * 24 * 3600],
    ['d', 24 * 3600],
    ['h', 3600],
    ['m', 60]
];

// "12h ago", as in the design
export const timeAgo = (date) => {
    const seconds = Math.max(0, (Date.now() - new Date(date).getTime()) / 1000);
    for (const [unit, size] of UNITS) {
        if (seconds >= size) return `${Math.floor(seconds / size)}${unit} ago`;
    }
    return 'just now';
};
