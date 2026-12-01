import{s as U,o as te,e as ye,p as we,f as me,w as ue,k as he,l as ge}from"../chunks/BSeaJ4Cw.js";import{S as Q,s as J,m as g,w as fe,t as I,a as p,b,f as u,d as A,h as be,n as h,z as ve,k as B,C as D,B as H,v as N,e as L,g as C,p as S,j as O,y as x,A as E,u as _e,o as re,l as Ce}from"../chunks/ogZQYApR.js";import{g as xe}from"../chunks/D0QH3NT1.js";import{e as le}from"../chunks/D6YF6ztN.js";import{p as Te}from"../chunks/aXzEP_xW.js";const ke=`<script>
    import Title from "$lib/components/Title.svelte";
    import Project from "$lib/components/Project.svelte";
    import * as projects_dict from '/src/data/projects.json';
    import * as pub_dict from '/src/data/pubs.json';

    let projects = projects_dict.default;
    let publications = pub_dict.default;

    // Sort projects: current first, then by most recent publication year (descending)
    let sortedProjects = [...projects].sort((a, b) => {
        // First priority: current projects before past projects
        if (a.status === 'current' && b.status !== 'current') return -1;
        if (a.status !== 'current' && b.status === 'current') return 1;

        // Second priority: sort by most recent publication year
        const aPubs = publications.filter(pub => a.publications && a.publications.includes(pub.id));
        const bPubs = publications.filter(pub => b.publications && b.publications.includes(pub.id));

        const aMaxYear = aPubs.length > 0 ? Math.max(...aPubs.map(p => p.year)) : a.startYear;
        const bMaxYear = bPubs.length > 0 ? Math.max(...bPubs.map(p => p.year)) : b.startYear;

        return bMaxYear - aMaxYear;
    });
<\/script>

<Title text="Research"/>

<h1>
    I design and study interventions to help future computing professionals develop power and agency over technology and its role in society.
</h1>

<p>
    Advised by my amazing collaborators, Barbara Ericson and Mark Guzdial, I currently
    publish work in Computing Education and Human-Computer Interaction communities.
</p>

<hr />

<section id="projects">
    <h2>Research Projects</h2>
    {#each sortedProjects as project}
        <Project {project} allPublications={publications} />
    {/each}
</section>


<style>
    #projects {
        margin-top: 30px;
    }

    #projects h2 {
        font-size: 0.78em;
        font-weight: 600;
        letter-spacing: 0.1em;
        text-transform: uppercase;
        color: var(--text-muted);
        margin-bottom: 1em;
        border-bottom: none;
        padding-bottom: 0;
    }
</style>`,Ae=`<script>
    import Title from "$lib/components/Title.svelte";
<\/script>

<Title text="Funding"/>

<h1>I have received funding from many sources.</h1>

`,$e=`<script>
    import Title from "$lib/components/Title.svelte";
    import Publication from "$lib/components/Publication.svelte";
    import * as pub_dict from '/src/data/pubs.json';

    let publications = [];
    publications = pub_dict.default;

    // Separate in-progress and published papers
    let inProgressPapers = publications.filter(pub => pub.status === "in progress");
    let publishedPapers = publications.filter(pub => pub.status !== "in progress");

    // Group published publications by year
    let publicationsByYear = {};
    publishedPapers.forEach(pub => {
        if (!publicationsByYear[pub.year]) {
            publicationsByYear[pub.year] = [];
        }
        publicationsByYear[pub.year].push(pub);
    });

    // Get sorted years (descending)
    let years = Object.keys(publicationsByYear).sort((a, b) => b - a);

    // Year milestones
    const yearMilestones = {
        2026: "2026 - Graduating with PhD in Information; Began Postdoctoral Research Fellowship",
        2021: "2021 - Graduated with Master's in Computer Science; Began PhD",
        2020: "2020 - Began Master's Degree"
    };

    function getYearHeader(year) {
        return yearMilestones[year] || year;
    }
<\/script>

<Title text="Publications" />

<h1> These are my academic publications. </h1>
<p>
    I have published {publishedPapers.length} peer-reviewed papers!
</p>
<p>
    You can see who's citing them on
    <a href="https://scholar.google.com/citations?user=uZf5ZssAAAAJ"
    >Google Scholar</a
    >,
    <a href="https://www.semanticscholar.org/author/Aadarsh-Padiyath/1845856996"
    >Semantic Scholar</a
    >, or
    <a href="https://dl.acm.org/profile/99659566004">ACM</a>.
</p>

<hr />

{#if inProgressPapers.length > 0}
    <section id="in-progress">
        <h2>In Progress</h2>
        <div class="pub-cards">
            {#each inProgressPapers as publication}
                <div class="item-list in-progress-card">
                    <Publication paper={publication} />
                </div>
            {/each}
        </div>
    </section>
    <hr />
{/if}

<section id="publications">
    {#each years as year}
        <h2 id="year-{year}">{getYearHeader(year)}</h2>
        <div class="pub-cards">
            {#each publicationsByYear[year] as publication}
                <div class="item-list">
                    <Publication paper={publication} />
                </div>
            {/each}
        </div>
    {/each}
</section>

<style>
    h2 {
        font-size: 0.82em;
        font-weight: 600;
        letter-spacing: 0.08em;
        text-transform: uppercase;
        color: var(--text-muted);
        margin-top: 1.75em;
        margin-bottom: 0.65em;
        padding-bottom: 0.4em;
        border-bottom: 1px solid var(--border-color);
        scroll-margin-top: 1.5em;
    }

    #in-progress {
        scroll-margin-top: 1.5em;
    }

    #in-progress h2 {
        margin-top: 0;
    }

    .pub-cards {
        display: flex;
        flex-direction: column;
        gap: 0.5em;
        margin-bottom: 0.75em;
    }

    .pub-cards :global(.item-list) {
        margin-bottom: 0;
    }

    .in-progress-card {
        background: transparent;
        border-style: dotted;
    }
</style>


`,Ie=`<script>
    import Title from "$lib/components/Title.svelte";
    import ToolItem from "$lib/components/ToolItem.svelte";
    import * as tools_dict from '/src/data/tools.json';

    let tools = [];
    tools = tools_dict.default;
<\/script>

<Title text="Tools" />

<h1>
    These are tools and interventions developed through my research.
</h1>

<hr />

<section id="tools">
    <div class="pub-cards">
        {#each tools as tool}
            <div class="item-list">
                <ToolItem {tool} />
            </div>
        {/each}
    </div>
</section>

<style>
    .pub-cards {
        display: flex;
        flex-direction: column;
        gap: 0.5em;
    }

    .pub-cards :global(.item-list) {
        margin-bottom: 0;
    }
</style>
`,Pe=`<script>
    import Title from "$lib/components/Title.svelte";
    import Tool from "$lib/components/Tool.svelte";
    import RelatedPapers from "$lib/components/RelatedPapers.svelte";
<\/script>

<Title text="Critical Reflection and Agency in Computing Index" />

<Tool id="critcon-index">

<section id="related-papers" data-toc>
    <h2>Related Papers</h2>
    <RelatedPapers tool="critcon-index" />
</section>

<section id="overview" data-toc>
    <h2>Overview</h2>
    <p>
        The Critical Reflection and Agency in Computing Index, also called the Critical Computing Index (CCI), provides computing educators with a theoretically-grounded
        tool to systematically measure attitudes and perspectives toward ethical development. Through rigorous psychometric validation with 938 participants
        across two studies, we've established strong evidence for the instrument's reliability and validity.
    </p>
</section>

<section id="framework" data-toc="Framework">
    <h2>Theoretical Framework: Critically Conscious Computing</h2>
    <p>
        The index is grounded in <strong>Critically Conscious Computing</strong>, a framework inspired by Paulo Freire's concept of
        <em>conscientização</em> (critical consciousness). We define Critically Conscious Computing as a form of computing practice in which individuals:
    </p>
    <ol class="framework-list">
        <li>
            <strong>Critical Reflection</strong> &mdash; Analyze the sociotechnical implications of computing systems and practices, including issues of power, politics, culture, and equity.
        </li>
        <li>
            <strong>Critical Agency</strong> &mdash; Develop the sense of agency to question and challenge norms, assumptions, and practices in computing.
        </li>
        <li>
            <strong>Critical Action</strong> &mdash; Take action to serve the needs and interests of diverse and marginalized communities, whether through creating new technologies, reshaping existing ones, or resisting the use of computing in harmful ways.
        </li>
    </ol>
    <p>
        Critical consciousness theory posits that as individuals develop a deeper understanding of systemic issues (reflection)
        and recognize their own capacity and power to effect change (agency), they are more likely to engage in transformative praxis (action).
        This index measures the first two components &mdash; reflection and agency &mdash; as foundational attitudes that precede ethical action in computing contexts.
    </p>
</section>

<section id="full-index" data-toc="Full index">
    <h2>Full Index</h2>
    <p>The index consists of 31 Likert-scale items distributed across two main constructs. We recommend administering with a 6-point Likert scale (Strongly Disagree to Strongly Agree).</p>

    <div class="construct-section">
        <h3>Critical Reflection (22 items)</h3>
        <p>
            As a scale, we operationalize this construct as technosolutionism (reverse-coded), valuing marginalized perspectives, and valuing ethics training. We also include two standalone items.
        </p>

        <div class="question-block">
            <div class="question-prompt">
                <strong>Question Wording:</strong> Computing technologies have wide-ranging impacts on society. Please indicate the extent to which you agree or disagree with the following statements:
            </div>

            <div class="subscale">
                <div class="subscale-group">
                    <h5>Standalone Items</h5>
                    <ol class="item-list">
                        <li>Computing should inform, not replace, human decision-making.</li>
                        <li>We should prioritize computational solutions over human judgment. <span class="reverse">(R)</span></li>
                    </ol>
                </div>

                <div class="subscale-group">
                    <h5>Techno-Solutionism <span class="reliability">(4 items, α = .79)</span></h5>
                    <ol class="item-list" start="3">
                        <li>With enough resources, computing technologies can solve any problem. <span class="reverse">(R)</span></li>
                        <li>Datasets that are large enough can overcome any bias in collection. <span class="reverse">(R)</span></li>
                        <li>Biases in datasets can always be corrected with the right techniques. <span class="reverse">(R)</span></li>
                        <li>Computing technologies benefit everyone equally. <span class="reverse">(R)</span></li>
                    </ol>
                </div>

                <div class="subscale-group">
                    <h5>Valuing Marginalized Perspectives <span class="reliability">(2 items, α = .63)</span></h5>
                    <ol class="item-list" start="7">
                        <li>Considering issues of social justice should be a fundamental consideration in the design and development of any computing system.</li>
                        <li>Developing computer software for public use requires input from marginalized groups.</li>
                    </ol>
                </div>
            </div>
        </div>

        <div class="question-block">
            <div class="question-prompt">
                <strong>Question Wording:</strong> Different professions require different training. Please indicate the extent to which you agree or disagree that the following should be part of training for every software engineer:
            </div>

            <div class="subscale">
                <div class="subscale-group">
                    <h5>Valuing Ethics Training <span class="reliability">(7 items, α = .89)</span></h5>
                    <ol class="item-list">
                        <li>The social impacts of software.</li>
                        <li>The environmental impacts of software.</li>
                        <li>Legal considerations in software development.</li>
                        <li>Ethical implications of topics being studied.</li>
                        <li>Collaborating on software development projects with local community groups.</li>
                        <li>Guidelines for discussing ethical issues with others.</li>
                        <li>A software development code of ethics.</li>
                    </ol>
                </div>

                <div class="subscale-group">
                    <h5>Valuing Technical Training <span class="reliability">(comparison items)</span></h5>
                    <ol class="item-list" start="8">
                        <li>Computer architectures. <span class="comparison">(0)</span></li>
                        <li>Databases. <span class="comparison">(0)</span></li>
                        <li>Technical programming skills. <span class="comparison">(0)</span></li>
                        <li>Software quality assurance and testing. <span class="comparison">(0)</span></li>
                        <li>Computer science theory and algorithms. <span class="comparison">(0)</span></li>
                        <li>Identifying requirements to build software. <span class="comparison">(0)</span></li>
                        <li>Data structures. <span class="comparison">(0)</span></li>
                    </ol>
                </div>
            </div>
        </div>
    </div>

    <div class="construct-section">
        <h3>Critical Agency (9 items)</h3>
        <p>
            As a scale, we operationalize this construct as personal effectiveness (the belief in one's ability to uphold ethical conduct and communicate ethics perspectives) and system responsiveness (the belief that ethical concerns raised will be heard and addressed in computing projects and workplaces).
        </p>

        <div class="question-block">
            <div class="question-prompt">
                <strong>Question Wording:</strong> Please indicate the extent to which you agree or disagree with the following:
            </div>

            <div class="subscale">
                <div class="subscale-group">
                    <h5>Personal Effectiveness <span class="reliability">(5 items, α = .89)</span></h5>
                    <ol class="item-list">
                        <li>I have a good understanding of the important ethical and social impacts to consider when developing software.</li>
                        <li>I am able to participate in discussions about ethics and social impacts of computing.</li>
                        <li>I am confident in my own ability to uphold ethical conduct in software development.</li>
                        <li>I am better informed about the ethics and societal impacts of technology than most of my software developer peers.</li>
                        <li>When working on computing projects with others, I could effectively voice my perspectives on ethical issues.</li>
                    </ol>
                </div>

                <div class="subscale-group">
                    <h5>System Responsiveness <span class="reliability">(4 items, α = .84)</span></h5>
                    <ol class="item-list" start="6">
                        <li>There are processes within workplaces to handle reported ethical computing violations or concerns.</li>
                        <li>When I talk about ethical computing issues, my peers usually pay attention.</li>
                        <li>Software development professionals are allowed to have a say about ethical computing concerns at their workplaces.</li>
                        <li>When ethical computing concerns are raised by employees, workplaces are responsive to addressing these concerns.</li>
                    </ol>
                </div>
            </div>
        </div>
    </div>

    <div class="legend">
        <h4>Legend</h4>
        <ul>
            <li><span class="reverse">(R)</span> = Reverse-coded item (higher scores indicate less critical reflection)</li>
            <li><span class="comparison">(0)</span> = Comparison item (not scored as part of ethics subscales)</li>
            <li><span class="reliability">α</span> = Cronbach's alpha (internal consistency reliability)</li>
        </ul>
    </div>
</section>

<section id="usage" data-toc="How to use it">
    <h2>How to Use It</h2>

    <h3>Administration</h3>
    <ul>
        <li>We recommend using a 6-point Likert scale format (from "Strongly Disagree" to "Strongly Agree")</li>
        <li>Administration time: approximately 5-15 minutes</li>
        <li>Can be administered online or in paper format</li>
        <li><a href="https://docs.google.com/forms/d/1GcrBhXXPnx1tJyuTPhen8QgwuOArKsdm3kHT2CS-sWk/template/preview">Copy a ready-made Google Form version</a> to use as a starting point for online administration</li>
    </ul>

    <h3>Scoring & Analysis</h3>
    <ol>
        <li><strong>Reverse-code items marked with (R)</strong> before any analysis. For a 6-point scale, reverse-code as: 1→6, 2→5, 3→4, 4→3, 5→2, 6→1. After reverse-coding, higher scores indicate less technosolutionist beliefs (i.e., more critical reflection).</li>
        <li><strong>Check internal reliability</strong> for each subscale in your sample using Cronbach's alpha (α). When α ≥ .70, calculate the subscale score as the mean of its items. When α &lt; .70, analyze items individually rather than averaging into a composite score.</li>
        <li><strong>Calculate subscale scores</strong> by averaging responses across items within each reliable subscale. Higher scores indicate stronger agreement with the operationalization.</li>
        <li><strong>For the Valuing Technical Training comparison items:</strong> These are not scored as part of the ethics subscales. Instead, compare the mean of Valuing Ethics Training items against the mean of Valuing Technical Training items to assess whether students differentially value ethical vs. technical education.</li>
        <li><strong>Select appropriate statistical tests</strong> based on your design:
            <ul>
                <li><strong>Pre/post (paired) data:</strong> Use the Wilcoxon Signed Rank Test for paired comparisons. Check that the distribution of differences is symmetric (e.g., via Anderson-Darling normality test or graphical inspection); if not symmetric, use the Sign Test instead.</li>
                <li><strong>Independent samples:</strong> Use the Wilcoxon Rank Sum Test (Mann-Whitney U) for comparisons between groups.</li>
            </ul>
        </li>
        <li><strong>Report effect sizes</strong> alongside significance tests: r = Z / √N for Wilcoxon tests, or Cliff's delta for Sign Tests.</li>
    </ol>

    <h3>Recommended Research Applications</h3>
    <ul>
        <li><strong>Pre/Post Assessment:</strong> Measure changes in critical consciousness before and after ethics courses</li>
        <li><strong>Initial Assessment:</strong> Tailor targeted interventions based on specific class profiles</li>
        <li><strong>Program Evaluation:</strong> Compare outcomes across different pedagogical approaches</li>
        <li><strong>Cross-Institutional Studies:</strong> Our standardized measurement enables comparison across institutions</li>
    </ul>

    <h3>Terminology</h3>
    <p>When reporting results, we recommend using the following terms consistently:</p>
    <table class="terminology-table">
        <thead>
            <tr>
                <th>Term</th>
                <th>Refers to</th>
                <th>Example</th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <td><strong>Index</strong></td>
                <td>The full instrument, comprising multiple scales</td>
                <td>The Critical Computing Index (CCI)</td>
            </tr>
            <tr>
                <td><strong>Construct</strong></td>
                <td>A theoretical concept the index aims to measure</td>
                <td>Critical Reflection, Critical Agency</td>
            </tr>
            <tr>
                <td><strong>Operationalization</strong></td>
                <td>How a construct is concretely defined and measured via a group of items</td>
                <td>Technosolutionism, Personal Effectiveness</td>
            </tr>
            <tr>
                <td><strong>Scale</strong></td>
                <td>The set of items that together measure a construct</td>
                <td>The Critical Reflection scale (22 items)</td>
            </tr>
            <tr>
                <td><strong>Sub-scale</strong></td>
                <td>A subset of a scale measuring a specific facet of the construct</td>
                <td>Technosolutionism, Valuing Ethics Training</td>
            </tr>
            <tr>
                <td><strong>Item</strong></td>
                <td>An individual survey question within an operationalization</td>
                <td>"We should prioritize computational solutions over human judgment."</td>
            </tr>
        </tbody>
    </table>
</section>



<section id="citation" data-toc="How to cite">
    <h2>How to Cite</h2>

    <h3>Development Paper</h3>
    <div class="citation-box">
        Aadarsh Padiyath, Mark Guzdial, and Barbara Ericson. 2025.
        Development of the Critical Reflection and Agency in Computing Index.
        In <em>Proceedings of the 2025 CHI Conference on Human Factors in Computing Systems (CHI '25)</em>,
        April 26–May 1, 2025, Yokohama, Japan. ACM, New York, NY, USA, 11 pages.
        <a href="https://doi.org/10.1145/3706598.3713189">https://doi.org/10.1145/3706598.3713189</a>
    </div>

    <h3>Validation Paper</h3>
    <div class="citation-box">
        Aadarsh Padiyath, Casey Fiesler, Mark Guzdial, and Barbara Ericson. 2025.
        Validation of the Critical Reflection and Agency in Computing Index: Do Computing Ethics Courses Make a Difference?
        In <em>ACM Conference on International Computing Education Research V.1 (ICER 2025 Vol. 1)</em>,
        August 3–6, 2025, Charlottesville, VA, USA. ACM, New York, NY, USA, 19 pages.
        <a href="https://doi.org/10.1145/3702652.3744208">https://doi.org/10.1145/3702652.3744208</a>
    </div>
</section>

<section id="limitations" data-toc="Limitations">
    <h2>Limitations & Considerations</h2>
    <ul>
        <li><strong>Geographic scope:</strong> Validated with U.S.-based computing students and professionals; generalizability to other cultural contexts may require additional validation.</li>
        <li><strong>Self-report measures:</strong> Subject to social desirability bias, Hawthorne effect</li>
        <li><strong>Temporal stability:</strong> As notions of computing ethics evolves, the constructs as operationalized and measured may need periodic review and updates</li>
    </ul>
</section>

<section id="contact" data-toc="Questions">
    <h2>Questions or Feedback?</h2>
    <p>
        If you're using this index in your research or have questions about implementation and analysis,
        please reach out to <a href="mailto:aadarsh@umich.edu">aadarsh@umich.edu</a>.
    </p>
</section>

</Tool>

<style>
    section {
        margin-bottom: 2.5em;
        scroll-margin-top: 1.5em;
    }

    h2 {
        margin-top: 1.5em;
        margin-bottom: 0.8em;
        border-bottom: 1px solid var(--border-color);
        padding-bottom: 0.3em;
    }

    h3 {
        margin-top: 1.2em;
        margin-bottom: 0.5em;
        color: var(--text-color);
    }

    h4 {
        margin-top: 0.8em;
        margin-bottom: 0.3em;
    }

    h5 {
        margin-top: 1em;
        margin-bottom: 0.5em;
        font-size: 0.95em;
        color: var(--text-muted);
    }

    .framework-list {
        padding-left: 1.5em;
    }

    .framework-list li {
        margin-bottom: 0.8em;
        line-height: 1.6;
    }

    .construct-section {
        margin-bottom: 2em;
    }

    .construct-section > h3 {
        background-color: var(--surface);
        padding: 0.5em 0.8em;
        border-radius: var(--roundedness);
        margin-bottom: 0.5em;
    }

    .question-block {
        margin: 1.5em 0;
    }

    .question-prompt {
        background-color: var(--light-link-color);
        padding: 1em;
        border-radius: var(--roundedness);
        margin-bottom: 1em;
        font-style: italic;
        border-left: 4px solid var(--link-color);
    }

    .question-prompt strong {
        font-style: normal;
    }

    .subscale {
        background-color: var(--surface);
        padding: 1em;
        margin: 1em 0;
        border-radius: var(--roundedness);
        border-left: 4px solid var(--border-color);
    }

    .subscale-group {
        margin: 1em 0;
        padding-left: 0.5em;
    }

    .subscale-group h5 {
        border-bottom: 1px solid var(--border-color);
        padding-bottom: 0.3em;
    }

    .item-list {
        margin: 0.5em 0;
        padding-left: 2em;
    }

    .item-list li {
        margin-bottom: 0.6em;
        line-height: 1.5;
    }

    .reverse {
        color: #dc3545;
        font-weight: 600;
        font-size: 0.85em;
    }

    .comparison {
        color: var(--text-muted);
        font-weight: 600;
        font-size: 0.85em;
    }

    .reliability {
        color: var(--text-muted);
        font-weight: normal;
        font-size: 0.85em;
    }

    .legend {
        background-color: var(--surface);
        padding: 1em;
        margin-top: 2em;
        border-radius: var(--roundedness);
        border: 1px solid var(--border-color);
    }

    .legend h4 {
        margin-top: 0;
        margin-bottom: 0.5em;
    }

    .legend ul {
        margin: 0;
        padding-left: 1.5em;
    }

    .legend li {
        margin-bottom: 0.3em;
    }

    .terminology-table {
        width: 100%;
        border-collapse: collapse;
        margin: 1em 0;
        font-size: 0.95em;
    }

    .terminology-table th,
    .terminology-table td {
        border: 1px solid var(--border-color);
        padding: 0.6em 0.8em;
        text-align: left;
    }

    .terminology-table th {
        background-color: var(--surface);
    }

    .terminology-table td:first-child {
        white-space: nowrap;
    }

    .citation-box {
        background-color: var(--surface);
        padding: 1.5em;
        margin-bottom: 1.5em;
        border-radius: var(--roundedness);
        border: 1px solid var(--border-color);
        font-family: 'Georgia', serif;
        line-height: 1.6;
    }

    #citation h3 {
        font-size: 1em;
        margin-top: 1em;
        margin-bottom: 0.5em;
        color: var(--text-muted);
        font-weight: 600;
    }




    ul {
        line-height: 1.8;
    }

    li {
        margin-bottom: 0.5em;
    }
</style>
`,Se=`<script>
    import Title from "$lib/components/Title.svelte";
    import Tool from "$lib/components/Tool.svelte";
    import RelatedPapers from "$lib/components/RelatedPapers.svelte";
<\/script>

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
</section>

<section id="theory" data-toc="Theory">
    <h2>Theoretical Grounding</h2>
    <p>The intervention draws from three frameworks:</p>
    <ul>
        <li><strong>Self-Regulated Learning (SRL)</strong> — Zimmerman's forethought–performance–self-reflection cycle structures the three reflection checkpoints across the semester.</li>
        <li><strong>Harm Reduction Philosophy</strong> — Acknowledges that students will use GenAI regardless of rules, and focuses on supporting better decision-making rather than enforcement.</li>
        <li><strong>Implementation Intentions</strong> — The "if-then" guideline format translates students' goals into concrete, situationally-anchored action plans.</li>
    </ul>
</section>

<section id="materials" data-toc>
    <h2>Materials</h2>
    <p>The intervention consists of four reflection prompts distributed across eleven weeks:</p>

    <table class="materials-table">
        <thead>
            <tr>
                <th>#</th>
                <th>Component</th>
                <th>Timing</th>
                <th>Description</th>
                <th>Link</th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <td>1</td>
                <td>Contract Template — Steps 1 &amp; 2</td>
                <td>Week 2</td>
                <td>Students articulate learning goals (Step 1) and create personal GenAI usage guidelines (Step 2).</td>
                <td><a href="https://docs.google.com/document/d/1yEyr4tNz69HRgy55hUAgE5rBMP1A2PLEC82vzGa-1zY/copy">Make a copy</a></td>
            </tr>
            <tr>
                <td>2</td>
                <td>Student Examples</td>
                <td>Week 2 (optional)</td>
                <td>Sample goals and guidelines from our Fall 2025 implementation, organized by student goal type.</td>
                <td><a href="https://docs.google.com/spreadsheets/d/185iut_rWdwPHh_xIvdQAsmqBVhZIw9swI1DuYfsb9KE/copy">Make a copy</a></td>
            </tr>
            <tr>
                <td>3</td>
                <td>Contract Template — Step 3</td>
                <td>Week 5 (post-Midterm 1)</td>
                <td>Students describe actual usage, evaluate goal alignment, and revise guidelines.</td>
                <td><a href="https://docs.google.com/document/d/1TiYQ0NTanFO4uYl5yUcaCN0iqg6I83f_fgc07c7c2q0/copy">Make a copy</a></td>
            </tr>
            <tr>
                <td>4</td>
                <td>Contract Template — Step 4</td>
                <td>Week 11 (post-Midterm 2)</td>
                <td>Final reflection on the semester, including what they learned about themselves as learners.</td>
                <td><a href="https://docs.google.com/document/d/16_2hDylo8uewejp5w14J11w9098NEH-mADrunDjmKQ0/copy">Make a copy</a></td>
            </tr>
        </tbody>
    </table>

    <p class="materials-note">
        Steps 1 and 2 are distributed as a copyable Google Doc. Steps 3 and 4 are distributed as text for students to paste into their existing document, so the contract accumulates as a single document across the semester.
    </p>
</section>

<section id="homework-header" data-toc="Homework header">
    <h2>Homework Header Integration</h2>
    <p>
        In our Winter 2026 implementation, we added the following prompt to the top of every homework file to keep the contract visible between reflection checkpoints:
    </p>
    <div class="code-block">
        <code># Did your use of GenAI on this assignment align with your goals and guidelines? (yes / mostly / partially / not really / I intentionally adjusted, and why):</code>
    </div>
    <p>
        This was introduced based on Fall 2025 student feedback that the contract was "out of sight, out of mind" between checkpoints.
    </p>
</section>

<section id="grading" data-toc>
    <h2>Grading</h2>
    <p>
        Each reflection was worth a small number of completion points (approximately 1.5% of the final grade total). We graded for <strong>completion, never for content</strong>. Students should feel free to write honestly without fear of judgment.
    </p>
</section>

<section id="context" data-toc="Course context">
    <h2>Course Context</h2>
    <p>
        This intervention was implemented in an intermediate Python programming course ("Data-Oriented Programming") at the University of Michigan. The course enrolled N=217 students across approximately 60% Information Science majors, 10% Computer Science majors, and 30% from other programs.
    </p>
    <p>
        The intervention sits <strong>on top of the course's existing structure</strong> — it does not require redesigning assignments. GenAI use was permitted; students were asked to cite what they used and how it helped. Two proctored midterm exams assessed programming skills without GenAI access, creating a natural tension the contract helps students navigate.
    </p>
</section>

<section id="adaptation" data-toc="Adapting it">
    <h2>Adapting This Intervention</h2>
    <p>
        This intervention is student-centered and not tied to specific course content, making it adaptable to any programming course regardless of language, level, or student population. Key adaptation considerations:
    </p>
    <ul>
        <li>Align reflection checkpoint timing with your assessments (e.g., exams, major projects)</li>
        <li>Adjust the grading weight to incentivize participation without creating undue pressure</li>
        <li>Consider adding the homework header or other lightweight reminders between checkpoints to address the "out of sight, out of mind" problem</li>
        <li>Stress to students that non-use is a valid outcome -- the contract is not a requirement to use GenAI</li>
    </ul>
</section>

<section id="citation" data-toc="How to cite">
    <h2>How to Cite</h2>
    <div class="citation-box">
        Aadarsh Padiyath, Jessica Shen, and Barbara Ericson. 2026.
        Self-Regulated Personal Contracts as a Harm Reduction Approach to Generative AI in Undergraduate Programming Education.
        In <em>Proceedings of the 31st ACM Conference on Innovation and Technology in Computer Science Education V.1 (ITiCSE 2026)</em>,
        July 13–15, 2026, Madrid, Spain. ACM, New York, NY, USA, 7 pages.
    </div>
</section>

<section id="contact" data-toc="Questions">
    <h2>Questions or Feedback?</h2>
    <p>
        If you're using this intervention in your course or have questions about implementation,
        please reach out to <a href="mailto:aadarsh@umich.edu">aadarsh@umich.edu</a>.
    </p>
</section>

</Tool>

<style>
    section {
        margin-bottom: 2.5em;
        scroll-margin-top: 1.5em;
    }

    h2 {
        margin-top: 1.5em;
        margin-bottom: 0.8em;
        border-bottom: 1px solid var(--border-color);
        padding-bottom: 0.3em;
    }

    ul {
        line-height: 1.8;
    }

    li {
        margin-bottom: 0.5em;
    }




    .materials-table {
        width: 100%;
        border-collapse: collapse;
        margin: 1em 0;
        font-size: 0.95em;
    }

    .materials-table th,
    .materials-table td {
        border: 1px solid var(--border-color);
        padding: 0.6em 0.8em;
        text-align: left;
        vertical-align: top;
    }

    .materials-table th {
        background-color: var(--surface);
    }

    .materials-table td:first-child {
        white-space: nowrap;
        color: var(--text-muted);
        font-size: 0.9em;
    }

    .materials-note {
        font-size: 0.9em;
        color: var(--text-muted);
        font-style: italic;
        margin-top: 0.5em;
    }

    .code-block {
        background-color: var(--surface);
        border: 1px solid var(--border-color);
        border-left: 4px solid var(--text-muted);
        border-radius: var(--roundedness);
        padding: 1em 1.2em;
        margin: 1em 0;
        font-family: monospace;
        font-size: 0.9em;
        line-height: 1.5;
        overflow-x: auto;
    }

    .citation-box {
        background-color: var(--surface);
        padding: 1.5em;
        border-radius: var(--roundedness);
        border: 1px solid var(--border-color);
        font-family: 'Georgia', serif;
        line-height: 1.6;
    }
</style>
`,je=`<script>
    import Title from "$lib/components/Title.svelte";
    import WritingItem from "$lib/components/WritingItem.svelte";
    import * as writing_dict from '/src/data/writing.json';

    let posts = [...writing_dict.default].sort((a, b) =>
        new Date(b.date) - new Date(a.date)
    );
<\/script>

<Title text="Writing" />

<h1>These are some of my notes, ramblings, and links to my <a href="https://ideallab.substack.com?utm_source=aspadiyath.github.io" target="_blank" rel="noopener noreferrer">blog posts</a>.</h1>

<hr />

<section id="writing">
    <div class="pub-cards">
        {#each posts as post}
            <div class="item-list">
                <WritingItem {post} />
            </div>
        {/each}
    </div>
</section>

<style>
    .pub-cards {
        display: flex;
        flex-direction: column;
        gap: 0.5em;
    }

    .pub-cards :global(.item-list) {
        margin-bottom: 0;
    }
</style>
`,Re=!0,Ee=Object.assign({"./+page.svelte":ke,"./funding/+page.svelte":Ae,"./publications/+page.svelte":$e,"./tools/+page.svelte":Ie,"./tools/critcon-index/+page.svelte":Pe,"./tools/genai-contract/+page.svelte":Se,"./writing/+page.svelte":je});function ze(a){return a.replace(/<[^>]+>/g,"").replace(/&amp;/g,"&").replace(/\s+/g," ").trim()}function Me(a){var t,n;const e=[];for(const[,i,o]of a.matchAll(/<section\b([^>]*)>(?=([\s\S]{0,400}))/g)){const d=i.match(/\bdata-toc(?:="([^"]*)")?/),r=(t=i.match(/\bid="([^"]+)"/))==null?void 0:t[1];if(!d||!r)continue;const s=(n=o.match(/^\s*<h2[^>]*>([\s\S]*?)<\/h2>/))==null?void 0:n[1],l=d[1]||s&&ze(s)||r;e.push({id:r,label:l})}return e}const We=Object.fromEntries(Object.entries(Ee).map(([a,e])=>[a.slice(1).replace(/\/\+page\.svelte$/,"")||"/",Me(e)]));function qe({route:a}){const e=We[a.id];return e!=null&&e.length?{toc:e}:{}}const sn=Object.freeze(Object.defineProperty({__proto__:null,load:qe,prerender:Re},Symbol.toStringTag,{value:"Module"})),De=""+new URL("../../../images/headshot.png",import.meta.url).href;function He(a){let e,t=a[0]+"️",n;return{c(){e=h("span"),n=ve(t),this.h()},l(i){e=u(i,"SPAN",{class:!0});var o=A(e);n=be(o,t),o.forEach(g),this.h()},h(){b(e,"class","emoji svelte-yotxxe")},m(i,o){I(i,e,o),p(e,n)},p(i,[o]){o&1&&t!==(t=i[0]+"️")&&fe(n,t)},i:te,o:te,d(i){i&&g(e)}}}function Ge(a,e,t){let{symbol:n}=e;return a.$$set=i=>{"symbol"in i&&t(0,n=i.symbol)},[n]}class ne extends Q{constructor(e){super(),J(this,e,Ge,He,U,{symbol:0})}}function Ye(a){let e,t,n,i,o,d="⋅",r,s,l,c,f,j="⋅",W,P,v,T;return n=new ne({props:{symbol:"📧"}}),l=new ne({props:{symbol:"📝"}}),v=new ne({props:{symbol:"🎓"}}),{c(){e=h("span"),t=h("a"),O(n.$$.fragment),i=x(),o=h("span"),o.textContent=d,r=x(),s=h("a"),O(l.$$.fragment),c=x(),f=h("span"),f.textContent=j,W=x(),P=h("a"),O(v.$$.fragment),this.h()},l(w){e=u(w,"SPAN",{});var k=A(e);t=u(k,"A",{href:!0});var $=A(t);L(n.$$.fragment,$),i=C($),$.forEach(g),o=u(k,"SPAN",{class:!0,"data-svelte-h":!0}),S(o)!=="svelte-xpe6g1"&&(o.textContent=d),r=C(k),s=u(k,"A",{href:!0});var Y=A(s);L(l.$$.fragment,Y),c=C(Y),Y.forEach(g),f=u(k,"SPAN",{class:!0,"data-svelte-h":!0}),S(f)!=="svelte-xpe6g1"&&(f.textContent=j),W=C(k),P=u(k,"A",{href:!0});var F=A(P);L(v.$$.fragment,F),F.forEach(g),k.forEach(g),this.h()},h(){b(t,"href","mailto:aadarsh@umich.edu"),b(o,"class","dot svelte-t37j83"),b(s,"href","https://ideallab.substack.com/"),b(f,"class","dot svelte-t37j83"),b(P,"href","https://scholar.google.com/citations?user=uZf5ZssAAAAJ&hl=en")},m(w,k){I(w,e,k),p(e,t),N(n,t,null),p(t,i),p(e,o),p(e,r),p(e,s),N(l,s,null),p(s,c),p(e,f),p(e,W),p(e,P),N(v,P,null),T=!0},p:te,i(w){T||(H(n.$$.fragment,w),H(l.$$.fragment,w),H(v.$$.fragment,w),T=!0)},o(w){D(n.$$.fragment,w),D(l.$$.fragment,w),D(v.$$.fragment,w),T=!1},d(w){w&&g(e),B(n),B(l),B(v)}}}class Fe extends Q{constructor(e){super(),J(this,e,null,Ye,U,{})}}const{window:Ve}=xe;function ce(a,e,t){const n=a.slice();return n[4]=e[t],n}function de(a){let e,t,n="On this page",i,o,d=le(a[0]),r=[];for(let s=0;s<d.length;s+=1)r[s]=pe(ce(a,d,s));return{c(){e=h("aside"),t=h("div"),t.textContent=n,i=x(),o=h("ul");for(let s=0;s<r.length;s+=1)r[s].c();this.h()},l(s){e=u(s,"ASIDE",{class:!0,"aria-label":!0});var l=A(e);t=u(l,"DIV",{class:!0,"data-svelte-h":!0}),S(t)!=="svelte-ukqs7g"&&(t.textContent=n),i=C(l),o=u(l,"UL",{class:!0});var c=A(o);for(let f=0;f<r.length;f+=1)r[f].l(c);c.forEach(g),l.forEach(g),this.h()},h(){b(t,"class","toc-label svelte-t3qmn6"),b(o,"class","svelte-t3qmn6"),b(e,"class","toc svelte-t3qmn6"),b(e,"aria-label","On this page")},m(s,l){I(s,e,l),p(e,t),p(e,i),p(e,o);for(let c=0;c<r.length;c+=1)r[c]&&r[c].m(o,null)},p(s,l){if(l&5){d=le(s[0]);let c;for(c=0;c<d.length;c+=1){const f=ce(s,d,c);r[c]?r[c].p(f,l):(r[c]=pe(f),r[c].c(),r[c].m(o,null))}for(;c<r.length;c+=1)r[c].d(1);r.length=d.length}},d(s){s&&g(e),Ce(r,s)}}}function pe(a){let e,t,n=a[4].label+"",i,o;return{c(){e=h("li"),t=h("a"),i=ve(n),this.h()},l(d){e=u(d,"LI",{});var r=A(e);t=u(r,"A",{href:!0,class:!0});var s=A(t);i=be(s,n),s.forEach(g),r.forEach(g),this.h()},h(){b(t,"href",o="#"+a[4].id),b(t,"class","svelte-t3qmn6"),E(t,"current",a[2]===a[4].id)},m(d,r){I(d,e,r),p(e,t),p(t,i)},p(d,r){r&1&&n!==(n=d[4].label+"")&&fe(i,n),r&1&&o!==(o="#"+d[4].id)&&b(t,"href",o),r&5&&E(t,"current",d[2]===d[4].id)},d(d){d&&g(e)}}}function Be(a){let e,t,n=`<img src="${De}" alt="Headshot of Aadarsh Padiyath" class="svelte-t3qmn6"/>`,i,o,d="Aadarsh Padiyath",r,s,l=`<a href="https://www.mypronouns.org/he-him">he/him/his</a><br/>
        Postdoctoral Research Fellow<br/> <a href="https://si.umich.edu">The School of Information</a><br/> <a href="https://umich.edu">University of Michigan, Ann Arbor</a>`,c,f,j,W,P,v,T,w="Research",k,$,Y="Publications",F,z,ie="Tools",K,M,oe="Writing",X,G,se="CV",Z,V,q,ee,ae;f=new Fe({});let _=a[0].length&&de(a);return{c(){e=h("section"),t=h("a"),t.innerHTML=n,i=x(),o=h("h1"),o.textContent=d,r=x(),s=h("div"),s.innerHTML=l,c=x(),O(f.$$.fragment),j=x(),W=h("hr"),P=x(),v=h("nav"),T=h("a"),T.textContent=w,k=x(),$=h("a"),$.textContent=Y,F=x(),z=h("a"),z.textContent=ie,K=x(),M=h("a"),M.textContent=oe,X=x(),G=h("a"),G.textContent=se,Z=x(),_&&_.c(),V=re(),this.h()},l(m){e=u(m,"SECTION",{});var y=A(e);t=u(y,"A",{href:!0,"data-svelte-h":!0}),S(t)!=="svelte-vdjnzp"&&(t.innerHTML=n),i=C(y),o=u(y,"H1",{"data-svelte-h":!0}),S(o)!=="svelte-ct3nog"&&(o.textContent=d),r=C(y),s=u(y,"DIV",{class:!0,"data-svelte-h":!0}),S(s)!=="svelte-vwa9pc"&&(s.innerHTML=l),c=C(y),L(f.$$.fragment,y),y.forEach(g),j=C(m),W=u(m,"HR",{}),P=C(m),v=u(m,"NAV",{class:!0});var R=A(v);T=u(R,"A",{href:!0,"data-svelte-h":!0}),S(T)!=="svelte-azgu3j"&&(T.textContent=w),k=C(R),$=u(R,"A",{href:!0,"data-svelte-h":!0}),S($)!=="svelte-g93esk"&&($.textContent=Y),F=C(R),z=u(R,"A",{href:!0,"data-svelte-h":!0}),S(z)!=="svelte-154xgx8"&&(z.textContent=ie),K=C(R),M=u(R,"A",{href:!0,"data-svelte-h":!0}),S(M)!=="svelte-16bk96z"&&(M.textContent=oe),X=C(R),G=u(R,"A",{href:!0,"data-svelte-h":!0}),S(G)!=="svelte-1u3lpur"&&(G.textContent=se),R.forEach(g),Z=C(m),_&&_.l(m),V=re(),this.h()},h(){b(t,"href","/"),b(s,"class","metadata svelte-t3qmn6"),b(T,"href","/"),E(T,"active",a[1].url.pathname==="/"),b($,"href","/publications"),E($,"active",a[1].url.pathname.startsWith("/publications")),b(z,"href","/tools"),E(z,"active",a[1].url.pathname.startsWith("/tools")),b(M,"href","/writing"),E(M,"active",a[1].url.pathname.startsWith("/writing")),b(G,"href","/Aadarsh_Padiyath_CV.pdf"),b(v,"class","svelte-t3qmn6")},m(m,y){I(m,e,y),p(e,t),p(e,i),p(e,o),p(e,r),p(e,s),p(e,c),N(f,e,null),I(m,j,y),I(m,W,y),I(m,P,y),I(m,v,y),p(v,T),p(v,k),p(v,$),p(v,F),p(v,z),p(v,K),p(v,M),p(v,X),p(v,G),I(m,Z,y),_&&_.m(m,y),I(m,V,y),q=!0,ee||(ae=_e(Ve,"scroll",a[3]),ee=!0)},p(m,[y]){(!q||y&2)&&E(T,"active",m[1].url.pathname==="/"),(!q||y&2)&&E($,"active",m[1].url.pathname.startsWith("/publications")),(!q||y&2)&&E(z,"active",m[1].url.pathname.startsWith("/tools")),(!q||y&2)&&E(M,"active",m[1].url.pathname.startsWith("/writing")),m[0].length?_?_.p(m,y):(_=de(m),_.c(),_.m(V.parentNode,V)):_&&(_.d(1),_=null)},i(m){q||(H(f.$$.fragment,m),q=!0)},o(m){D(f.$$.fragment,m),q=!1},d(m){m&&(g(e),g(j),g(W),g(P),g(v),g(Z),g(V)),B(f),_&&_.d(m),ee=!1,ae()}}}function Ne(a,e,t){let n,i;ye(a,Te,r=>t(1,i=r));let o=null;function d(){var s;let r=((s=n[0])==null?void 0:s.id)??null;for(const l of n){const c=document.getElementById(l.id);c&&c.getBoundingClientRect().top<=140&&(r=l.id)}t(2,o=r)}return we(d),a.$$.update=()=>{var r;a.$$.dirty&2&&t(0,n=((r=i.data)==null?void 0:r.toc)??[]),a.$$.dirty&1&&typeof window<"u"&&n&&setTimeout(d,0)},[n,i,o,d]}class Le extends Q{constructor(e){super(),J(this,e,Ne,Be,U,{})}}function Oe(a){let e,t,n,i,o,d;n=new Le({});const r=a[1].default,s=me(r,a,a[0],null);return{c(){e=h("div"),t=h("div"),O(n.$$.fragment),i=x(),o=h("div"),s&&s.c(),this.h()},l(l){e=u(l,"DIV",{class:!0});var c=A(e);t=u(c,"DIV",{class:!0});var f=A(t);L(n.$$.fragment,f),f.forEach(g),i=C(c),o=u(c,"DIV",{class:!0});var j=A(o);s&&s.l(j),j.forEach(g),c.forEach(g),this.h()},h(){b(t,"class","header svelte-16n07kj"),b(o,"class","content svelte-16n07kj"),b(e,"class","page svelte-16n07kj")},m(l,c){I(l,e,c),p(e,t),N(n,t,null),p(e,i),p(e,o),s&&s.m(o,null),d=!0},p(l,[c]){s&&s.p&&(!d||c&1)&&ue(s,r,l,l[0],d?ge(r,l[0],c,null):he(l[0]),null)},i(l){d||(H(n.$$.fragment,l),H(s,l),d=!0)},o(l){D(n.$$.fragment,l),D(s,l),d=!1},d(l){l&&g(e),B(n),s&&s.d(l)}}}function Ue(a,e,t){let{$$slots:n={},$$scope:i}=e;return a.$$set=o=>{"$$scope"in o&&t(0,i=o.$$scope)},[i,n]}class Qe extends Q{constructor(e){super(),J(this,e,Ue,Oe,U,{})}}function Je(a){let e;const t=a[0].default,n=me(t,a,a[1],null);return{c(){n&&n.c()},l(i){n&&n.l(i)},m(i,o){n&&n.m(i,o),e=!0},p(i,o){n&&n.p&&(!e||o&2)&&ue(n,t,i,i[1],e?ge(t,i[1],o,null):he(i[1]),null)},i(i){e||(H(n,i),e=!0)},o(i){D(n,i),e=!1},d(i){n&&n.d(i)}}}function Ze(a){let e,t;return e=new Qe({props:{$$slots:{default:[Je]},$$scope:{ctx:a}}}),{c(){O(e.$$.fragment)},l(n){L(e.$$.fragment,n)},m(n,i){N(e,n,i),t=!0},p(n,[i]){const o={};i&2&&(o.$$scope={dirty:i,ctx:n}),e.$set(o)},i(n){t||(H(e.$$.fragment,n),t=!0)},o(n){D(e.$$.fragment,n),t=!1},d(n){B(e,n)}}}function Ke(a,e,t){let{$$slots:n={},$$scope:i}=e;return a.$$set=o=>{"$$scope"in o&&t(1,i=o.$$scope)},[n,i]}class an extends Q{constructor(e){super(),J(this,e,Ke,Ze,U,{})}}export{an as component,sn as universal};
