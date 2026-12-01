export const prerender = true;

// Sidebar "On this page" nav (rendered by Header.svelte), built at build time.
//
// Static pages: add data-toc to any <section id="..."> to list it, using the
// section's <h2> text, or data-toc="Short name" to set the label.
//
// Pages whose sections come from data (e.g. Publications' years) can return
// `toc: [{ id, label }]` from their own +page.js load(); that takes priority.
const sources = import.meta.glob('./**/+page.svelte', { query: '?raw', import: 'default', eager: true });

function clean(html) {
    return html.replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
}

function tocOf(src) {
    const toc = [];
    for (const [, attrs, rest] of src.matchAll(/<section\b([^>]*)>(?=([\s\S]{0,400}))/g)) {
        const marker = attrs.match(/\bdata-toc(?:="([^"]*)")?/);
        const id = attrs.match(/\bid="([^"]+)"/)?.[1];
        if (!marker || !id) continue;
        const heading = rest.match(/^\s*<h2[^>]*>([\s\S]*?)<\/h2>/)?.[1];
        const label = marker[1] || (heading && clean(heading)) || id;
        toc.push({ id, label });
    }
    return toc;
}

// './tools/genai-contract/+page.svelte' -> '/tools/genai-contract'
const tocs = Object.fromEntries(
    Object.entries(sources).map(([path, src]) => [
        path.slice(1).replace(/\/\+page\.svelte$/, '') || '/',
        tocOf(src)
    ])
);

export function load({ route }) {
    const toc = tocs[route.id];
    return toc?.length ? { toc } : {};
}
