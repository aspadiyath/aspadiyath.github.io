<script>
    import headshot from '/images/headshot.png';
    import Social from "$lib/components/Social.svelte";
    import { page } from '$app/stores';
    import { onMount } from 'svelte';

    // Sidebar entries come from load() data: see src/routes/+layout.js.
    $: toc = $page.data?.toc ?? [];
    let activeId = null;

    function updateActive() {
        let current = toc[0]?.id ?? null;
        for (const item of toc) {
            const el = document.getElementById(item.id);
            if (el && el.getBoundingClientRect().top <= 140) current = item.id;
        }
        activeId = current;
    }

    onMount(updateActive);
    $: if (typeof window !== 'undefined' && toc) setTimeout(updateActive, 0);
</script>

<svelte:window on:scroll={updateActive} />

<section>
    <a href="/"><img src="{headshot}" alt="Headshot of Aadarsh Padiyath"/></a>
    <h1>Aadarsh Padiyath</h1>
    <div class="metadata">
        <a href="https://www.mypronouns.org/he-him">he/him/his</a><br/>
        Postdoctoral Research Fellow<br/>
        <a href="https://si.umich.edu">The School of Information</a><br/>
        <a href="https://umich.edu">University of Michigan, Ann Arbor</a>
    </div>
    <Social/>
</section>
<hr/>
<nav>
    <a href="/" class:active={$page.url.pathname === '/'}>Research</a>
    <a href="/publications" class:active={$page.url.pathname.startsWith('/publications')}>Publications</a>
    <a href="/tools" class:active={$page.url.pathname.startsWith('/tools')}>Tools</a>
    <a href="/writing" class:active={$page.url.pathname.startsWith('/writing')}>Writing</a>
    <a href="/Aadarsh_Padiyath_CV.pdf">CV</a>
</nav>

{#if toc.length}
    <aside class="toc" aria-label="On this page">
        <div class="toc-label">On this page</div>
        <ul>
            {#each toc as item}
                <li><a href="#{item.id}" class:current={activeId === item.id}>{item.label}</a></li>
            {/each}
        </ul>
    </aside>
{/if}

<style>
    .toc {
        position: sticky;
        top: 2em;
        margin-top: 2em;
        font-size: var(--small-font-size);
    }

    .toc-label {
        font-size: 0.8em;
        font-weight: 600;
        letter-spacing: 0.08em;
        text-transform: uppercase;
        color: var(--text-muted);
        padding-left: var(--padding);
        margin-bottom: 0.25em;
    }

    .toc ul {
        list-style: none;
        padding: 0;
        margin: 0;
        line-height: 1.7;
    }

    /* Same treatment as the main nav links */
    .toc a {
        display: inline-block;
        padding-left: var(--padding);
        padding-right: var(--padding);
        border-radius: var(--roundedness);
    }

    .toc a:hover {
        background-color: var(--surface);
        text-decoration: none;
    }

    .toc a.current {
        font-weight: 500;
        text-decoration: underline;
        text-underline-offset: 2px;
    }

    @media only screen and (max-width: 800px) {
        .toc {
            display: none;
        }
    }

    img {
        width: calc(100% - 1em);
        padding: 0;
        border-radius: 0.5em;
        display: block;
        margin-right: 1em;
        margin-bottom: 1em;
        max-width: 10em;
    }

    nav, .metadata {
        line-height: 1.7;
        font-size: var(--small-font-size);
    }

    nav {
        display: flex;
        flex-direction: row;
        flex-wrap: wrap;
        row-gap: calc(var(--padding) / 2);
    }

    :global(nav > *) {
        padding-left: var(--padding);
        padding-right: var(--padding);
        border-radius: var(--roundedness);
    }

    :global(nav > a:hover) {
        background-color: var(--surface);
        text-decoration: none;
    }

    :global(nav > a.active) {
        font-weight: 500;
        text-decoration: underline;
        text-underline-offset: 2px;
    }
</style>
