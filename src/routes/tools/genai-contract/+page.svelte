<script>
    import Title from "$lib/components/Title.svelte";
    import Tool from "$lib/components/Tool.svelte";
    import RelatedPapers from "$lib/components/RelatedPapers.svelte";
    import data from '/src/data/genai-contract.json';

    const EMAIL = 'aadarsh@umich.edu';
    const adoptMail = `mailto:${EMAIL}?subject=${encodeURIComponent('Using the GenAI Contract')}&body=${encodeURIComponent(`Hi Aadarsh,

I'm using (or planning to use) the GenAI Contract.

Name:
Institution:
Course (name/number):
Term(s):
Link to my adapted version, and what I changed (optional):

List my course publicly on the contract page? (yes / no)
Add me to the GenAI Contract users mailing list? (yes / no)
`)}`;
</script>

<Title text="GenAI Contract" />

<Tool id="genai-contract">

<section id="related-paper" data-toc>
    <h2>Related Paper</h2>
    <RelatedPapers tool="genai-contract" />
</section>

<section id="overview" data-toc>
    <h2>Overview</h2>
    <p>
        The GenAI Contract is a structured reflection tool designed to scaffold students' decision-making about when and how to use Generative AI while learning programming. Rather than prohibiting or mandating use, it helps students articulate their own learning goals and create personalized guidelines aligned with those goals.
    </p>
    <p>
        The contract is <strong>non-binding and graded for completion only</strong>. The goal is intentionality, not policing behavior. In our implementation with N=217 students, 58% reported the intervention changed how they thought about GenAI use.
    </p>
    <p>
        It draws on self-regulated learning, harm reduction, and implementation intentions; the <a href="#related-paper">paper</a> explains how.
    </p>
</section>

<section id="usage" data-toc="How to use it">
    <h2>How to Use It</h2>
    <p>
        The intervention is four reflection prompts across eleven weeks. It sits on top of your course's existing structure, so no assignments need redesigning, and it isn't tied to specific content, so it works in any programming course regardless of language, level, or student population.
    </p>

    <div class="item-list">
        <div class="row">
            <div class="row-head">
                <strong>Contract Template — Steps 1 &amp; 2</strong>
                <a href="https://docs.google.com/document/d/1yEyr4tNz69HRgy55hUAgE5rBMP1A2PLEC82vzGa-1zY/copy">Make a copy</a>
            </div>
            <div class="meta">Week 2</div>
            <p>Students articulate learning goals (Step 1) and create personal GenAI usage guidelines (Step 2).</p>
        </div>
        <div class="row">
            <div class="row-head">
                <strong>Student Examples</strong>
                <a href="https://docs.google.com/spreadsheets/d/185iut_rWdwPHh_xIvdQAsmqBVhZIw9swI1DuYfsb9KE/copy">Make a copy</a>
            </div>
            <div class="meta">Week 2 (optional)</div>
            <p>Sample goals and guidelines from our Fall 2025 implementation, organized by student goal type.</p>
        </div>
        <div class="row">
            <div class="row-head">
                <strong>Contract Template — Step 3</strong>
                <a href="https://docs.google.com/document/d/1TiYQ0NTanFO4uYl5yUcaCN0iqg6I83f_fgc07c7c2q0/copy">Make a copy</a>
            </div>
            <div class="meta">Week 5 (post-Midterm 1)</div>
            <p>Students describe actual usage, evaluate goal alignment, and revise guidelines.</p>
        </div>
        <div class="row">
            <div class="row-head">
                <strong>Contract Template — Step 4</strong>
                <a href="https://docs.google.com/document/d/16_2hDylo8uewejp5w14J11w9098NEH-mADrunDjmKQ0/copy">Make a copy</a>
            </div>
            <div class="meta">Week 11 (post-Midterm 2)</div>
            <p>Final reflection on the semester, including what they learned about themselves as learners.</p>
        </div>
    </div>

    <p class="note">
        Steps 1 and 2 are distributed as a copyable Google Doc. Steps 3 and 4 are distributed as text for students to paste into their existing document, so the contract accumulates as a single document across the semester.
    </p>

    <h3>Adapting it to your course</h3>
    <ul>
        <li><strong>Time the checkpoints to your assessments.</strong> We placed Steps 3 and 4 right after each midterm; exams or major projects work too.</li>
        <li><strong>Grade for completion, never for content.</strong> We made each reflection worth a few completion points (about 1.5% of the final grade in total), enough to get participation without creating pressure, so students write honestly.</li>
        <li>
            <strong>Keep it visible between checkpoints.</strong> After Fall 2025 students said the contract was "out of sight, out of mind," we added this line to the top of every homework file:
            <div class="boxed code-block">
                <code># Did your use of GenAI on this assignment align with your goals and guidelines? (yes / mostly / partially / not really / I intentionally adjusted, and why):</code>
            </div>
        </li>
        <li><strong>Make clear that non-use is a valid outcome.</strong> The contract is not a requirement to use GenAI.</li>
    </ul>
</section>

<section id="community" data-toc="Who uses it">
    <h2>Who Uses It</h2>
    <p>
        Are you using the contract, or thinking about it? Let me know. With your permission I'll list your course here and add you to a low-traffic mailing list of instructors using the contract, where we share what's working and what we've changed.
    </p>
    <p>
        <a class="button accent" href={adoptMail}>I'm using the GenAI Contract</a>
    </p>
    <p class="note">This opens a pre-filled email to {EMAIL}.</p>

    <div class="item-list">
        {#each data.adopters as a}
            <div class="row">
                <div class="row-head">
                    <span><strong>{a.institution}</strong>{#if a.original} <span class="pill accent">original</span>{/if}</span>
                    <span class="meta">{a.terms}</span>
                </div>
                <div class="meta">
                    {a.course}{#if a.link} · <a href={a.link}>their version</a>{/if}
                </div>
                {#if a.changes}<p>{a.changes}</p>{/if}
            </div>
        {/each}
    </div>
</section>

<section id="citation" data-toc="How to cite">
    <h2>How to Cite</h2>
    <div class="boxed citation-box">
        Aadarsh Padiyath, Jessica Shen, and Barbara Ericson. 2026.
        Self-Regulated Personal Contracts as a Harm Reduction Approach to Generative AI in Undergraduate Programming Education.
        In <em>Proceedings of the 31st ACM Conference on Innovation and Technology in Computer Science Education V.1 (ITiCSE 2026)</em>,
        July 13–15, 2026, Madrid, Spain. ACM, New York, NY, USA, 7 pages.
    </div>
</section>

</Tool>

<style>
    .row-head a { white-space: nowrap; font-size: 0.875em; }

    .code-block {
        font-family: ui-monospace, Menlo, monospace;
        font-size: 0.85em;
        line-height: 1.5;
        overflow-x: auto;
    }

    .citation-box {
        line-height: 1.6;
        font-size: 0.95em;
    }
</style>
