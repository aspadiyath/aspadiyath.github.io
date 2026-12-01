<script>
    // Lists a tool's papers (tools.json `papers` ids) using the same cards as the Publications page.
    import Publication from "$lib/components/Publication.svelte";
    import * as pub_dict from '/src/data/pubs.json';
    import * as tools_dict from '/src/data/tools.json';

    export let tool;

    $: ids = tools_dict.default.find((t) => t.id === tool)?.papers ?? [];
    $: papers = ids.map((id) => pub_dict.default.find((p) => p.id === id)).filter(Boolean);
</script>

<div class="pub-cards">
    {#each papers as paper}
        <div class="item-list">
            <Publication {paper} showTools={false} />
        </div>
    {/each}
</div>

<style>
    .pub-cards {
        display: flex;
        flex-direction: column;
        gap: 0.5em;
        margin-bottom: 0.75em;
    }

    .pub-cards :global(.item-list) {
        margin-bottom: 0;
    }
</style>
