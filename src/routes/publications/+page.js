import pubs from '/src/data/pubs.json';

// Sidebar "On this page" nav (rendered by Header.svelte): In Progress + one entry per year.
export function load() {
    const hasInProgress = pubs.some((p) => p.status === 'in progress');
    const years = [...new Set(pubs.filter((p) => p.status !== 'in progress').map((p) => p.year))]
        .sort((a, b) => b - a);

    return {
        toc: [
            ...(hasInProgress ? [{ id: 'in-progress', label: 'In progress' }] : []),
            ...years.map((y) => ({ id: `year-${y}`, label: String(y) }))
        ]
    };
}
