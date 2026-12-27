// Life Skills: Epigenetics: Genes, Habits and Environment
import type { Module } from '@/types/modules'

export const epigenetics: Module = {
  id: 'life-skills-epigenetics',
  slug: 'epigenetics',
  title: 'Epigenetics: Genes, Habits and Environment',
  description: {
    ELEMENTARY: 'You are born with a set of instructions inside your body, and how you live helps your body use them.',
    MIDDLE_SCHOOL: 'Learn what genes are, how cells switch genes on and off, and how food, sleep, movement and stress are linked to those switches.',
    HIGH_SCHOOL: 'Explore DNA methylation and histones, what science has shown about habits and the environment, and why genes are not destiny.',
    UNDERGRADUATE: 'Study the mechanisms of epigenetic regulation and weigh the human evidence linking diet, exercise, stress, smoking and sleep to epigenetic change.',
    GRADUATE: 'Examine epigenetic mechanisms, measurement methods and the causal evidence behind lifestyle and environmental associations, including epigenetic clocks.',
    PHD: 'Critically assess open questions in epigenetics: causality of chromatin marks, inheritance across generations, confounding in population studies and the ethics of epigenetic claims.'
  },
  topic: 'life-skills',
  category: 'BIOLOGY AND HEALTH',
  classroom: 'fundamentals',
  icon: 'Dna',
  color: 'terra',
  duration: { ELEMENTARY: 25, MIDDLE_SCHOOL: 35, HIGH_SCHOOL: 45, UNDERGRADUATE: 60, GRADUATE: 75, PHD: 90 },
  isMasterclass: false,
  lessons: [
    {
      id: 'epigenetics-lesson-1',
      title: 'Your Genes and Their Switches',
      order: 1,
      duration: 20,
      content: {
        ELEMENTARY: `<div class="lesson-content">
<h2>Your Body's Instruction Book</h2>

<p>Imagine a big cookbook in a kitchen. It has recipes for bread, soup, pancakes and pie. The cook does not make every recipe every day. In the morning, the cook opens the pancake page. At dinner, the cook opens the soup page.</p>

<p>Your body has an instruction book too. It is called <strong>DNA</strong>. Each recipe in the book is called a <strong>gene</strong>. Genes tell your body how to build and fix itself.</p>

<div class="image-placeholder" data-caption="A cookbook with colorful bookmarks on some pages">
[Image: An open cookbook with a few bright bookmarks sticking out of some pages and a closed clip on others]
</div>

<h3>Every cell has the same book</h3>
<p>Your body is made of tiny parts called <strong>cells</strong>. Almost every cell has a copy of the same instruction book. So how does a skin cell know to be skin, and an eye cell know to be an eye?</p>

<p>Cells use little marks, a bit like bookmarks and clips. A bookmark says, "Read this page." A clip says, "Keep this page closed for now." Skin cells keep the skin pages open. Eye cells keep the eye pages open.</p>

<p>Scientists call these marks <strong>epigenetic</strong> marks. That is a long word. You can think of it as "the marks on top of your genes."</p>

<div class="fun-fact">
<h4>Did You Know?</h4>
<p>Scientists count about 20,000 genes in the human instruction book that tell the body how to make its building parts.</p>
</div>

<div class="key-concept">
<h4>Remember</h4>
<p>You are born with instructions. Your cells use little marks to choose which instructions to read.</p>
</div>

<div class="reflection-question">
<h4>In My Journal</h4>
<p>1. If my body were a cookbook, what are three recipes I think it uses every day?</p>
<p>2. Draw a page from my body's instruction book with a bookmark or a clip on it.</p>
<p>3. What is one question I have about how my body works?</p>
</div>
</div>`,

        MIDDLE_SCHOOL: `<div class="lesson-content">
<h2>Genes and Their Switches</h2>

<p>Picture a school with one giant library. Every classroom gets a full copy of every book in that library. The art room only opens the art books. The science lab only opens the science books. Same books everywhere, but each room uses different ones.</p>

<p>Your body works in a similar way.</p>

<h3>What is a gene?</h3>
<p>Inside almost every cell is <strong>DNA</strong>, a long molecule that stores instructions. A <strong>gene</strong> is one section of DNA that holds the instructions for making something your body needs, often a <strong>protein</strong>. Proteins do much of the work in your body: they help you digest food, carry oxygen in your blood, fight germs and build muscle. Humans have about 20,000 genes that code for proteins.</p>

<h3>Same DNA, different cells</h3>
<p>A skin cell, a muscle cell and a brain cell have almost the same DNA. They look and act very differently because each cell turns on some genes and keeps others off. This is called <strong>gene expression</strong>.</p>

<h3>How cells flip the switches</h3>
<p>Cells use chemical tags that sit on top of DNA without changing its letters. The study of these tags is called <strong>epigenetics</strong> ("epi" means "on top of").</p>
<ul>
<li><strong>Methyl tags:</strong> Small chemical tags called methyl groups can stick to DNA. When they sit near the start of a gene, they usually help keep that gene switched off.</li>
<li><strong>Spools:</strong> DNA is very long, so cells wrap it around proteins called <strong>histones</strong>, like thread on a spool. When the thread is wound tightly, the cell has trouble reading that gene. When it is loose, the gene is easier to read. Tags on the histones help decide how tight or loose the wrapping is.</li>
</ul>

<div class="fun-fact">
<h4>Did You Know?</h4>
<p>When a cell divides, it copies many of its epigenetic tags into the new cells. That is how a new skin cell "remembers" to be a skin cell.</p>
</div>

<div class="activity-box">
<h4>Try This: Thread and Spool</h4>
<p>Wrap a piece of string tightly around a pencil, then try to read a word you wrote on the string. Now loosen it. Which way makes the word easier to read? That is how histone wrapping affects genes.</p>
</div>

<div class="key-concept">
<h4>Key Idea</h4>
<p>Your genes are the instructions. Epigenetic tags are the switches and bookmarks that help each cell decide which instructions to use.</p>
</div>

<div class="reflection-question">
<h4>Write It in Your Journal</h4>
<p>1. In my own words, what is the difference between a gene and an epigenetic tag?</p>
<p>2. Why might it be helpful for a body to have switches instead of using every gene all the time?</p>
<p>3. What is one thing about my body that I am curious to learn more about?</p>
</div>
</div>`,

        HIGH_SCHOOL: `<div class="lesson-content">
<h2>Genes, Gene Expression and the Epigenome</h2>

<p>Your genome is the full set of DNA in your cells, about 3 billion letters long. Hidden in it are roughly 20,000 protein-coding genes. But having a gene is not the same as using it. A liver cell and a neuron carry nearly identical DNA, yet one filters your blood and the other sends electrical signals. The difference lies in which genes are switched on, how strongly and when.</p>

<h3>From gene to protein</h3>
<p>When a cell uses a gene, it first copies that section of DNA into a messenger molecule called RNA (this step is <strong>transcription</strong>). The cell then reads the RNA to build a protein (<strong>translation</strong>). Controlling whether transcription happens is one of the main ways cells decide which genes are active. Biologists call this <strong>gene regulation</strong>.</p>

<h3>The epigenome</h3>
<p>The National Human Genome Research Institute describes the epigenome as a collection of chemical compounds that tell the genome what to do. These marks do not change the DNA sequence. They change how cells read it. Two systems do much of the work:</p>
<ul>
<li><strong>DNA methylation.</strong> Enzymes attach a small methyl group to DNA, usually at a spot where the letter C sits next to a G (a "CpG site"). Heavy methylation near the start of a gene usually keeps it quiet. Removing methyl groups (demethylation) can allow the gene to turn back on.</li>
<li><strong>Histone modification.</strong> DNA wraps around histone proteins like thread around spools, forming a packed material called <strong>chromatin</strong>. Chemical tags on histones affect how tightly the DNA is packed. Loosely packed regions are easier for the cell's machinery to reach and read; tightly packed regions are mostly silent. For example, acetyl tags on histones are generally linked to active, open regions.</li>
</ul>
<p>Small RNA molecules that do not code for proteins also help regulate genes, adding a third layer.</p>

<div class="key-concept">
<h4>Key Concept: Genetic vs Epigenetic</h4>
<p>A <strong>genetic</strong> change (a mutation) alters the DNA letters themselves. An <strong>epigenetic</strong> change alters the marks on top of the DNA. The CDC notes that, unlike mutations, epigenetic changes can be reversible.</p>
</div>

<h3>Epigenetic memory</h3>
<p>When a cell divides, much of its epigenome is copied into the daughter cells. That is how tissues stay specialized over a lifetime. Between generations, most of the epigenome is erased and rebuilt when eggs and sperm form and the embryo develops, though a few marks escape this reset. One well-studied example is <strong>genomic imprinting</strong>, where only the mother's or only the father's copy of certain genes is active.</p>

<div class="fun-fact">
<h4>Identical Twins, Different Marks</h4>
<p>Identical twins start with the same DNA. A 2005 study led by Mario Fraga and Manel Esteller found that young twins had very similar epigenetic patterns, while older twins, especially those who had lived apart, showed larger differences. Life experience and chance both seem to play a part.</p>
</div>

<div class="activity-box">
<h4>Try This: Draw the Layers</h4>
<p>Sketch a strand of DNA wrapped around a few spools. Mark one tightly packed region "silent" and one loose region "active." Add small dots for methyl groups near a silent gene. Label each part in your own words.</p>
</div>

<div class="reflection-question">
<h4>Write It in Your Journal</h4>
<p>1. Explain to a younger student, in three or four sentences, how two cells with the same DNA can do different jobs.</p>
<p>2. What surprised me most about the difference between a genetic change and an epigenetic change?</p>
<p>3. What question would I want a scientist to answer about epigenetic memory?</p>
</div>
</div>`,

        UNDERGRADUATE: `<div class="lesson-content">
<h2>The Machinery of Epigenetic Regulation</h2>

<p>Every nucleated cell in your body carries essentially the same genome, yet the body builds hundreds of distinct cell types that keep their identity for decades. Epigenetic regulation is a large part of how that stability is achieved. This lesson covers the main mechanisms, how they are maintained and reset, and why the epigenome is specific to tissue and time.</p>

<h3>Gene regulation in brief</h3>
<p>Transcription begins when proteins called transcription factors bind short DNA sequences at promoters (near a gene's start) and enhancers (regulatory regions that can sit far away). Whether those factors can reach their binding sites depends heavily on chromatin state. Epigenetic marks shape that state and help preserve it through cell division.</p>

<h3>DNA methylation</h3>
<p>In mammals, methylation occurs mostly on cytosines followed by guanine (CpG). Most CpGs across the genome are methylated, but clusters called <strong>CpG islands</strong>, often located at promoters, tend to stay unmethylated when genes are active. Key enzymes:</p>
<ul>
<li><strong>DNMT3A and DNMT3B</strong> place new methyl marks (de novo methylation), especially during development.</li>
<li><strong>DNMT1</strong> copies existing patterns onto the new DNA strand after replication (maintenance methylation), which is why patterns are inherited by daughter cells.</li>
<li><strong>TET enzymes</strong> oxidize methylated cytosine, a route to active demethylation.</li>
</ul>
<p>Context matters. Promoter methylation is generally associated with silencing, while methylation within gene bodies is often found in actively transcribed genes. "Methylation turns genes off" is a useful first rule, not a universal law.</p>

<h3>Histone modifications and chromatin</h3>
<p>The basic unit of chromatin is the nucleosome: about 147 base pairs of DNA wrapped around eight histone proteins. Histone tails carry chemical modifications, among them acetylation, methylation and phosphorylation. Researchers describe the proteins involved as <strong>writers</strong> (which add marks), <strong>erasers</strong> (which remove them) and <strong>readers</strong> (which bind marks and recruit other machinery). Some commonly studied marks:</p>
<ul>
<li>H3K4me3 at active promoters, and H3K27ac at active promoters and enhancers.</li>
<li>H3K27me3, placed by the Polycomb complex, at genes held silent in a given cell type.</li>
<li>H3K9me3 in tightly packed heterochromatin, including repetitive regions.</li>
</ul>
<p>Non-coding RNAs add another layer. A classic example is the RNA <em>XIST</em>, which coats one X chromosome in female mammals and helps silence it.</p>

<div class="key-concept">
<h4>Key Concept: Tissue Specificity</h4>
<p>There is no single "epigenome" for a person. Each cell type has its own pattern, and patterns shift with age. A methylation measurement from blood tells you about blood cells, and may or may not reflect what is happening in the brain, liver or muscle. Keep this in mind whenever you read a headline about an epigenetic finding.</p>
</div>

<h3>Development and reprogramming</h3>
<p>The developmental biologist Conrad Waddington pictured development as a ball rolling down a landscape of branching valleys, with each valley a cell fate. Epigenetic marks help keep the ball in its valley. Two major waves of reprogramming occur: one in the early embryo and one in the germ cells that become eggs and sperm. These waves erase most marks, which is why the evidence for epigenetic inheritance across human generations remains limited. Imprinted genes are an exception: their parent-specific marks survive the embryonic wave. Faulty imprinting is linked to conditions such as Prader-Willi, Angelman and Beckwith-Wiedemann syndromes.</p>

<h3>Mapping the epigenome</h3>
<p>NIH-supported efforts, including ENCODE and the Roadmap Epigenomics program, have mapped methylation, histone marks and chromatin accessibility across many human cell types and tissues. Projects like The Cancer Genome Atlas compare normal and tumor epigenomes, since cancers often show abnormal methylation that silences growth-limiting genes or activates growth-promoting ones.</p>

<h3>From mechanism to medicine</h3>
<p>Because epigenetic marks are reversible, some can be targeted with drugs. DNA methyltransferase inhibitors such as azacitidine and decitabine are used to treat myelodysplastic syndromes, a group of blood cancers, and histone deacetylase inhibitors such as vorinostat are used for some lymphomas. NHGRI describes another link: in the brain cancer glioblastoma, the chemotherapy drug temozolomide works better when a gene that repairs its damage is silenced by methylation, so tumor methylation status can inform treatment. These examples show that the epigenome is not just a research curiosity; it already shapes clinical decisions in specific, well-tested settings.</p>

<div class="fun-fact">
<h4>Optional Further Reading</h4>
<p>For a narrative history of genetics, some readers enjoy Siddhartha Mukherjee's book <em>The Gene</em>. Treat any popular book as a starting point and check claims against primary research.</p>
</div>

<div class="reflection-question">
<h4>Write It in Your Journal</h4>
<p>1. Using the writer, reader and eraser idea, explain how a cell could keep a gene silent through many divisions.</p>
<p>2. Why should I be cautious when a study measures methylation in blood and draws conclusions about the brain?</p>
<p>3. Which mechanism in this lesson do I understand least, and what would help me learn it?</p>
</div>
</div>`,

        GRADUATE: `<div class="lesson-content">
<h2>Epigenetic Mechanisms, Measurement and the Question of Cause</h2>

<p>Epigenetics is often defined as heritable changes in gene function that occur without changes in DNA sequence. In practice the field uses the word in two ways: narrowly, for marks that are stably propagated through cell division, and broadly, for any chromatin-based regulation. Being clear about which meaning a paper uses will save you confusion. This lesson reviews the mechanisms, the main measurement tools and the central interpretive challenge: whether marks cause changes in gene expression or record them.</p>

<h3>Mechanisms in context</h3>
<p>DNA methylation in mammals is placed de novo by DNMT3A and DNMT3B and maintained by DNMT1 with its partner UHRF1, which recognizes hemimethylated DNA after replication. TET dioxygenases convert 5-methylcytosine to 5-hydroxymethylcytosine and further oxidized forms, enabling active or replication-dependent demethylation. Histone modifications are deposited and removed by families such as histone acetyltransferases and deacetylases, SET-domain methyltransferases and demethylases, and are read by bromodomain, chromodomain and PHD-finger proteins. Polycomb repressive complex 2 (PRC2) both writes H3K27me3 and binds it through its EED subunit, a read-write loop that offers one model for how a repressed state could be propagated.</p>

<h3>Instruction or memory?</h3>
<p>A persistent debate concerns direction of cause. Transcription factors are often the primary drivers of gene activation, and many histone marks appear after transcription starts. On this view, marks partly reflect activity rather than instruct it. Epigenome-editing experiments help test causality. Fusing catalytically dead Cas9 to effector domains (for example DNMT3A or TET1, as in work from Rudolf Jaenisch's lab published in 2016, or the CRISPRoff system described by Nuñez and colleagues in 2021) lets researchers write or erase marks at a chosen locus and watch expression. Such studies show that targeted methylation can silence some genes heritably, while at other loci the effect fades once the editor is gone. The emerging picture is context-dependent: some marks are instructive in some places, others are largely downstream.</p>

<h3>Genetics shapes the epigenome</h3>
<p>Methylation is not independent of DNA sequence. Genetic variants called methylation quantitative trait loci (mQTLs) influence methylation levels at many CpGs. That has two implications. First, some apparent "environmental" epigenetic differences between people are partly genetic. Second, mQTLs can be used as instruments in Mendelian randomization to probe causal relationships between methylation and traits.</p>

<h3>How the epigenome is measured</h3>
<ul>
<li><strong>Bisulfite sequencing</strong> converts unmethylated cytosines so that methylation can be read at single-base resolution; whole-genome versions are thorough but costly.</li>
<li><strong>Methylation arrays</strong> (Illumina 450K and EPIC) measure hundreds of thousands of preselected CpGs and dominate large population studies. Note that standard bisulfite methods do not separate 5mC from 5hmC.</li>
<li><strong>ChIP-seq and CUT&amp;RUN</strong> map histone marks and DNA-binding proteins.</li>
<li><strong>ATAC-seq</strong> measures chromatin accessibility; single-cell versions reveal heterogeneity that bulk data averages away.</li>
</ul>
<p>The Roadmap Epigenomics Consortium's 2015 integrative analysis in <em>Nature</em> reported 111 reference human epigenomes, providing a baseline for interpreting tissue-specific marks.</p>

<h3>Non-coding RNA and genome architecture</h3>
<p>Two further layers interact with methylation and histone marks. Non-coding RNAs include long RNAs such as <em>XIST</em>, which coats one X chromosome and recruits silencing machinery, and small RNAs such as piRNAs, which help silence transposable elements in the germline. Genome architecture adds a spatial dimension: the insulator protein CTCF and cohesin organize chromatin into loops and domains that constrain which enhancers can reach which promoters. CTCF binding can itself be methylation-sensitive. At the imprinted <em>H19</em>/<em>IGF2</em> locus, CTCF binds the unmethylated maternal control region and blocks enhancer access to <em>IGF2</em>, while methylation of the paternal copy prevents binding and allows <em>IGF2</em> expression. This classic example shows how sequence, methylation and 3D structure combine to regulate a single gene.</p>

<div class="key-concept">
<h4>Key Concept: Cell Composition</h4>
<p>Bulk tissue is a mixture of cell types, each with its own methylation profile. If an exposure changes the proportions of cell types (smoking, for example, alters white blood cell counts), methylation differences may reflect a shifted mixture rather than changes within cells. Reference-based deconvolution methods, such as the approach described by Houseman and colleagues in 2012, estimate and adjust for this, though imperfectly.</p>
</div>

<h3>Development and the limits of inheritance</h3>
<p>Mammalian germ cells and early embryos undergo extensive reprogramming. Imprinted loci and some repetitive elements partially escape, which provides a mechanism for limited intergenerational transmission. Robust multigenerational epigenetic inheritance is well documented in plants and in the worm <em>C. elegans</em>; in mammals it is far more contested, and in humans it is not established. Distinguish <strong>intergenerational</strong> effects (an exposure directly reaching the fetus or its germ cells) from <strong>transgenerational</strong> ones (persisting into generations never exposed).</p>

<div class="reflection-question">
<h4>Write It in Your Journal</h4>
<p>1. Pick one histone mark from this lesson and argue both sides: is it more likely an instruction or a record of activity?</p>
<p>2. How would I design an analysis to separate an exposure's effect on methylation from its effect on cell-type composition?</p>
<p>3. Which measurement method would I choose for a 5,000-person study, and what would I give up by choosing it?</p>
</div>
</div>`,

        PHD: `<div class="lesson-content">
<h2>Open Problems in Epigenetic Regulation</h2>

<p>At the research frontier, epigenetics is less a settled set of mechanisms than a set of live questions: what counts as epigenetic, which marks are causal, how states are propagated, and what our measurements can and cannot see. This lesson frames those questions so you can read the literature with precision and design work that advances it.</p>

<h3>Definitions and their consequences</h3>
<p>The classical definition requires mitotic or meiotic heritability without sequence change. Many studies labeled "epigenetic" measure chromatin features at one time point with no test of heritability. That is not a flaw in itself, but it matters for interpretation: a methylation difference observed once is a molecular phenotype, not demonstrated epigenetic memory. Precision about this distinction is one of the simplest ways to raise the quality of a manuscript or a review.</p>

<h3>Propagation through division</h3>
<p>Maintenance methylation by DNMT1 and UHRF1 gives a clear copying mechanism, though maintenance fidelity is imperfect and varies across the genome. For histone marks the problem is harder: nucleosomes are split between daughter strands and diluted at each replication. Read-write feedback, such as PRC2 binding H3K27me3 through EED and allosterically stimulating further deposition, offers a model, and work in fission yeast and mammalian cells shows that some repressive states can persist after the initiating signal is removed, particularly when supported by DNA sequence elements. Whether many active marks are self-propagating, or are re-established each cycle by transcription factors (including mitotic "bookmarking" factors), remains under study.</p>

<h3>Causality and epigenome editing</h3>
<p>Targeted editors built on dead Cas9 or zinc fingers (DNMT3A with DNMT3L, KRAB, TET1, p300 and others) have turned correlational questions into experimental ones. Results so far suggest that targeted DNA methylation can produce long-lasting silencing at some loci, often when combined with repressive histone states, while elsewhere the effect is transient. Off-target activity, dosage and chromatin context complicate interpretation. A productive framing is to ask, for a given locus and cell type, what is necessary and what is sufficient to maintain a state.</p>

<h3>The measurement problem</h3>
<p>The human genome holds roughly 28 million CpG sites. The EPIC array covers on the order of 850,000 (version 2 is similar in scale), selected with a bias toward promoters and known regulatory regions. Population findings are therefore drawn from a small, non-random sample of the methylome. Other limits include batch effects, probe cross-hybridization, the inability of standard bisulfite chemistry to separate 5mC from 5hmC (which matters especially in neurons), and cell-type heterogeneity. Single-cell multi-omic methods and long-read sequencing that detects methylation natively are expanding what can be seen, at higher cost and with smaller samples.</p>

<h3>Inheritance across generations</h3>
<p>Claims of transgenerational epigenetic inheritance in mammals deserve careful scrutiny. A 2014 study in mice by Brian Dias and Kerry Ressler reported that offspring of fear-conditioned males showed sensitivity to the conditioning odor, along with methylation differences at an olfactory receptor gene. The study drew wide attention and also substantial methodological critique, and the mechanism remains unresolved. Agouti viable yellow mice, studied by Robert Waterland and Randy Jirtle in 2003, show that maternal methyl-donor supplementation can shift offspring coat color through methylation at a transposon-derived element, a striking case that depends on a specific genetic context. In humans, multigenerational associations from historical cohorts are observational, have small samples and are vulnerable to cultural and economic transmission. The burden of proof for germline transmission of acquired marks in humans has not been met.</p>

<h3>Stochasticity and drift</h3>
<p>Not all epigenetic variation is driven by environment or genotype. Maintenance is imperfect, and errors accumulate with cell divisions, producing epigenetic drift. The CDC illustrates age-related change with a comparison in which global methylation was highest in a newborn and lowest in a centenarian, and the twin data of Fraga and colleagues (2005) show divergence over the lifespan. Some of that divergence likely reflects chance rather than any specific exposure. In cancer, widespread hypomethylation coexists with focal hypermethylation of CpG-island promoters, and some tumors show a CpG island methylator phenotype. Any model that attributes inter-individual variation to environment should include a stochastic term and, where possible, estimate it.</p>

<div class="key-concept">
<h4>Key Concept: Molecular Phenotype vs Mechanism</h4>
<p>Treat a methylation association as a molecular phenotype that may be a cause, a consequence, a marker of cell composition or a product of genetic variation. Upgrading it to a mechanism requires converging evidence: temporal ordering, genetic instruments, experimental manipulation and replication in relevant tissue.</p>
</div>

<h3>Research directions worth pursuing</h3>
<ul>
<li>Locus-resolved causal maps that combine editing with single-cell readouts.</li>
<li>Better tissue proxies: when, if ever, does an accessible tissue (blood, saliva, buccal cells) track an inaccessible one (brain)?</li>
<li>Integrating genetics and epigenetics with mQTL-informed models, so that genetic confounding is the default assumption to rule out.</li>
<li>Preregistered, adequately powered human intervention studies with prespecified epigenetic endpoints.</li>
</ul>

<div class="reflection-question">
<h4>Write It in Your Journal</h4>
<p>1. State, in one paragraph, the strongest evidence I know that a specific chromatin mark is causal rather than correlative, and the weakest link in that argument.</p>
<p>2. What standard of evidence would I require before accepting a claim of transgenerational epigenetic inheritance in humans?</p>
<p>3. Which measurement limitation from this lesson most affects my own field, and how could I design around it?</p>
</div>
</div>`
      }
    },
    {
      id: 'epigenetics-lesson-2',
      title: 'Habits, Environment and Your Epigenome: What We Know and What We Are Still Learning',
      order: 2,
      duration: 25,
      content: {
        ELEMENTARY: `<div class="lesson-content">
<h2>How You Live Helps Your Body Use Its Instructions</h2>

<p>A young gardener plants two seeds of the same kind. One gets sun, water and good soil. The other sits in a dark corner. Both seeds have the same instructions inside, but the one with sun and water grows tall and green. The seed did not change. What it got from around it made a difference.</p>

<p>Your body is a little like that. You are born with instructions in your genes. The way you live can help your body use those instructions well.</p>

<h3>Things scientists are studying</h3>
<ul>
<li><strong>Food:</strong> Eating a mix of foods like fruits, vegetables, beans and grains gives your cells what they need.</li>
<li><strong>Moving:</strong> Running, dancing and playing help your muscles, and scientists have seen exercise change some of the marks in muscle cells.</li>
<li><strong>Sleep:</strong> Your body does a lot of fixing while you sleep.</li>
<li><strong>Feeling safe and loved:</strong> Kind, caring grown-ups help growing brains and bodies.</li>
<li><strong>Clean air:</strong> Smoke from cigarettes can change some of the marks on genes. Scientists found many of those marks can change back after a person stops smoking.</li>
</ul>

<h3>Some things stay the same</h3>
<p>Some instructions do not switch with habits, like the color of your eyes. And many choices, like what food is in the house, are made by grown-ups. That is okay. You can still notice what helps you feel good.</p>

<div class="key-concept">
<h4>Remember</h4>
<p>You are born with instructions, and how you live helps your body use them. Scientists are still learning how it all works.</p>
</div>

<div class="reflection-question">
<h4>In My Journal</h4>
<p>1. What is one thing I did today that helped my body, like playing, eating a fruit or going to bed on time?</p>
<p>2. When do I feel the most calm and safe?</p>
<p>3. What is one small thing I would like to try this week to help my body?</p>
</div>
</div>`,

        MIDDLE_SCHOOL: `<div class="lesson-content">
<h2>Habits, Places and Your Gene Switches</h2>

<p>Two friends are both learning guitar. They got the same guitar as a gift. One practices a few minutes most days and plays with friends on weekends. The other plays only once in a while. A year later, they sound very different. The guitar is the same. How each person uses it changed what they can play.</p>

<p>Your genes are a bit like that guitar. The CDC explains that epigenetics is about how your behaviors and environment can cause changes that affect the way your genes work. The DNA letters stay the same, but the switches can change.</p>

<h3>What scientists have found</h3>
<ul>
<li><strong>Smoking:</strong> People who smoke tend to have fewer methyl tags at part of a gene called <em>AHRR</em>. After people quit, those tags can come back, sometimes within a year, according to the CDC.</li>
<li><strong>Food before birth:</strong> During a famine in the Netherlands in 1944 and 1945, many pregnant people did not have enough food. About 60 years later, scientists found that people exposed before birth had different methyl tags on some genes than their brothers and sisters born at other times.</li>
<li><strong>Exercise:</strong> Studies have measured changes in methyl tags in muscle after workouts and training.</li>
<li><strong>Stress and care:</strong> Harvard's Center on the Developing Child explains that caring relationships help build healthy brains, while severe, ongoing stress in early childhood can leave lasting marks.</li>
<li><strong>Sleep:</strong> Scientists are still studying how sleep and epigenetic tags are linked. Early studies are small.</li>
</ul>

<div class="fun-fact">
<h4>Myth Check</h4>
<p>You might hear "Your habits decide your genes." That goes too far. Habits are linked to some switches, but your DNA letters do not change, many switches are not affected by habits, and much of your health also depends on things you do not control. A better summary is "Genes are not destiny." Your genes matter, and so does how you live.</p>
</div>

<div class="activity-box">
<h4>Try This: Known or Still Learning?</h4>
<p>Make two columns: "Scientists are fairly sure" and "Scientists are still studying." Sort these: epigenetic tags exist and switch genes; smoking changes some tags; quitting smoking lets some tags return; how much one night of sleep changes tags. Compare with a classmate.</p>
</div>

<div class="key-concept">
<h4>Key Idea</h4>
<p>Your environment and habits are linked to some of your gene switches. That means healthy choices and caring places matter, but no single habit controls your genes.</p>
</div>

<div class="reflection-question">
<h4>Write It in Your Journal</h4>
<p>1. Which healthy habit from this lesson do I already do, and what helps me keep it?</p>
<p>2. Which one would I like to try more of, and what might get in the way?</p>
<p>3. How would I explain "genes are not destiny" to a friend?</p>
</div>
</div>`,

        HIGH_SCHOOL: `<div class="lesson-content">
<h2>What Habits and Environment Can and Cannot Do to Your Genes</h2>

<p>Social media is full of claims like "You can rewrite your DNA with your morning routine." The real science is more interesting and more careful. Behaviors and environments are linked to measurable epigenetic changes. But the size of those changes, how long they last and what they mean for health are often still being worked out.</p>

<h3>Well-established findings</h3>
<ul>
<li><strong>Epigenetic marks respond to the environment.</strong> NHGRI notes that factors such as smoking, diet and infection can trigger changes in the epigenome, and that the epigenome's ability to adjust appears necessary for normal health.</li>
<li><strong>Smoking leaves a clear signature.</strong> Smokers show lower methylation at parts of the <em>AHRR</em> gene than nonsmokers, with bigger differences in heavier and longer-term smokers. The CDC reports that former smokers can regain methylation there, in some cases in less than a year.</li>
<li><strong>Prenatal conditions can matter for decades.</strong> In the Dutch Hunger Winter study led by Bastiaan Heijmans (2008), people exposed to famine before birth had lower methylation at the <em>IGF2</em> gene about 60 years later compared with their same-sex siblings.</li>
<li><strong>Early care shapes biology.</strong> In a well-known 2004 rat study by Ian Weaver, Michael Meaney and colleagues, pups that received more licking and grooming from their mothers had different methylation at a stress-hormone receptor gene in the brain and calmer stress responses as adults.</li>
</ul>

<h3>Active areas of research</h3>
<ul>
<li><strong>Exercise:</strong> A 2012 study by Romain Barrès and colleagues found that a single bout of exercise lowered methylation at several metabolism-related genes in muscle. Longer training studies show similar shifts. How these changes connect to long-term health is still being studied.</li>
<li><strong>Sleep:</strong> Small experiments suggest even one night of lost sleep can shift methylation in some tissues. Larger studies are needed.</li>
<li><strong>Stress in people:</strong> Severe childhood adversity is associated with epigenetic differences, but human studies usually measure blood or saliva, not the brain.</li>
<li><strong>Diet in adults:</strong> Nutrients like folate are involved in methylation chemistry, but turning that into specific diet advice for epigenetic benefit is not yet supported.</li>
</ul>

<div class="fun-fact">
<h4>Myth Check: The Mozart Effect</h4>
<p>Harvard's Center on the Developing Child notes there is no scientific evidence that playing Mozart to newborns shapes the epigenome or boosts brain function. What is linked to positive effects is responsive back-and-forth interaction with caring adults, good nutrition and emotional support.</p>
</div>

<h3>Why "your habits decide your genes" overstates it</h3>
<ul>
<li>Your DNA sequence does not change with habits.</li>
<li>Many epigenetic marks are set during development and are very stable.</li>
<li>Genetic variants themselves influence methylation patterns.</li>
<li>Most measured changes are small, and some are temporary.</li>
<li>Much of what shapes the epigenome is outside personal control: pollution, poverty, prenatal conditions and chance.</li>
</ul>
<p>That last point matters. Epigenetics should never be used to blame people for their health. It points to why healthy neighborhoods, clean air and support for families are public health issues, not just personal ones.</p>

<div class="key-concept">
<h4>Key Concept</h4>
<p>"Genes are not destiny" holds: environment and behavior influence how some genes are used. "Your habits decide your genes" does not: genes, development, environment and chance all work together.</p>
</div>

<div class="reflection-question">
<h4>Write It in Your Journal</h4>
<p>1. Think of a health claim I have seen online. Would I now call it well established, still being studied or overstated? Why?</p>
<p>2. Which of my habits (sleep, movement, food, stress, avoiding smoke and vaping) do I most want to strengthen, and what is one small first step?</p>
<p>3. What parts of my environment shape my health that I cannot fully control, and who or what could help with them?</p>
</div>
</div>`,

        UNDERGRADUATE: `<div class="lesson-content">
<h2>Lifestyle, Environment and the Epigenome: Reading the Evidence</h2>

<p>Behavioral epigenetics is one of the most exciting and most over-marketed areas of biology. To use it well in your own life and in public conversations, you need to know what the studies actually measured, what kind of design they used and how strong the inference is.</p>

<h3>How the evidence is gathered</h3>
<ul>
<li><strong>Epigenome-wide association studies (EWAS)</strong> compare methylation at hundreds of thousands of sites between groups (smokers and nonsmokers, for example). They are good at finding associations and poor at proving cause.</li>
<li><strong>Natural experiments</strong> such as famines use an event people did not choose to approximate random exposure.</li>
<li><strong>Intervention studies</strong> assign people to a behavior (an exercise program, a sleep restriction night) and measure before and after. They are stronger for cause but often small and short.</li>
<li><strong>Animal studies</strong> allow tissue sampling and control but may not translate to humans.</li>
</ul>

<h3>Smoking: the strongest human case</h3>
<p>A large meta-analysis led by Roby Joehanes (2016) across thousands of participants found that smoking was associated with methylation differences at thousands of CpG sites. Most of these moved back toward never-smoker levels within about five years of quitting, while some persisted for decades. <em>AHRR</em> is among the most consistent sites, and the CDC highlights it as an example of reversibility. Smoking methylation signatures are reliable enough to estimate smoking history from a blood sample.</p>

<h3>Prenatal nutrition</h3>
<p>Heijmans and colleagues (2008) compared people prenatally exposed to the Dutch Hunger Winter with same-sex siblings and found lower <em>IGF2</em> methylation about six decades later. Sibling comparison controls for many family-level factors. The difference was modest in size, and how much it explains later health differences is uncertain.</p>

<h3>Exercise</h3>
<p>Barrès and colleagues (2012) showed that acute exercise reduced promoter methylation of genes such as <em>PGC-1α</em> in skeletal muscle, alongside increased expression. Lindholm and colleagues (2014) trained only one leg of each participant for three months, using the other leg as a control, and found methylation changes linked to training. These are among the cleaner designs in the field, but they show muscle responding to use, not a whole-body "reprogramming."</p>

<h3>Stress and early care</h3>
<p>Weaver and colleagues (2004) found that high maternal licking and grooming in rats was associated with lower methylation at the glucocorticoid receptor gene promoter in the hippocampus, and that cross-fostering pups reproduced the effect, pointing to care rather than genetics. In humans, McGowan and colleagues (2009) reported higher methylation of the corresponding gene in post-mortem hippocampal tissue from suicide victims with histories of childhood abuse. Harvard's Center on the Developing Child summarizes the broader evidence: toxic stress in early life can become embedded through the epigenome, and responsive relationships help protect development.</p>

<h3>Sleep</h3>
<p>Cedernaes and colleagues (2015) found that a single night of sleep loss in healthy young men altered methylation in fat and muscle tissue at metabolism-related genes. The sample was small and the durability unknown. Sleep and circadian epigenetics is a growing but young area.</p>

<div class="key-concept">
<h4>Key Concept: The Three Questions</h4>
<p>For any epigenetic headline, ask: Which tissue was measured? Was this an association or an experiment? How big and how lasting was the change? These three questions sort most claims into "well supported," "promising" or "overstated."</p>
</div>

<h3>Epigenetic clocks</h3>
<p>Steve Horvath's 2013 clock showed that methylation at a set of CpGs predicts chronological age with striking accuracy across tissues. Later clocks are trained to predict health outcomes or the pace of aging. They are valuable research tools, but consumer "biological age" tests vary between labs and over repeated samples, and are not established for guiding personal health decisions.</p>

<h3>Putting it together</h3>
<p>The evidence supports a balanced statement: behaviors and environments are linked to measurable epigenetic changes, some of which are reversible. It does not support the idea that habits "decide" your genes or that you can reliably reprogram your epigenome with a supplement or routine. The same habits public health agencies already recommend (not smoking, regular activity, adequate sleep, a varied diet, supportive relationships) are good choices with or without an epigenetic explanation.</p>

<div class="fun-fact">
<h4>Optional Further Reading</h4>
<p>Popular science books on genes and the brain can be a helpful start. Check their claims against the kinds of studies described here.</p>
</div>

<div class="reflection-question">
<h4>Write It in Your Journal</h4>
<p>1. Choose one study in this lesson and write its design, tissue, finding and the biggest question it leaves open.</p>
<p>2. Apply the three questions to an epigenetics claim I have seen in an ad, video or article. What is my verdict?</p>
<p>3. Which health habit am I setting as an intention this month, and how will I track it without relying on a "biological age" test?</p>
</div>
</div>`,

        GRADUATE: `<div class="lesson-content">
<h2>Environmental Epigenetics: Causal Inference and Its Pitfalls</h2>

<p>The literature linking environment and behavior to the epigenome is large and uneven. Its best findings are robust and reproducible; its weakest are underpowered, tissue-mismatched or confounded. This lesson works through the main exposures and the methodological issues that determine how far each finding can be trusted.</p>

<h3>Smoking as a benchmark</h3>
<p>Joehanes and colleagues (2016, <em>Circulation: Cardiovascular Genetics</em>) meta-analyzed blood methylation in roughly 16,000 participants across 16 cohorts and identified thousands of smoking-associated CpGs, many near genes involved in cardiovascular and pulmonary disease. Most differences decayed toward never-smoker levels within about five years of cessation, while a subset persisted for decades. Strengths: very large sample, replication across cohorts, dose-response with pack-years and a plausible exposure route. Limitations: blood only, and smoking alters leukocyte composition, so adjustment matters. Smoking is the reference standard against which other exposure claims should be compared.</p>

<h3>Reverse causation: the body mass example</h3>
<p>Early EWAS reported methylation at <em>HIF3A</em> associated with body mass index. A larger EWAS by Wahl and colleagues (2017, <em>Nature</em>) identified 187 loci associated with BMI and used Mendelian randomization to show that, for most of them, methylation differences were more likely a consequence of adiposity than a cause. This is an instructive result: an association between an exposure-linked trait and methylation tells you nothing about direction without additional evidence.</p>

<h3>Prenatal exposures</h3>
<p>The Dutch Hunger Winter offers quasi-random timing of exposure. Heijmans and colleagues (2008, <em>PNAS</em>) reported lower <em>IGF2</em> methylation about 60 years later in periconceptionally exposed individuals compared with same-sex siblings, and later work from the same cohort found that timing of exposure in gestation mattered. Maternal smoking in pregnancy is associated with reproducible offspring methylation differences in cord blood, another strong prenatal signal. Effect sizes at individual loci are typically a few percentage points of methylation.</p>

<h3>Physical activity</h3>
<p>Acute exercise reduces promoter methylation at metabolic genes in skeletal muscle (Barrès et al., 2012, <em>Cell Metabolism</em>), and the one-legged training design of Lindholm and colleagues (2014) provides within-person control. These findings are tissue-appropriate and experimental. What remains unclear is how much of the long-term health benefit of activity runs through epigenetic mechanisms rather than other adaptations.</p>

<h3>Early adversity and stress</h3>
<p>Rodent work (Weaver et al., 2004) established that maternal care can alter hippocampal glucocorticoid receptor promoter methylation, with cross-fostering separating care from genetics. Human analogues (McGowan et al., 2009) relied on post-mortem brain tissue in small samples. Studies using peripheral tissues report associations between adversity and methylation, but replication across cohorts is mixed and peripheral-to-brain correspondence is uncertain. The developmental science summarized by Harvard's Center on the Developing Child supports a strong policy conclusion (reduce toxic stress, support responsive caregiving) that does not depend on any single epigenetic locus.</p>

<h3>Sleep and circadian disruption</h3>
<p>Cedernaes and colleagues (2015) reported tissue-specific methylation changes in adipose and muscle after one night of sleep loss in 15 healthy men. Shift-work studies report associations with methylation in clock-related genes. The area is biologically plausible and early-stage.</p>

<div class="key-concept">
<h4>Key Concept: A Checklist for Exposure Claims</h4>
<p>Tissue relevance; cell-composition adjustment; genetic confounding (mQTLs, ancestry); reverse causation (Mendelian randomization or longitudinal design); dose-response; replication in independent cohorts; effect size in absolute methylation units; and persistence over time. Smoking passes most of these. Many lifestyle claims pass few.</p>
</div>

<h3>Epigenetic clocks as outcomes</h3>
<p>First-generation clocks (Horvath, 2013; Hannum et al., 2013) predict chronological age. Second- and third-generation measures such as GrimAge and DunedinPACE (Belsky et al., 2022) are trained on mortality risk or the pace of physiological decline. In the CALERIE trial, a secondary analysis by Waziry and colleagues (2023) reported that two years of modest caloric restriction slowed DunedinPACE slightly, with no clear effect on several other clocks. Clocks are useful population-level biomarkers; whether changing a clock score changes health outcomes is not yet known, so treating them as surrogate endpoints is premature.</p>

<h3>Implications for practice and communication</h3>
<p>For individuals, the guidance that follows from this evidence is the same as standard public health guidance. For communicators, the key responsibility is to avoid both genetic determinism ("it's in your genes") and its mirror image, epigenetic voluntarism ("you control your genes"). Both mislead, and the second can shift blame onto people facing environments they did not choose.</p>

<div class="reflection-question">
<h4>Write It in Your Journal</h4>
<p>1. Score one lifestyle-epigenetics paper I have read against the checklist. Where does it fall short, and what study would fix that?</p>
<p>2. How would I explain the Wahl et al. reverse-causation finding to a general audience in three sentences?</p>
<p>3. Which personal habit do I want to build for its well-established benefits, and how will I avoid framing my own health in terms of blame?</p>
</div>
</div>`,

        PHD: `<div class="lesson-content">
<h2>Environment, Behavior and the Epigenome: Toward Rigorous Claims</h2>

<p>Environmental epigenetics occupies a difficult position. It promises a mechanistic bridge between social and physical environments and biology, and it attracts strong public interest. Yet much of its human evidence rests on peripheral-tissue associations with modest effect sizes. This lesson focuses on what a rigorous research program in this area requires, and on the ethical stakes of how findings are framed.</p>

<h3>The evidentiary gradient</h3>
<p>One way to organize the field is by strength of inference:</p>
<ul>
<li><strong>Strong:</strong> Smoking-associated methylation (Joehanes et al., 2016), with replication, dose-response and partial reversibility after cessation; maternal smoking signatures in offspring; age-associated methylation underlying epigenetic clocks.</li>
<li><strong>Moderate:</strong> Prenatal famine exposure (Heijmans et al., 2008) with sibling controls; exercise-induced changes in muscle from within-person designs (Barrès et al., 2012; Lindholm et al., 2014).</li>
<li><strong>Suggestive:</strong> Early-life adversity and methylation in human peripheral tissues; acute sleep loss (Cedernaes et al., 2015); most dietary associations in adults.</li>
<li><strong>Weak or unsupported:</strong> Transgenerational inheritance of acquired marks in humans; consumer claims that a product "reprograms" the epigenome.</li>
</ul>

<h3>Confounding structures</h3>
<p>Exposures such as socioeconomic disadvantage, diet and stress cluster with each other, with smoking and with genetic ancestry. Each of these independently associates with methylation. Ancestry-related methylation differences, many driven by mQTLs, can produce spurious exposure associations if not modeled. Cell-composition shifts can masquerade as within-cell changes. Reverse causation is common for metabolic traits, as Wahl and colleagues (2017) demonstrated for BMI using bidirectional Mendelian randomization. A rigorous analysis plan states which of these it addresses and how.</p>

<h3>Statistical issues</h3>
<p>EWAS test hundreds of thousands of correlated sites, and conventional thresholds near 10<sup>-7</sup> to 10<sup>-8</sup> are used to control false positives. Many early studies were underpowered for the small effects now known to be typical, producing inflated estimates in initial reports (the "winner's curse") and poor replication. Batch effects in array processing can exceed biological effects. Preregistration, independent replication cohorts, sensitivity analyses for cell composition and reporting of effect sizes in absolute methylation units should be standard.</p>

<h3>Designs that can move the field</h3>
<ul>
<li>Within-person longitudinal sampling before and after an exposure change (quitting smoking, starting training, a shift-work rotation).</li>
<li>Natural experiments with well-defined timing, combined with sibling or twin comparisons.</li>
<li>Randomized interventions with prespecified epigenetic endpoints, adequate power and tissue-appropriate sampling.</li>
<li>Genetic instruments for both exposure and methylation to test direction.</li>
<li>Animal and cell models that test whether specific marks mediate exposure effects on function, using targeted editing.</li>
</ul>

<h3>Biomarkers versus mechanisms</h3>
<p>A methylation signature can be useful as a biomarker without being a mechanism. Smoking scores estimate exposure history; clocks estimate age and mortality risk. Confusing the two produces a common error: assuming that because an intervention moves a biomarker, it has improved the underlying biology. The CALERIE secondary analysis by Waziry and colleagues (2023) is a careful example: a small slowing on one pace-of-aging measure, not on others, interpreted cautiously.</p>

<h3>Measuring change within a person</h3>
<p>Intervention studies need measurements that are reliable within an individual over time. Technical replicate studies have shown that many individual array probes have poor test-retest reliability, which can swamp small true changes. Composite measures help: Albert Higgins-Chen and colleagues (2022, <em>Nature Aging</em>) showed that building clocks from principal components rather than individual CpGs substantially improved their reliability. Researchers planning within-person designs should report reliability for their chosen measures, use replicates where feasible and power studies for realistic effect sizes rather than the large effects reported in early, small studies.</p>

<div class="key-concept">
<h4>Key Concept: Ethics of Framing</h4>
<p>In a 2014 <em>Nature</em> commentary, Sarah Richardson and colleagues warned that simplified reporting of maternal-effects research could increase surveillance and blame of pregnant people. More broadly, epigenetic findings framed around individual choice can obscure structural causes. Researchers share responsibility for framing: report environmental exposures as population and policy questions, avoid deterministic language in either direction and state uncertainty plainly.</p>
</div>

<h3>Health equity</h3>
<p>The CDC has discussed epigenetics as a possible tool for health equity research, because it may help document how environments such as pollution or chronic stress leave biological traces. That promise depends on rigorous methods; weak findings risk reinforcing stereotypes rather than informing policy. Community engagement in study design and transparent reporting of limitations are part of doing this work responsibly.</p>

<h3>The bottom line for a scholar</h3>
<p>The accurate summary is neither "genes are destiny" nor "habits decide your genes." It is that the epigenome is a regulated, partly responsive layer whose relationship to environment is real at some loci, uncertain at many, and whose causal role in health outcomes is still being established.</p>

<div class="reflection-question">
<h4>Write It in Your Journal</h4>
<p>1. Place a claim from my own reading on the evidentiary gradient and justify its position in one paragraph.</p>
<p>2. Draft the core of an analysis plan for an exposure-methylation study: which confounders, which tissue, which test of direction?</p>
<p>3. How will I frame my own findings, or my own health goals, so that they avoid both determinism and blame?</p>
</div>
</div>`
      }
    }
  ],
  activities: [],
  game: {
    id: 'epigenetics-game',
    type: 'matching',
    title: 'Switches and Signals Match',
    description: 'Match each epigenetics term or finding to what it means or the evidence behind it.',
    rounds: 5,
    difficultyByLevel: {
      ELEMENTARY: 'easy',
      MIDDLE_SCHOOL: 'easy',
      HIGH_SCHOOL: 'medium',
      UNDERGRADUATE: 'medium',
      GRADUATE: 'hard',
      PHD: 'expert'
    }
  },
  quiz: {
    id: 'epigenetics-quiz',
    passingScore: 75,
    questions: [
      {
        id: 'epi-q1',
        question: {
          ELEMENTARY: 'What do the little marks on your genes do?',
          MIDDLE_SCHOOL: 'What does an epigenetic tag do?',
          HIGH_SCHOOL: 'How is an epigenetic change different from a genetic mutation?',
          UNDERGRADUATE: 'Which statement best describes the role of DNMT1?',
          GRADUATE: 'Why is cell-type composition a concern in blood-based methylation studies?',
          PHD: 'Why should a single-time-point methylation difference be described cautiously as "epigenetic"?'
        },
        options: {
          ELEMENTARY: ['They change the color of your skin every day', 'They help cells choose which instructions to read', 'They make new genes', 'They tell time'],
          MIDDLE_SCHOOL: ['It changes the letters of your DNA', 'It helps switch a gene on or off without changing the DNA letters', 'It makes a cell divide faster', 'It removes genes from the cell'],
          HIGH_SCHOOL: ['There is no difference', 'An epigenetic change alters marks on DNA, not the DNA sequence, and can be reversible', 'An epigenetic change always lasts forever', 'A mutation changes histones only'],
          UNDERGRADUATE: ['It removes methyl groups from DNA', 'It copies existing methylation patterns onto new DNA after replication', 'It writes histone acetylation', 'It cuts DNA at CpG sites'],
          GRADUATE: ['Blood has no methylation', 'Exposures can shift the mix of cell types, which changes bulk methylation without changes inside cells', 'Blood cells all share one methylation profile', 'Cell composition only matters in brain tissue'],
          PHD: ['Because methylation cannot be measured reliably', 'Because the classical definition requires demonstrated heritability, which one time point does not show', 'Because methylation is never heritable', 'Because arrays measure every CpG']
        },
        correctIndex: 1,
        explanation: {
          ELEMENTARY: 'The marks work like bookmarks and clips that tell each cell which pages of its instruction book to use.',
          MIDDLE_SCHOOL: 'Epigenetic tags sit on top of DNA and help control whether a gene is used. The DNA letters stay the same.',
          HIGH_SCHOOL: 'Mutations change the DNA sequence. Epigenetic changes affect how the sequence is read, and the CDC notes they can be reversible.',
          UNDERGRADUATE: 'DNMT1 is the maintenance methyltransferase that reproduces methylation patterns on the new strand after DNA replication.',
          GRADUATE: 'Bulk tissue mixes cell types with different profiles, so a shift in proportions can look like a methylation change.',
          PHD: 'A one-time difference is a molecular phenotype. Calling it epigenetic memory requires evidence it is propagated through division.'
        }
      },
      {
        id: 'epi-q2',
        question: {
          ELEMENTARY: 'Smoke can change some marks on genes. What happens to many of those marks after a person stops smoking?',
          MIDDLE_SCHOOL: 'What did scientists find about the AHRR gene and smoking?',
          HIGH_SCHOOL: 'What does the CDC report about AHRR methylation in former smokers?',
          UNDERGRADUATE: 'What did the Joehanes et al. (2016) meta-analysis find after smoking cessation?',
          GRADUATE: 'Why is smoking considered a benchmark exposure in environmental epigenetics?',
          PHD: 'Where does smoking-associated methylation sit on the evidentiary gradient, and why?'
        },
        options: {
          ELEMENTARY: ['They turn into new genes', 'They stay changed forever', 'Many can change back over time', 'They move to another person'],
          MIDDLE_SCHOOL: ['Smoking adds extra DNA letters', 'Smoking has no effect on it', 'Smokers have fewer methyl tags there, and tags can return after quitting', 'Only children are affected'],
          HIGH_SCHOOL: ['It never changes', 'It drops further after quitting', 'Methylation can return toward nonsmoker levels, sometimes in less than a year', 'It only changes in the lungs'],
          UNDERGRADUATE: ['No sites changed with smoking', 'All sites returned to normal within a month', 'Most sites moved toward never-smoker levels within about five years, while some persisted for decades', 'Cessation increased differences at every site'],
          GRADUATE: ['It has been studied in a single small cohort', 'It shows no dose-response', 'It is large, replicated, dose-dependent and partially reversible', 'It is measured only in the brain'],
          PHD: ['Weak, because it lacks replication', 'Suggestive, because only animal data exist', 'Strong, because of replication, dose-response and reversibility after cessation', 'Unsupported, because blood is not a relevant tissue']
        },
        correctIndex: 2,
        explanation: {
          ELEMENTARY: 'Scientists found that many of the marks changed by smoke can change back after a person quits.',
          MIDDLE_SCHOOL: 'People who smoke tend to have fewer methyl tags at AHRR, and those tags can come back after they stop.',
          HIGH_SCHOOL: 'The CDC says former smokers can regain methylation at AHRR, in some cases in under a year.',
          UNDERGRADUATE: 'Most smoking-associated differences decayed within about five years, but some lasted decades.',
          GRADUATE: 'Very large replicated samples, dose-response with pack-years and reversibility make smoking the reference case.',
          PHD: 'It meets most criteria: replication across cohorts, dose-response and change after exposure ends.'
        }
      },
      {
        id: 'epi-q3',
        question: {
          ELEMENTARY: 'Your body wraps its instructions around tiny spools. When the wrap is very tight, what happens?',
          MIDDLE_SCHOOL: 'What happens when DNA is wrapped tightly around histones?',
          HIGH_SCHOOL: 'How do histone modifications affect gene activity?',
          UNDERGRADUATE: 'Which histone mark is placed by the Polycomb complex and linked to silenced genes?',
          GRADUATE: 'What do epigenome-editing experiments suggest about whether marks cause gene silencing?',
          PHD: 'What is the main challenge in explaining how histone marks are propagated through cell division?'
        },
        options: {
          ELEMENTARY: ['That instruction is harder to read', 'That instruction gets louder', 'The spool disappears', 'The body makes a new spool'],
          MIDDLE_SCHOOL: ['That gene is harder for the cell to read', 'That gene is used more', 'The DNA letters change', 'The cell stops dividing forever'],
          HIGH_SCHOOL: ['They change how tightly DNA is packed, making genes easier or harder to read', 'They delete genes', 'They change DNA letters', 'They only matter in plants'],
          UNDERGRADUATE: ['H3K27me3', 'H3K27ac', 'H3K4me3', 'Gene-body methylation'],
          GRADUATE: ['Targeted methylation can silence some genes lastingly, while at other loci effects fade, so causality is context-dependent', 'Marks never affect expression', 'Every mark is fully instructive everywhere', 'Editing has never been attempted'],
          PHD: ['Parental nucleosomes are split and diluted at replication, so states must be rebuilt, possibly through read-write feedback', 'Histones are not present after replication', 'DNMT1 copies histone marks directly', 'Histone marks are encoded in the DNA sequence']
        },
        correctIndex: 0,
        explanation: {
          ELEMENTARY: 'Tight wrapping makes an instruction hard to read, like thread wound tightly on a spool.',
          MIDDLE_SCHOOL: 'Tightly packed DNA is hard for the cell to reach, so the gene is usually quiet.',
          HIGH_SCHOOL: 'Tags on histones affect packing: open regions are easier to read, tight regions are mostly silent.',
          UNDERGRADUATE: 'PRC2 writes H3K27me3, a mark associated with genes held silent in a cell type.',
          GRADUATE: 'Editing studies show some marks can drive lasting silencing, but effects depend on the locus and context.',
          PHD: 'Because old histones are distributed and diluted, models like PRC2 binding its own mark help explain re-establishment.'
        }
      },
      {
        id: 'epi-q4',
        question: {
          ELEMENTARY: 'Which sentence is true?',
          MIDDLE_SCHOOL: 'Which statement about genes and habits is the most accurate?',
          HIGH_SCHOOL: 'Why does "your habits decide your genes" overstate the science?',
          UNDERGRADUATE: 'What is the most accurate conclusion from the human lifestyle-epigenetics evidence?',
          GRADUATE: 'What did Wahl et al. (2017) show about methylation and body mass index?',
          PHD: 'Which framing of environmental epigenetic findings is most responsible?'
        },
        options: {
          ELEMENTARY: ['How you live changes the color of your eyes', 'Your genes do everything and how you live does not matter', 'Only grown-ups have genes', 'You are born with instructions, and how you live helps your body use them'],
          MIDDLE_SCHOOL: ['Habits change your DNA letters', 'Habits have nothing to do with genes', 'One habit controls all your genes', 'Genes matter, and how you live is linked to some gene switches'],
          HIGH_SCHOOL: ['Because habits have no link to the epigenome', 'Because epigenetics is not real', 'Because only diet matters', 'Because DNA does not change, many marks are stable and much is outside personal control'],
          UNDERGRADUATE: ['A supplement can reliably reprogram the epigenome', 'Habits have no measurable epigenetic associations', 'Consumer biological-age tests should guide health choices', 'Behaviors are linked to measurable, sometimes reversible changes, but most effects are modest and causal roles are still being studied'],
          GRADUATE: ['Methylation at most BMI loci causes obesity', 'There is no association between BMI and methylation', 'BMI associations were all due to batch effects', 'For most BMI-associated loci, methylation differences were more likely a consequence of adiposity'],
          PHD: ['Emphasize individual choice as the main cause', 'Avoid reporting uncertainty to keep the message simple', 'Present findings as proof of genetic destiny', 'Treat exposures as population and policy questions, avoid determinism in either direction and state uncertainty']
        },
        correctIndex: 3,
        explanation: {
          ELEMENTARY: 'Your genes are the instructions you are born with. Healthy living helps your body use them well.',
          MIDDLE_SCHOOL: 'Genes are not destiny, but habits do not decide your genes either. Both matter.',
          HIGH_SCHOOL: 'The DNA sequence stays the same, many marks are set early and stable, and environments people do not choose matter a lot.',
          UNDERGRADUATE: 'The evidence supports real but modest associations, some reversible, with many causal questions still open.',
          GRADUATE: 'Mendelian randomization suggested that adiposity drives methylation changes at most loci, not the reverse.',
          PHD: 'Responsible framing avoids both determinism and blame, and points to structural and policy causes where they apply.'
        }
      }
    ]
  },
  externalResources: [
    { title: 'CDC: Epigenetics, Health, and Disease', url: 'https://www.cdc.gov/genomics-and-health/epigenetics/index.html', type: 'article' },
    { title: 'NHGRI: Epigenomics Fact Sheet', url: 'https://www.genome.gov/about-genomics/fact-sheets/Epigenomics-Fact-Sheet', type: 'article' },
    { title: 'Harvard Center on the Developing Child: What Is Epigenetics?', url: 'https://developingchild.harvard.edu/resources/what-is-epigenetics-and-how-does-it-relate-to-child-development/', type: 'article' },
    { title: 'University of Utah Learn.Genetics: Epigenetics (interactive lessons)', url: 'https://learn.genetics.utah.edu/content/epigenetics/', type: 'tool' }
  ]
}
