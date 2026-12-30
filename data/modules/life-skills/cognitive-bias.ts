// Life Skills: Cognitive Bias: The Shortcuts Your Mind Takes
import type { Module } from '@/types/modules'

export const cognitiveBias: Module = {
  id: 'life-skills-cognitive-bias',
  slug: 'cognitive-bias',
  title: 'Cognitive Bias: The Shortcuts Your Mind Takes',
  description: {
    ELEMENTARY: 'Learn about your quick brain and your careful brain, and how to stop and check when a quick guess might be wrong.',
    MIDDLE_SCHOOL: 'Discover why your brain uses shortcuts, meet five common thinking traps, and practice simple ways to catch them.',
    HIGH_SCHOOL: 'Explore fast and slow thinking, the research on common biases, and practical habits that help you think more clearly.',
    UNDERGRADUATE: 'Study dual-process models, heuristics and biases, the replication record behind them, and evidence-based debiasing strategies.',
    GRADUATE: 'Examine dual-process theory and its critics, the robust bias findings versus those that failed to replicate, and what actually reduces bias.',
    PHD: 'Critically assess the heuristics-and-biases program, ecological rationality, the replication crisis and the empirical literature on debiasing.'
  },
  topic: 'life-skills',
  category: 'THINKING',
  classroom: 'fundamentals',
  icon: 'Brain',
  color: 'terra',
  duration: { ELEMENTARY: 25, MIDDLE_SCHOOL: 35, HIGH_SCHOOL: 45, UNDERGRADUATE: 60, GRADUATE: 75, PHD: 90 },
  isMasterclass: false,
  lessons: [
    {
      id: 'cognitive-bias-lesson-1',
      title: 'Fast and Slow: Why Your Mind Takes Shortcuts',
      order: 1,
      duration: 20,
      content: {
        ELEMENTARY: `<div class="lesson-content">
<h2>Your Quick Brain and Your Careful Brain</h2>

<p>Imagine you are walking to the park. A ball rolls toward you, and your hands catch it before you even think. That was your <strong>quick brain</strong>. It works fast, all day long.</p>

<p>Now imagine a friend asks, "What is 17 plus 26?" You stop. You count. You check. That was your <strong>careful brain</strong>. It is slower, and it takes more effort.</p>

<div class="image-placeholder" data-caption="A quick rabbit and a careful turtle walking side by side">
[Image: A rabbit running ahead and a turtle walking carefully on the same path, both smiling]
</div>

<h3>Why does the brain use shortcuts?</h3>
<p>Your brain has a lot to do. If you had to think slowly about every step, every word and every face, you would be very tired. So the quick brain takes shortcuts. Most of the time the shortcuts work well. They help you read, ride a bike and know when a friend is happy.</p>

<h3>When shortcuts can trick us</h3>
<p>Sometimes the quick brain guesses wrong. Try this puzzle: a bat and a ball cost $1.10 together. The bat costs $1.00 more than the ball. How much is the ball? Many people quickly say 10 cents. But if the ball were 10 cents, the bat would be $1.10, and together they would cost $1.20. The ball is really 5 cents.</p>

<p>The quick brain is not bad. It just needs a helper sometimes. When something matters, you can say, "Let me check that."</p>

<div class="key-concept">
<h4>Remember</h4>
<p>Your quick brain helps you every day. When a choice is big or tricky, ask your careful brain to take a second look.</p>
</div>

<div class="reflection-question">
<h4>In My Journal</h4>
<p>1. What is something my quick brain does well? Draw or write about it.</p>
<p>2. When was a time I guessed fast and then changed my mind after I looked again?</p>
<p>3. What words could I say to myself to remember to check?</p>
</div>
</div>`,

        MIDDLE_SCHOOL: `<div class="lesson-content">
<h2>Two Speeds of Thinking</h2>

<p>Picture a student in the lunch line. They grab the same sandwich as always without thinking. A minute later, a friend asks them to split the cost of a pizza for the team and figure out each person's share. Now they slow down, pull out their phone calculator and check the numbers twice.</p>

<p>Psychologists describe these as two speeds of thinking:</p>
<ul>
<li><strong>Fast thinking</strong> is automatic, quick and effortless. It reads faces, finishes familiar sentences and answers "2 + 2" before you try.</li>
<li><strong>Slow thinking</strong> is deliberate and effortful. It solves new problems, compares options and checks your work.</li>
</ul>
<p>These are not two separate parts of your brain. They are a helpful way to describe two styles of thinking that work together.</p>

<h3>Why shortcuts exist</h3>
<p>Your brain receives far more information than it could ever weigh carefully. To keep up, it uses rules of thumb called <strong>heuristics</strong>. A heuristic is a mental shortcut, like "if lots of people are lining up, the food is probably good." Shortcuts like this are usually useful. They save time and energy.</p>

<h3>When shortcuts lead us off track</h3>
<p>A shortcut sometimes produces the same kind of mistake again and again. Scientists call that pattern a <strong>cognitive bias</strong>. A bias is not a sign that someone is not smart. Everyone has them, including experts.</p>

<div class="activity-box">
<h4>Try This: The Bat and the Ball</h4>
<p>A bat and a ball cost $1.10 together. The bat costs $1.00 more than the ball. How much does the ball cost? Write your first answer, then check it. (Hint: if the ball is 10 cents, how much is the bat, and what is the total?) Many adults miss this one at first. The answer is 5 cents.</p>
</div>

<div class="fun-fact">
<h4>Did You Know?</h4>
<p>Fast thinking is not always the one that makes mistakes. A skilled chess player or a veteran firefighter can often sense the right move quickly, because they have practiced in situations that gave them clear feedback many times.</p>
</div>

<div class="key-concept">
<h4>Key Idea</h4>
<p>Fast thinking runs most of your day and is usually right. When a decision is new, important or tricky, it helps to switch to slow thinking and check.</p>
</div>

<div class="reflection-question">
<h4>Write It in Your Journal</h4>
<p>1. List three things I do with fast thinking and three things that need slow thinking.</p>
<p>2. When did a quick first answer lead me somewhere I did not expect? What helped me notice?</p>
<p>3. What is one kind of decision in my life where I want to slow down more often?</p>
</div>
</div>`,

        HIGH_SCHOOL: `<div class="lesson-content">
<h2>Fast and Slow: How Your Mind Divides the Work</h2>

<p>You make thousands of judgments a day: whether a text sounds annoyed, whether a road is safe to cross, whether a deal is fair. You could not think through each one carefully. Psychologists explain how we cope with a <strong>dual-process</strong> model of thinking.</p>

<ul>
<li><strong>System 1 (fast):</strong> automatic, quick, effortless and mostly outside your awareness. It recognizes patterns and produces gut feelings.</li>
<li><strong>System 2 (slow):</strong> deliberate, effortful and step by step. It follows rules, does math and can question what System 1 suggests.</li>
</ul>
<p>The labels "System 1" and "System 2" were proposed by psychologists Keith Stanovich and Richard West and made famous by Daniel Kahneman. They are a model, not two physical brain regions. Researchers still debate how cleanly thinking splits into two types.</p>

<h3>Why the brain uses shortcuts</h3>
<p>In the 1950s, the economist and psychologist Herbert Simon argued that people have <strong>bounded rationality</strong>: limited time, information and attention. Rather than finding the perfect answer, we often settle for one that is good enough. Heuristics, or mental rules of thumb, make this possible. In the 1970s, Amos Tversky and Daniel Kahneman showed that these heuristics, while usually helpful, also produce <strong>predictable</strong> errors. They called these errors biases.</p>

<div class="activity-box">
<h4>Try This: Three Quick Questions</h4>
<p>Answer fast, then check slowly.</p>
<ul>
<li>A bat and ball cost $1.10. The bat costs $1.00 more than the ball. What does the ball cost?</li>
<li>If 5 machines take 5 minutes to make 5 widgets, how long would 100 machines take to make 100 widgets?</li>
<li>A patch of lily pads doubles in size every day. It covers the whole lake in 48 days. How long to cover half?</li>
</ul>
<p>Answers: 5 cents, 5 minutes, 47 days. These questions come from Shane Frederick's Cognitive Reflection Test, which measures whether people pause to check an answer that feels right.</p>
</div>

<h3>Is fast thinking the enemy?</h3>
<p>No. In 2009 Kahneman and researcher Gary Klein, who had long disagreed, wrote a paper together about when gut instinct can be trusted. They agreed that intuition is reliable when two things are true: the situation has regular patterns, and the person has had lots of practice with quick, clear feedback. Nurses, firefighters and chess players often develop trustworthy intuition. Intuition about stock prices or long-term predictions, where feedback is slow and noisy, is much less reliable.</p>

<div class="fun-fact">
<h4>Myth Check: Not Every Famous Finding Held Up</h4>
<p>In the last fifteen years, psychologists have re-run many famous experiments with larger groups. Some held up well. Others did not. One idea called "ego depletion" said willpower is a tank that runs dry after you use it. A large, coordinated test in many labs found little or no effect. Some "priming" studies, which claimed that reading words about old age made people walk more slowly, also did not repeat. The biases in this chapter were chosen because they have been found again and again.</p>
</div>

<div class="key-concept">
<h4>Key Idea</h4>
<p>Fast thinking is efficient and often accurate, especially where you have real experience. Biases happen when a useful shortcut is applied where it does not fit. Knowing when to slow down is the skill.</p>
</div>

<div class="chapter-summary">
<h4>Key Takeaways</h4>
<ul>
<li>System 1 is fast and automatic; System 2 is slow and deliberate. They are a model, not brain parts.</li>
<li>Shortcuts exist because attention and time are limited.</li>
<li>Intuition can be trusted where patterns are regular and feedback is quick.</li>
<li>Optional further reading: Thinking, Fast and Slow (Kahneman). Some of its priming chapter rests on studies that did not replicate.</li>
</ul>
</div>

<div class="reflection-question">
<h4>Write It in Your Journal</h4>
<p>1. Where in my life do I have trustworthy intuition, built from lots of practice and quick feedback? Where do I not?</p>
<p>2. Describe a recent decision I made on autopilot. Would slowing down have changed it?</p>
<p>3. What is one signal (a feeling, a situation, a dollar amount) that I could use as my cue to switch to slow thinking?</p>
</div>
</div>`,

        UNDERGRADUATE: `<div class="lesson-content">
<h2>Dual-Process Thinking and the Logic of Shortcuts</h2>

<p>Cognitive psychology offers a widely used description of how people reason: <strong>dual-process theory</strong>. Its central claim is that some thinking is fast, automatic and associative, while other thinking is slow, controlled and rule-based. Keith Stanovich and Richard West introduced the neutral labels System 1 and System 2 in 2000. Later work by Jonathan Evans and Stanovich prefers the terms Type 1 and Type 2 processing to stress that these are kinds of processes, not two anatomical systems.</p>

<table>
<thead><tr><th>Type 1 (fast)</th><th>Type 2 (slow)</th></tr></thead>
<tbody>
<tr><td>Automatic, high capacity</td><td>Controlled, limited capacity</td></tr>
<tr><td>Does not need working memory</td><td>Depends on working memory</td></tr>
<tr><td>Associative, pattern-based</td><td>Rule-based, hypothetical</td></tr>
<tr><td>Produces default answers</td><td>Can override defaults, given time and motivation</td></tr>
</tbody>
</table>

<h3>Bounded rationality</h3>
<p>Herbert Simon argued in the 1950s that real decision-makers cannot optimize. They lack complete information, time and computing power, so they <strong>satisfice</strong>: search until an option meets an acceptable threshold. Heuristics are the tools that make satisficing possible.</p>

<h3>Heuristics and biases</h3>
<p>Amos Tversky and Daniel Kahneman's 1974 paper in Science, "Judgment under Uncertainty: Heuristics and Biases," described three heuristics: representativeness (judging by resemblance), availability (judging by ease of recall) and anchoring and adjustment (starting from a number and adjusting too little). Their key insight was that the resulting errors are <strong>systematic</strong>. They are not random noise but predictable departures from probability and logic.</p>

<h3>The other side: ecological rationality</h3>
<p>Gerd Gigerenzer and colleagues at the Max Planck Institute argue that heuristics are often smart, not flawed. Simple rules can match or beat complex models when information is scarce and the environment is uncertain, because simple rules do not overfit noise. Their view, called <strong>ecological rationality</strong>, says a heuristic should be judged by how well it fits its environment. Both programs agree that the fit between a shortcut and its setting is what matters.</p>

<h3>When to trust intuition</h3>
<p>Kahneman and Gary Klein's 2009 paper in American Psychologist laid out two conditions for valid intuitive expertise: an environment regular enough to be predictable, and prolonged practice with timely feedback. Where either is missing, confident intuition may simply reflect familiarity, not skill.</p>

<div class="activity-box">
<h4>Try This: Cognitive Reflection</h4>
<p>Shane Frederick's (2005) Cognitive Reflection Test includes the bat-and-ball problem ($1.10 total, bat costs $1.00 more; answer 5 cents). Try it on yourself and note how the wrong answer (10 cents) arrives first and feels correct. That feeling of rightness is what System 2 has to question.</p>
</div>

<div class="fun-fact">
<h4>The Replication Record</h4>
<p>The 2015 Open Science Collaboration re-ran 100 published psychology studies and obtained statistically significant results in roughly a third to two-fifths of them. Ego depletion, the idea that self-control draws on a limited resource, showed an effect near zero in a 2016 registered replication across about two dozen labs. Several behavioral priming effects also failed to reproduce. By contrast, the Many Labs project (2014) replicated anchoring strongly. This chapter teaches only findings with a solid replication record.</p>
</div>

<h3>Why this matters day to day</h3>
<p>Dual-process thinking helps explain everyday patterns. You reread a confusing email and realize your first reading was harsher than the message. You estimate a group project will take a weekend and it takes two. You feel sure about a news story because you have seen it shared many times. In each case a fast, fluent impression arrived first, and only a deliberate second look caught the gap.</p>
<p>Three conditions make that second look less likely: time pressure, fatigue or divided attention, and situations where the first answer feels obviously right. The practical skill is not to distrust every gut feeling, which would be exhausting and often wrong, but to recognize the situations where a check is worth the effort: high stakes, unfamiliar problems, numbers and probabilities, and decisions that are hard to reverse.</p>

<div class="chapter-summary">
<h4>Key Takeaways</h4>
<ul>
<li>Type 1 and Type 2 processing describe kinds of thinking, not brain modules.</li>
<li>Bounded rationality explains why heuristics exist; satisficing is often sensible.</li>
<li>Heuristics produce systematic, predictable errors in some settings and good results in others.</li>
<li>Trust intuition where the environment is regular and feedback is fast.</li>
<li>Check the replication record before relying on a famous finding.</li>
</ul>
</div>

<div class="reflection-question">
<h4>Write It in Your Journal</h4>
<p>1. Pick one area where I make fast judgments (grading my own work, reading people, estimating time). Does it meet the two conditions for trustworthy intuition?</p>
<p>2. Which popular psychology idea have I believed or repeated? How would I check whether it replicated?</p>
<p>3. Where could a simple rule of thumb serve me better than a complicated analysis?</p>
</div>
</div>`,

        GRADUATE: `<div class="lesson-content">
<h2>Dual-Process Theory, Its Critics, and the Replication Record</h2>

<p>Dual-process accounts of reasoning predate the System 1 and System 2 terminology. Work by Peter Wason and Jonathan Evans in the 1970s on deductive reasoning, Seymour Epstein's cognitive-experiential theory and Steven Sloman's (1996) distinction between associative and rule-based reasoning all converged on a two-type architecture. Stanovich and West (2000) coined the System labels; Kahneman's work brought them into wide use.</p>

<h3>Defining features versus correlates</h3>
<p>Evans and Stanovich (2013, Perspectives on Psychological Science) responded to critics by narrowing the theory. They argue that the defining feature of Type 2 processing is its reliance on working memory and its capacity for cognitive decoupling, meaning mental simulation of hypotheticals. Speed, consciousness and accuracy are only typical correlates. In their view, Type 1 processing is not equivalent to "biased," and Type 2 is not equivalent to "correct."</p>

<h3>Critiques</h3>
<ul>
<li><strong>Unimodel accounts:</strong> Kruglanski and Gigerenzer (2011) argue that intuitive and deliberate judgments follow the same rules and differ in degree, not kind.</li>
<li><strong>Conceptual coherence:</strong> Melnikoff and Bargh (2018) argue that the features attributed to each type do not reliably cluster together in data.</li>
<li><strong>Logical intuitions:</strong> work by Wim De Neys and others suggests that people often detect conflict between an intuitive answer and a logical rule quickly, implying some "logical" processing is itself fast.</li>
</ul>
<p>A reasonable position is that dual-process language is a useful heuristic for teaching and for designing interventions, while its precise architecture remains contested.</p>

<h3>Bounded and ecological rationality</h3>
<p>Simon's bounded rationality frames heuristics as adaptations to limited cognition. Gigerenzer's ecological rationality goes further: under uncertainty, simple heuristics can outperform complex models out of sample because they have low variance. The heuristics-and-biases program (Tversky and Kahneman, 1974) and the fast-and-frugal program disagree on emphasis but share a core claim: performance depends on the match between the strategy and the environment.</p>

<h3>Expertise and intuition</h3>
<p>Kahneman and Klein (2009), "Conditions for Intuitive Expertise: A Failure to Disagree," specify that valid intuition requires a high-validity environment and adequate opportunity to learn its regularities. Subjective confidence is not a reliable indicator of validity. This explains why clinical judgment in some domains loses to simple actuarial formulas, a pattern documented since Paul Meehl's 1954 review and in later meta-analyses (for example, Grove and colleagues, 2000).</p>

<h3>What replicated and what did not</h3>
<ul>
<li><strong>Strong:</strong> anchoring (Many Labs 1, Klein et al., 2014), framing effects, availability-based misestimation of risk, overprecision in confidence intervals, the planning fallacy and the bias blind spot.</li>
<li><strong>Weak or not supported:</strong> ego depletion (Hagger et al., 2016, registered replication report, effect near zero; Vohs et al., 2021, very small effect); behavioral priming such as the elderly-walking study (Doyen et al., 2012, failed replication); money priming; power posing's hormonal effects (Ranehill et al., 2015).</li>
</ul>
<p>Kahneman himself publicly acknowledged after the replication debates that he had placed too much trust in small, underpowered priming studies. The lesson generalizes: a vivid, counterintuitive finding from a small sample should be treated as a hypothesis until replicated.</p>

<div class="fun-fact">
<h4>A Bias About Biases</h4>
<p>Overreliance on striking single studies is itself an availability and representativeness problem. Memorable findings come to mind easily, and a clean story feels representative of truth. Preregistration, larger samples and multi-lab replications are institutional debiasing tools.</p>
</div>

<h3>Individual differences: capacity and disposition</h3>
<p>Stanovich distinguishes cognitive capacity (roughly, what intelligence tests measure) from thinking dispositions, such as actively open-minded thinking and need for cognition. Measures of reflection, including Frederick's Cognitive Reflection Test, predict performance on many heuristics-and-biases tasks beyond what general intelligence predicts. Stanovich and West (2008) found that susceptibility to some biases, such as myside bias, was largely independent of cognitive ability. Two practical implications follow. First, being clever does not exempt anyone. Second, dispositions are at least partly habits, which suggests that norms in a lab or team, such as routinely asking "what would change our minds?", can shape how often Type 2 checks happen.</p>
<p>One caution: prior exposure to well-known reflection items can raise scores, so researchers increasingly use new item sets when measuring reflection.</p>

<div class="chapter-summary">
<h4>Key Takeaways</h4>
<ul>
<li>Type 2 processing is best defined by working-memory use and hypothetical thinking, not by accuracy.</li>
<li>Dual-process theory is useful but contested; unimodel and coherence critiques are serious.</li>
<li>Strategy-environment fit is the shared core of the heuristics-and-biases and ecological-rationality programs.</li>
<li>Confidence does not validate intuition; environment validity and feedback do.</li>
<li>Distinguish robust findings from ones that failed to replicate.</li>
</ul>
</div>

<div class="reflection-question">
<h4>Write It in Your Journal</h4>
<p>1. In my field, which judgments are made in high-validity environments with fast feedback, and which are not? Where should a formula or checklist replace expert judgment?</p>
<p>2. Which findings do I rely on in my own work, and how strong is their replication record?</p>
<p>3. When did my confidence in an intuition turn out to be poorly calibrated? What did I learn about that kind of situation?</p>
</div>
</div>`,

        PHD: `<div class="lesson-content">
<h2>Heuristics, Rationality and the Credibility of the Evidence</h2>

<p>This lesson treats the study of cognitive shortcuts as a research program to be evaluated, not a list of facts. Three questions organize it: What architecture best describes judgment? What standard of rationality should we judge it against? And which empirical claims have earned our confidence?</p>

<h3>Architecture: dual-process models and their discontents</h3>
<p>Dual-process theories trace to reasoning research by Wason and Evans, Epstein's cognitive-experiential self-theory, Sloman's (1996) associative and rule-based systems, and Stanovich and West's (2000) System 1 and System 2. Evans and Stanovich (2013) defend a minimal version in which Type 2 processing is defined by working-memory load and cognitive decoupling, and Type 1 by autonomy. They distinguish defining features from mere correlates such as speed or consciousness. Stanovich further separates the algorithmic mind (capacity) from the reflective mind (thinking dispositions such as actively open-minded thinking), which helps explain why intelligence and susceptibility to some biases are only loosely related (Stanovich and West, 2008).</p>
<p>Critics press on several fronts. Kruglanski and Gigerenzer (2011) argue that intuitive and deliberative judgments are based on common rules. Melnikoff and Bargh (2018) argue the "typological" clustering of features is not supported. De Neys's work on conflict detection and "logical intuitions" suggests that normative responses can be generated quickly, which motivates hybrid and three-stage models. Pennycook, Fugelsang and Koehler's three-stage model, for example, separates the generation of an intuitive answer, conflict monitoring, and the decision to engage deliberation.</p>

<h3>Rationality standards</h3>
<p>Tversky and Kahneman's (1974) program defined bias as systematic deviation from coherence norms: probability theory, logic and expected utility. Gigerenzer's ecological rationality replaces coherence with correspondence: does the strategy achieve accuracy in its environment? The bias-variance trade-off gives this a formal footing. Under small samples and noisy cues, frugal heuristics such as tallying or take-the-best can show lower out-of-sample error than regression (Gigerenzer and Brighton, 2009). The debate is partly about which normative benchmark is appropriate, and partly empirical: in which environments do which strategies win?</p>
<p>Simon's scissors metaphor remains apt: rational behavior is shaped by two blades, the computational capacities of the actor and the structure of the environment. Analyses that consider one blade alone mislead.</p>

<h3>Intuitive expertise</h3>
<p>Kahneman and Klein (2009) reconciled naturalistic decision making with heuristics and biases by specifying environmental validity and opportunity to learn as preconditions for skilled intuition. The clinical-versus-actuarial literature (Meehl, 1954; Grove et al., 2000) shows that in moderate-validity environments, mechanical prediction typically equals or exceeds expert judgment. Subjective confidence tracks fluency and coherence, not accuracy.</p>

<h3>Credibility: the replication record</h3>
<p>The Open Science Collaboration (2015) replicated 100 studies from three journals; roughly 36 percent produced significant effects in the original direction, with replication effect sizes about half the original on average. The pattern is consistent with publication bias, flexible analysis and low power. Specific casualties relevant here:</p>
<ul>
<li><strong>Ego depletion:</strong> a 23-lab registered replication report (Hagger et al., 2016) found an effect close to zero. A later 36-lab study (Vohs et al., 2021) found a very small effect. Meta-analytic corrections for publication bias (Carter et al., 2015) also shrink the effect substantially.</li>
<li><strong>Behavioral priming:</strong> the elderly-prime walking-speed effect (Bargh, Chen and Burrows, 1996) did not replicate under blinded measurement (Doyen et al., 2012). Money-priming effects also largely failed in multi-lab tests.</li>
<li><strong>Robust effects:</strong> Many Labs 1 (Klein et al., 2014) replicated anchoring and several framing and gain-loss effects with large effects. Overprecision in interval estimates, the planning fallacy and the bias blind spot have been reproduced across many samples.</li>
</ul>
<p>Kahneman's 2012 open letter urged priming researchers to organize replications, and he later acknowledged relying too heavily on underpowered studies. For the scholar, the methodological lesson is that the credibility of a bias claim depends on sample size, preregistration, measurement validity and independent replication, not on citation counts or narrative appeal.</p>

<div class="fun-fact">
<h4>Open Problem</h4>
<p>Many bias demonstrations use one-shot vignettes with no stakes. How well they predict field behavior, where people learn, seek advice and use tools, remains an active question. Field and incentive-compatible designs are an important frontier.</p>
</div>

<h3>Measurement issues</h3>
<p>Claims about who reasons reflectively depend on instruments. The Cognitive Reflection Test is correlated with numeracy, which complicates its interpretation as a pure measure of the disposition to override intuitions. Its items are also widely circulated, and prior exposure raises scores, though some studies report that its predictive validity largely survives exposure. Alternative measures, such as non-numerical reflection items and process-tracing methods (two-response paradigms in which participants give a fast answer under time pressure and then a considered one), allow researchers to observe the correction process directly rather than inferring it from final answers.</p>

<div class="chapter-summary">
<h4>Key Takeaways</h4>
<ul>
<li>Minimal dual-process theory defines Type 2 by working memory and decoupling; hybrid models address logical intuitions.</li>
<li>Coherence and correspondence standards yield different verdicts on the same heuristic.</li>
<li>Environmental validity and feedback, not confidence, license intuition.</li>
<li>Replication sorts bias claims: anchoring and overprecision are robust; ego depletion and behavioral priming are not.</li>
<li>Optional further reading: Thinking, Fast and Slow (Kahneman), read alongside the replication literature.</li>
</ul>
</div>

<div class="reflection-question">
<h4>Write It in Your Journal</h4>
<p>1. Which normative standard (coherence or correspondence) do I implicitly use when I call a judgment biased in my research area, and is it the right one?</p>
<p>2. Identify one claim my own work depends on. What would a well-powered, preregistered replication of it look like?</p>
<p>3. Where might my own expertise be operating in a low-validity environment, so that my confidence outruns my accuracy?</p>
</div>
</div>`
      }
    },
    {
      id: 'cognitive-bias-lesson-2',
      title: 'Five Common Biases and How to Catch Them',
      order: 2,
      duration: 25,
      content: {
        ELEMENTARY: `<div class="lesson-content">
<h2>Five Sneaky Thinking Tricks</h2>

<p>Your mind sometimes plays little tricks. Everyone's mind does. Here are five, with a way to catch each one.</p>

<h3>1. Only looking for "yes"</h3>
<p>A child thinks, "I am bad at drawing." Then they only remember the drawings that looked messy and forget the ones they liked. This is called <strong>confirmation bias</strong>. Catch it: ask, "What would show I might be wrong?"</p>

<h3>2. The first number sticks</h3>
<p>If someone asks, "Are there more or less than 100 jelly beans in the jar?" you will probably guess a bigger number than if they had said 20. The first number pulls your guess. This is <strong>anchoring</strong>. Catch it: make your own guess first.</p>

<h3>3. What is easy to remember feels common</h3>
<p>After hearing a scary story about sharks, you might think sharks are everywhere. But shark bites are very rare. This is the <strong>availability</strong> trick. Catch it: ask, "Is this common, or just easy to remember?"</p>

<h3>4. "But I already started"</h3>
<p>You start a puzzle that is not fun, and you keep going only because you already spent time on it. This is the <strong>sunk cost</strong> trap. Catch it: ask, "If I were starting fresh, would I pick this?"</p>

<h3>5. Being too sure</h3>
<p>Most people think they will finish a job faster than they really do. This is <strong>overconfidence</strong>. Catch it: think about how long it took last time.</p>

<div class="key-concept">
<h4>Remember</h4>
<p>These tricks happen to everyone. Noticing them is a superpower you can practice.</p>
</div>

<div class="reflection-question">
<h4>In My Journal</h4>
<p>1. Which of the five tricks have I noticed in my own thinking? What happened?</p>
<p>2. Pick one catch question. Write it big and decorate it so I remember it.</p>
<p>3. How long do I think my homework will take tonight? Tomorrow, I will write how long it really took.</p>
</div>
</div>`,

        MIDDLE_SCHOOL: `<div class="lesson-content">
<h2>Five Thinking Traps and How to Spot Them</h2>

<p>Scientists have found many cognitive biases. Here are five of the best studied, with a simple question that helps you catch each one.</p>

<h3>1. Confirmation bias</h3>
<p>We tend to notice and remember information that agrees with what we already believe, and brush off information that does not. A student who thinks a classmate does not like them may notice every time that classmate did not say hi, and forget the times they did.</p>
<p><strong>Catch question:</strong> "What would I expect to see if I were wrong? Have I looked for it?"</p>

<h3>2. Anchoring</h3>
<p>The first number you hear pulls your thinking toward it, even if it is random. A hoodie "originally $80, now $45" seems like a deal because $80 became your anchor.</p>
<p><strong>Catch question:</strong> "What would I think this is worth if I had never seen that first number?"</p>

<h3>3. Availability</h3>
<p>Things that are easy to picture or remember seem more common than they are. News about plane crashes can make flying feel risky, even though car travel is much more dangerous per mile.</p>
<p><strong>Catch question:</strong> "Is this actually common, or just memorable? What do the numbers say?"</p>

<h3>4. Sunk cost</h3>
<p>Once we have put time, money or effort into something, we tend to keep going so it will not feel wasted, even when switching would be better. What you already spent is gone either way.</p>
<p><strong>Catch question:</strong> "If I were starting from today, knowing what I know now, would I still choose this?"</p>

<h3>5. Overconfidence</h3>
<p>Most people believe they are above average at things like driving, and most people underestimate how long projects will take. Psychologists call the second one the <strong>planning fallacy</strong>.</p>
<p><strong>Catch question:</strong> "How long did something like this take me last time?"</p>

<div class="activity-box">
<h4>Try This: The Prediction Check</h4>
<p>For one week, before each homework assignment, write down how many minutes you think it will take. Afterward, write how long it actually took. At the end of the week, compare. What did you notice? What helped your guesses get closer?</p>
</div>

<div class="fun-fact">
<h4>Did You Know?</h4>
<p>Researchers found that people tend to spot biases in other people much more easily than in themselves. It is called the bias blind spot. Being curious about your own thinking, not just others', is the real skill.</p>
</div>

<div class="key-concept">
<h4>Key Idea</h4>
<p>Biases are normal. You cannot switch them off, but you can build habits, like catch questions and prediction checks, that help you notice them when it matters.</p>
</div>

<div class="reflection-question">
<h4>Write It in Your Journal</h4>
<p>1. Which of the five traps shows up most in my life? Describe one time it happened.</p>
<p>2. Write the catch question I want to remember most, and where I could use it this week.</p>
<p>3. After my prediction check: were my guesses usually too short, too long or close? What helped?</p>
</div>
</div>`,

        HIGH_SCHOOL: `<div class="lesson-content">
<h2>Five Well-Studied Biases and Practical Ways to Catch Them</h2>

<p>Hundreds of biases have been named, but many lists online include ones with thin evidence. The five below have been found many times by many research teams.</p>

<h3>1. Confirmation bias</h3>
<p>We search for, interpret and remember information in ways that support what we already think. In a classic 1960 experiment, Peter Wason gave people the number sequence 2, 4, 6 and asked them to discover the rule behind it by proposing new sequences. Most people guessed "even numbers going up by two" and tested only sequences that fit, like 8, 10, 12. The real rule was simply "any three increasing numbers." People rarely tested sequences that could prove their idea wrong.</p>
<p><strong>Catch it:</strong> Ask what evidence would change your mind, then go look for it. Read one strong argument from the other side.</p>

<h3>2. Anchoring</h3>
<p>In a 1974 study, Tversky and Kahneman spun a wheel that landed on either 10 or 65, then asked people what percentage of African countries were in the United Nations. People who saw 65 gave much higher estimates than those who saw 10, even though the number was obviously random. Anchoring is one of the most reliably replicated effects in psychology.</p>
<p><strong>Catch it:</strong> Form your own estimate before you see someone else's number. In negotiations, research a fair range first.</p>

<h3>3. Availability</h3>
<p>We judge how likely something is by how easily examples come to mind. Studies of risk perception found that people overestimate dramatic, heavily reported causes of death and underestimate common, quiet ones like diabetes or stroke.</p>
<p><strong>Catch it:</strong> Ask for the base rate, meaning how often something actually happens. Look for data rather than stories.</p>

<h3>4. Sunk cost</h3>
<p>In a 1985 field study by Hal Arkes and Catherine Blumer, people who paid full price for a theater season pass attended more plays early in the season than people randomly given a discount, even though the money was already spent either way.</p>
<p><strong>Catch it:</strong> Ask, "Ignoring what I have already spent, which choice is best from here?"</p>

<h3>5. Overconfidence</h3>
<p>Overconfidence comes in three forms: overestimating your ability, believing you are better than others, and being too sure your answers are right. In studies, when people give a range they are "90 percent sure" contains the true answer, the true answer often falls outside it far more than 10 percent of the time. The planning fallacy, underestimating how long tasks take, is closely related.</p>
<p><strong>Catch it:</strong> Use the <strong>outside view</strong>: how long did similar projects take you or others? Track your predictions and check them.</p>

<div class="activity-box">
<h4>Try This: Consider the Opposite</h4>
<p>Pick a belief you hold strongly (about a person, a team, a news story). Write three reasons it could be wrong. Researchers Charles Lord, Mark Lepper and Elizabeth Preston found in 1984 that asking people to consider the opposite reduced biased reasoning more than simply telling them to be fair.</p>
</div>

<div class="fun-fact">
<h4>The Bias Blind Spot</h4>
<p>Emily Pronin and colleagues found that people readily see biases in others but rate themselves as less biased than average. Learning about biases does not automatically protect you. Habits and tools do more than knowledge alone.</p>
</div>

<div class="chapter-summary">
<h4>Key Takeaways</h4>
<ul>
<li>Confirmation bias: look for evidence that could prove you wrong.</li>
<li>Anchoring: make your own estimate first.</li>
<li>Availability: ask for the base rate.</li>
<li>Sunk cost: judge from today forward.</li>
<li>Overconfidence: use the outside view and track your predictions.</li>
</ul>
</div>

<div class="reflection-question">
<h4>Write It in Your Journal</h4>
<p>1. Write down a belief I hold strongly and three honest reasons it might be wrong. How do I feel about it now?</p>
<p>2. Is there something I am continuing mainly because of what I already put in? What would I choose starting from today?</p>
<p>3. Make three predictions about the next week with a confidence percentage for each. I will come back and check them.</p>
</div>
</div>`,

        UNDERGRADUATE: `<div class="lesson-content">
<h2>Five Robust Biases: Evidence and Countermeasures</h2>

<p>This lesson covers five biases with strong, repeated evidence and the debiasing methods that have research support. A recurring theme: awareness alone rarely helps. Structured procedures do.</p>

<h3>1. Confirmation bias</h3>
<p>Raymond Nickerson's (1998) review in Review of General Psychology defines confirmation bias as seeking or interpreting evidence in ways partial to existing beliefs. Wason's (1960) 2-4-6 task showed a preference for positive tests: people tested cases that fit their hypothesis rather than cases that could falsify it. Later work describes "myside bias," evaluating arguments more favorably when they support your side, which Stanovich and colleagues found is only weakly related to intelligence.</p>
<p><strong>Countermeasures:</strong> "consider the opposite" instructions (Lord, Lepper and Preston, 1984), seeking disconfirming evidence, assigning someone to argue the other side, and stating in advance what result would change your mind.</p>

<h3>2. Anchoring</h3>
<p>Tversky and Kahneman (1974) showed that an arbitrary number from a rigged wheel shifted estimates of the share of African nations in the UN. Anchoring has been found in price judgments, legal sentencing and salary negotiation, and the Many Labs 1 project (2014) replicated it across dozens of sites with large effects.</p>
<p><strong>Countermeasures:</strong> generate an independent estimate before exposure, consider reasons the anchor is inappropriate, and use external reference data.</p>

<h3>3. Availability</h3>
<p>Tversky and Kahneman (1973) proposed that frequency is judged by ease of retrieval. Lichtenstein and colleagues (1978) found that people overestimated rare, sensational causes of death and underestimated common ones. Media coverage and personal vividness distort perceived risk.</p>
<p><strong>Countermeasures:</strong> ask for base rates and denominators, use frequency formats ("3 in 1,000") rather than single cases, and consult statistics before stories.</p>

<h3>4. Sunk cost</h3>
<p>Arkes and Blumer (1985) showed both in vignettes and in a field experiment with theater season tickets that prior investment increases continued investment. Related work on escalation of commitment, beginning with Barry Staw (1976), found that people who felt personally responsible for a failing course of action invested more in it.</p>
<p><strong>Countermeasures:</strong> separate the person who made the original decision from the person evaluating it, set exit criteria in advance, and reframe choices as starting fresh from the present.</p>

<h3>5. Overconfidence</h3>
<p>Don Moore and Paul Healy (2008) distinguish overestimation (of your own performance), overplacement (relative to others) and overprecision (excess certainty). Overprecision is the most persistent: 90 percent confidence intervals often capture the truth only about half the time. Buehler, Griffin and Ross (1994) found students' thesis completion estimates were far too optimistic, even their "worst-case" estimates.</p>
<p><strong>Countermeasures:</strong> reference-class forecasting, or the outside view (Kahneman and Lovallo, 1993), widening your intervals, and keeping a record of predictions so you can measure calibration.</p>

<h3>Does debiasing work?</h3>
<p>Carey Morewedge and colleagues (2015) found that a single training session, using either an interactive game or an instructional video, reduced several biases, with effects still present about two to three months later. Sellier, Scopelliti and Morewedge (2019) reported that this kind of training transferred to a different, realistic business case. Effects are real but moderate, and they come from practice with feedback, not from reading a list.</p>

<div class="activity-box">
<h4>Try This: A Calibration Log</h4>
<p>Each day this week, write two predictions with a confidence percentage (for example, "70 percent: I finish the problem set by Thursday"). At the end of the week, group them by confidence level and check how often each group came true. If your 90 percent predictions came true 60 percent of the time, you have learned something useful.</p>
</div>

<h3>Building a personal checklist</h3>
<p>Because the bias blind spot makes in-the-moment vigilance unreliable, it helps to attach countermeasures to triggers. For example: before any purchase over a set amount, write down your own estimate of fair value before looking at the listed price (anchoring). Before arguing a position, write the strongest version of the opposing view (confirmation bias). Before committing to a deadline, look up how long the last similar project took (planning fallacy). When reconsidering a project, describe the choice as if someone else had started it (sunk cost). Keeping the checklist short and tied to specific situations makes it far more likely you will use it.</p>

<div class="chapter-summary">
<h4>Key Takeaways</h4>
<ul>
<li>Each bias has a specific countermeasure; general awareness is not enough.</li>
<li>Consider the opposite, estimate before seeing anchors, demand base rates, decide from the present, use the outside view.</li>
<li>Training with practice and feedback reduces bias moderately and can last weeks.</li>
<li>Optional further reading: Think Again (Grant), on rethinking your views.</li>
</ul>
</div>

<div class="reflection-question">
<h4>Write It in Your Journal</h4>
<p>1. Which of the five biases has cost me the most in the past year? Describe the situation and the countermeasure that would have helped.</p>
<p>2. Write three predictions with confidence levels. What would good calibration look like for me?</p>
<p>3. What is one belief I would genuinely be willing to change? What evidence would it take?</p>
</div>
</div>`,

        GRADUATE: `<div class="lesson-content">
<h2>Robust Biases, Mechanisms and the Debiasing Literature</h2>

<p>For each bias below, consider three layers: the core finding, the proposed mechanism, and the evidence for interventions. Fischhoff's (1982) framework for debiasing remains useful: errors can stem from a faulty task (fix the environment), a faulty judge (train the person) or a mismatch between them (restructure the task).</p>

<h3>1. Confirmation and myside bias</h3>
<p>Nickerson (1998) reviews evidence across hypothesis testing, selective memory and biased interpretation. Klayman and Ha (1987) reframed Wason's 2-4-6 findings: a positive test strategy is often a reasonable heuristic, and becomes a bias mainly when the hypothesis is narrower than the true rule. Myside bias appears across political and non-political content, and Stanovich, West and Toplak (2013) report weak correlations with cognitive ability. <strong>Interventions:</strong> consider-the-opposite (Lord, Lepper and Preston, 1984) outperformed instructions to be unbiased; red teams, structured analytic techniques and preregistered decision criteria apply the same logic at the institutional level.</p>

<h3>2. Anchoring</h3>
<p>Mechanistic accounts include insufficient adjustment from a self-generated anchor (Epley and Gilovich, 2006) and selective accessibility, in which the anchor primes anchor-consistent knowledge (Mussweiler and Strack, 1999). Anchoring influences expert judgments, including sentencing decisions by experienced legal professionals (Englich, Mussweiler and Strack, 2006). Many Labs 1 confirmed large effects. <strong>Interventions:</strong> considering reasons the anchor is wrong reduces, but does not eliminate, the effect; independent pre-commitment of estimates and blind review are more reliable.</p>

<h3>3. Availability</h3>
<p>Schwarz and colleagues (1991) showed that the subjective ease of retrieval, not just the number of examples recalled, drives judgments: people asked to list twelve examples of their own assertive behavior rated themselves less assertive than those asked for six, because twelve was hard to generate. Risk misperception linked to media coverage (Lichtenstein et al., 1978) has policy consequences. <strong>Interventions:</strong> base rates, natural frequency formats (Gigerenzer and Hoffrage, 1995) and decision aids that present denominators.</p>

<h3>4. Sunk cost and escalation of commitment</h3>
<p>Arkes and Blumer (1985) is the standard demonstration. Staw's escalation research and later meta-analytic work (Sleesman et al., 2012) identify personal responsibility, project completion, and self-justification as moderators. Some economists argue apparent sunk-cost behavior can be rational given reputational concerns or information value, so the normative case should be made carefully. <strong>Interventions:</strong> separating initiation and evaluation roles, predefined stopping rules, and accountability for decision process rather than outcomes.</p>

<h3>5. Overconfidence</h3>
<p>Moore and Healy's (2008) taxonomy clarifies that overestimation and overplacement can reverse on hard tasks (people underplace themselves), while overprecision is persistent. Soll and Klayman (2004) showed that eliciting intervals through separate high and low estimates reduces overprecision. The planning fallacy (Buehler, Griffin and Ross, 1994) reflects a focus on singular, scenario-based "inside view" information. <strong>Interventions:</strong> reference-class forecasting (Kahneman and Lovallo, 1993; applied by Flyvbjerg to infrastructure), calibration training, and proper scoring rules such as Brier scores. In the Good Judgment Project, Mellers and colleagues (2014) found that brief probabilistic-reasoning training improved forecaster accuracy.</p>

<h3>The meta-problem: the bias blind spot</h3>
<p>Pronin, Lin and Ross (2002) found people see themselves as less biased than peers. West, Meserve and Stanovich (2012) found that cognitive sophistication did not reduce, and sometimes increased, the blind spot. This is why environmental and procedural fixes usually beat appeals to vigilance.</p>

<h3>Debiasing training</h3>
<p>Morewedge et al. (2015) reported that a single serious-game or video intervention reduced confirmation bias, anchoring, bias blind spot and other biases, with effects persisting for about two months. Sellier et al. (2019) showed transfer to a field-like business problem. Effect sizes are meaningful but bounded, and long-term transfer remains understudied.</p>

<div class="activity-box">
<h4>Try This: Redesign a Decision Environment</h4>
<p>Pick a recurring decision in your lab, office or program (hiring, grading, approving budgets). Identify which of the five biases is most likely, then design one structural change, such as blind first-pass review, independent estimates before discussion, or a predefined stopping rule. Write how you would measure whether it helped.</p>
</div>

<h3>Nudges and boosts</h3>
<p>Interventions differ in whether they change the environment or the person. Nudges alter choice architecture, such as defaults or the order in which options appear, without changing a person's skills. Boosts, a term used by Ralph Hertwig and Till Grüne-Yanoff (2017), build competences, such as teaching people to translate probabilities into natural frequencies. Boosts aim to be transparent and to transfer beyond the immediate setting; nudges can work without the person's awareness but may not generalize. For professional settings, a mix is often sensible: structure the environment for recurring high-stakes judgments and train people in the reasoning tools that travel with them.</p>

<div class="chapter-summary">
<h4>Key Takeaways</h4>
<ul>
<li>Fix the task, train the judge, or restructure the match between them.</li>
<li>Positive test strategies are not always errors; context determines when they bias.</li>
<li>Ease of retrieval, not just content, drives availability.</li>
<li>Overprecision is the most persistent form of overconfidence; scoring rules and the outside view help.</li>
<li>Because of the blind spot, procedural safeguards outperform vigilance.</li>
</ul>
</div>

<div class="reflection-question">
<h4>Write It in Your Journal</h4>
<p>1. In a recurring decision I make, which bias is most likely, and what structural safeguard could I put in place this month?</p>
<p>2. Where might sunk-cost behavior in my work actually be rational, and where is it self-justification?</p>
<p>3. What would it take to start scoring my own forecasts, and what might I learn about my calibration?</p>
</div>
</div>`,

        PHD: `<div class="lesson-content">
<h2>Mechanisms, Normative Debates and the Science of Debiasing</h2>

<p>This lesson examines five well-replicated biases through three lenses: mechanism, normative status and intervention evidence. The goal is to be able to evaluate a bias claim, and a debiasing claim, with the same rigor you would apply to any causal claim in your discipline.</p>

<h3>1. Confirmation bias: heuristic or error?</h3>
<p>Nickerson (1998) consolidates evidence for selective search, biased interpretation and selective recall. Klayman and Ha (1987) demonstrated that a positive test strategy is optimal under some hypothesis-rule configurations and only misleads when the hypothesis is embedded within a broader true rule, as in Wason's 2-4-6 task. Mercier and Sperber's argumentative theory of reasoning proposes that myside bias is a design feature for producing arguments in social contexts, with evaluation of others' arguments being comparatively less biased. Bayesian accounts complicate matters further: differing priors or differing beliefs about source reliability can yield rational divergence on the same evidence. A careful scholar specifies which normative model is violated before labeling a pattern a bias.</p>

<h3>2. Anchoring: multiple mechanisms</h3>
<p>Evidence supports at least two processes: effortful but insufficient adjustment from self-generated anchors (Epley and Gilovich, 2006) and selective accessibility of anchor-consistent knowledge for externally provided anchors (Mussweiler and Strack, 1999). Effects appear in expert legal judgment (Englich et al., 2006) and were replicated with large effects in Many Labs 1 (Klein et al., 2014). Incentives and expertise reduce effects only modestly. Debiasing via consider-the-opposite works partly by counteracting selective accessibility.</p>

<h3>3. Availability: content versus fluency</h3>
<p>Schwarz et al. (1991) dissociated the content and the experienced ease of retrieval, showing that metacognitive fluency can drive judgment against the content recalled. This informs a broader literature on processing fluency as a cue for truth, frequency and liking. Policy-relevant work on risk perception (Lichtenstein et al., 1978; Slovic's psychometric paradigm) links availability with affect and dread.</p>

<h3>4. Sunk cost: contested normativity</h3>
<p>Arkes and Blumer (1985) is canonical. Escalation research (Staw, 1976; meta-analysis by Sleesman et al., 2012) shows effects moderated by responsibility, completion proximity and self-justification. Normative challenges include reputational incentives, informational inferences from past investment, and loss-aversion-based accounts. The empirical question is whether people honor sunk costs when these rational motives are controlled; vignette and incentivized evidence suggest they often still do, but effect sizes vary by paradigm.</p>

<h3>5. Overconfidence: three constructs</h3>
<p>Moore and Healy (2008) show that overestimation and overplacement are negatively related across task difficulty (the hard-easy effect), and that overprecision is the robust, pervasive form. Elicitation format strongly affects measured overprecision (Soll and Klayman, 2004). The planning fallacy (Buehler et al., 1994) is attributed to inside-view, scenario-based forecasting. Reference-class forecasting operationalizes the outside view (Kahneman and Lovallo, 1993; Flyvbjerg's work on infrastructure cost overruns).</p>

<h3>Debiasing: what the evidence supports</h3>
<ul>
<li><strong>Training:</strong> Morewedge et al. (2015) found single-session training reduced multiple biases with effects persisting about two months; Sellier et al. (2019) showed transfer to a novel field-relevant problem. Mellers et al. (2014) showed probabilistic-reasoning training improved geopolitical forecasting accuracy in the Good Judgment Project, alongside teaming and tracking of top performers.</li>
<li><strong>Procedural and environmental fixes:</strong> independent elicitation before discussion, blind review, structured interviews, checklists, and actuarial models. Larrick's (2004) review classifies strategies as motivational, cognitive and technological, and finds technological and structural strategies most dependable.</li>
<li><strong>Limits:</strong> the bias blind spot (Pronin et al., 2002) is not reduced by cognitive sophistication (West et al., 2012). Gains from awareness alone are small. Transfer across domains and durability beyond months remain open questions, and many debiasing studies themselves warrant replication.</li>
</ul>

<h3>Methodological cautions</h3>
<p>Bias research often relies on hypothetical vignettes, convenience samples and single-shot designs. External validity is enhanced by incentive-compatible tasks, field data and samples from diverse populations. Henrich, Heine and Norenzayan's (2010) critique of WEIRD samples applies: the universality of some effects is assumed more often than tested.</p>

<div class="activity-box">
<h4>Try This: Audit a Bias Claim</h4>
<p>Select a bias cited in your field's literature. Identify the normative model it violates, the original sample and design, any large-scale replications, and whether effect sizes have shrunk. Then evaluate one intervention claim with the same checklist.</p>
</div>

<h3>Choice architecture and publication bias</h3>
<p>A 2022 meta-analysis of choice-architecture interventions by Mertens and colleagues reported small-to-medium average effects. A reanalysis by Maier and colleagues (2022) argued that after adjusting for publication bias, the evidence for an average nudge effect was weak, while effects for some intervention types, such as defaults, may remain. The exchange illustrates that debiasing and behavior-change literatures are subject to the same credibility problems as the bias literature itself, and that heterogeneity across intervention types matters more than the average.</p>

<div class="chapter-summary">
<h4>Key Takeaways</h4>
<ul>
<li>Specify the normative standard before calling a pattern a bias.</li>
<li>Anchoring and availability each involve multiple mechanisms, including fluency.</li>
<li>Sunk-cost normativity is contested; control for rational motives.</li>
<li>Overprecision is the most robust form of overconfidence; elicitation format matters.</li>
<li>Structural debiasing is most reliable; training effects are real but bounded.</li>
</ul>
</div>

<div class="reflection-question">
<h4>Write It in Your Journal</h4>
<p>1. Which bias claim in my field have I accepted without checking its normative basis or replication record? What will I check first?</p>
<p>2. In my own research decisions (stopping data collection, choosing analyses, continuing a project), where could sunk cost or confirmation bias operate, and what safeguard will I adopt?</p>
<p>3. What structural change, rather than personal vigilance, would most improve the quality of judgments in my lab or team?</p>
</div>
</div>`
      }
    }
  ],
  activities: [],
  game: {
    id: 'cognitive-bias-game',
    type: 'matching',
    title: 'Bias Spotter Match',
    description: 'Match each thinking shortcut or bias to an everyday example of it or the question that helps catch it.',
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
    id: 'cognitive-bias-quiz',
    passingScore: 75,
    questions: [
      {
        id: 'cb-q1',
        question: {
          ELEMENTARY: "Why does your brain take shortcuts?",
          MIDDLE_SCHOOL: "What is a heuristic?",
          HIGH_SCHOOL: "According to dual-process models, what best describes System 1 thinking?",
          UNDERGRADUATE: "What did Herbert Simon mean by bounded rationality?",
          GRADUATE: "According to Evans and Stanovich (2013), what is the defining feature of Type 2 processing?",
          PHD: "Which statement best captures the shared core of the heuristics-and-biases and ecological-rationality programs?"
        },
        options: {
          ELEMENTARY: ["Because it is lazy", "Because it has so much to do and shortcuts save time", "Because shortcuts are always wrong", "Because it is sleepy"],
          MIDDLE_SCHOOL: ["A math formula", "A mental shortcut or rule of thumb", "A type of memory loss", "A mistake only experts make"],
          HIGH_SCHOOL: ["Slow, effortful and step by step", "Fast, automatic and mostly effortless", "A specific region of the brain", "Thinking that is always wrong"],
          UNDERGRADUATE: ["People always optimize perfectly", "Limited time, information and attention lead people to satisfice", "Rationality is impossible", "Only experts are rational"],
          GRADUATE: ["It is always conscious", "Reliance on working memory and hypothetical thinking", "It is always correct", "It is slower than one second"],
          PHD: ["Heuristics are always irrational", "Performance depends on the fit between a strategy and its environment", "Complex models always outperform simple rules", "Biases are random noise"]
        },
        correctIndex: 1,
        explanation: {
          ELEMENTARY: "Your brain has lots to do every day. Shortcuts save time and usually work well.",
          MIDDLE_SCHOOL: "A heuristic is a rule of thumb that helps you decide quickly. It is usually useful.",
          HIGH_SCHOOL: "System 1 is fast and automatic. It is a model of a thinking style, not a brain part.",
          UNDERGRADUATE: "Simon argued that real people cannot optimize, so they search until an option is good enough.",
          GRADUATE: "Evans and Stanovich treat speed and accuracy as correlates; working memory and decoupling are defining.",
          PHD: "Both programs agree that strategy-environment fit, Simon's two blades, determines how well a heuristic performs."
        }
      },
      {
        id: 'cb-q2',
        question: {
          ELEMENTARY: "Someone asks if there are more or less than 100 jelly beans in a jar. Your guess goes up. What trick is this?",
          MIDDLE_SCHOOL: "A hoodie marked 'was $80, now $45' feels like a great deal. Which bias is at work?",
          HIGH_SCHOOL: "In Tversky and Kahneman's wheel study, what happened?",
          UNDERGRADUATE: "Which finding about anchoring is best supported?",
          GRADUATE: "Which mechanism is proposed for anchoring from externally provided numbers?",
          PHD: "What did Many Labs 1 (Klein et al., 2014) find about anchoring?"
        },
        options: {
          ELEMENTARY: ["Sunk cost", "Being too sure", "Anchoring", "Availability"],
          MIDDLE_SCHOOL: ["Sunk cost", "Availability", "Anchoring", "Overconfidence"],
          HIGH_SCHOOL: ["The random number had no effect", "People refused to guess", "People's estimates moved toward the random number they saw", "Only experts were affected"],
          UNDERGRADUATE: ["It only works with meaningful numbers", "It disappears with any incentive", "It has been replicated across many sites with large effects", "It only affects children"],
          GRADUATE: ["Ego depletion", "Random guessing", "Selective accessibility of anchor-consistent knowledge", "Motivated forgetting"],
          PHD: ["It failed to replicate", "It was only found in one country", "It replicated robustly with large effects across sites", "It reversed direction"]
        },
        correctIndex: 2,
        explanation: {
          ELEMENTARY: "The first number you hear pulls your guess. Making your own guess first helps.",
          MIDDLE_SCHOOL: "The $80 is an anchor that makes $45 feel cheap. Ask what it is worth to you without that number.",
          HIGH_SCHOOL: "Even an obviously random number pulled people's estimates toward it.",
          UNDERGRADUATE: "Anchoring is one of the most reliably replicated effects, including in Many Labs 1.",
          GRADUATE: "Mussweiler and Strack proposed that external anchors make anchor-consistent knowledge more accessible.",
          PHD: "Anchoring was among the strongest, most consistent effects in Many Labs 1."
        }
      },
      {
        id: 'cb-q3',
        question: {
          ELEMENTARY: "You keep doing a puzzle you do not enjoy only because you already started. What could you ask yourself?",
          MIDDLE_SCHOOL: "Which question best helps you catch the sunk cost trap?",
          HIGH_SCHOOL: "What did Arkes and Blumer's theater ticket study show?",
          UNDERGRADUATE: "Which countermeasure best targets escalation of commitment?",
          GRADUATE: "Which factor does escalation research identify as increasing continued investment in a failing course?",
          PHD: "Why must researchers be careful before labeling continued investment a sunk-cost error?"
        },
        options: {
          ELEMENTARY: ["If I were starting fresh, would I pick this?", "Who started it?", "How fast can I finish?", "Is this the biggest puzzle?"],
          MIDDLE_SCHOOL: ["If I were starting from today, would I still choose this?", "How much have I already spent?", "What will my friends think?", "Can I spend more?"],
          HIGH_SCHOOL: ["Full-price ticket holders went to more plays early in the season", "Discounted ticket holders went to more plays", "Price made no difference", "Nobody used their tickets"],
          UNDERGRADUATE: ["Set exit criteria in advance and separate who started from who evaluates", "Have the original decision-maker evaluate it alone", "Invest more to recover losses", "Avoid tracking progress"],
          GRADUATE: ["Personal responsibility for the original decision", "Random assignment", "Low project cost", "Anonymous decision-making"],
          PHD: ["Reputational or informational motives can make continuing rational", "Sunk costs are always rational", "Sunk costs never affect behavior", "Only animals show the effect"]
        },
        correctIndex: 0,
        explanation: {
          ELEMENTARY: "What you already spent is gone either way. Choose what is best from now on.",
          MIDDLE_SCHOOL: "Judging from today forward helps you avoid sticking with something only because of past effort.",
          HIGH_SCHOOL: "People who paid more attended more, even though the money was already spent either way.",
          UNDERGRADUATE: "Predefined exit rules and fresh evaluators reduce self-justification.",
          GRADUATE: "Staw found that people who felt responsible for the original choice escalated more.",
          PHD: "Reputation, information value and other motives can justify continuing; these must be controlled before inferring bias."
        }
      },
      {
        id: 'cb-q4',
        question: {
          ELEMENTARY: "What is a good way to catch the 'being too sure' trick when you guess how long homework will take?",
          MIDDLE_SCHOOL: "What is the planning fallacy?",
          HIGH_SCHOOL: "Which famous idea failed to hold up when many labs re-tested it?",
          UNDERGRADUATE: "What did Morewedge and colleagues (2015) find about debiasing training?",
          GRADUATE: "Which form of overconfidence is most persistent across task difficulty?",
          PHD: "What did West, Meserve and Stanovich (2012) find about the bias blind spot?"
        },
        options: {
          ELEMENTARY: ["Guess the shortest time", "Never guess", "Ask someone to do it", "Think about how long it took last time"],
          MIDDLE_SCHOOL: ["Planning too far ahead", "Being afraid of plans", "Making too many plans", "Underestimating how long tasks will take"],
          HIGH_SCHOOL: ["Anchoring", "Confirmation bias", "Overconfidence", "Ego depletion, the idea that willpower runs out like a tank"],
          UNDERGRADUATE: ["Training had no effect", "Only reading lists of biases helped", "Training made biases worse", "A single session reduced several biases, with effects lasting weeks"],
          GRADUATE: ["Overplacement", "Overestimation", "Underconfidence", "Overprecision"],
          PHD: ["Smarter people showed no blind spot", "The blind spot failed to replicate", "Training eliminated it", "Cognitive sophistication did not reduce the blind spot"]
        },
        correctIndex: 3,
        explanation: {
          ELEMENTARY: "Looking at what happened last time helps your guess get closer.",
          MIDDLE_SCHOOL: "Most people think tasks will take less time than they really do.",
          HIGH_SCHOOL: "A large multi-lab test found little or no ego depletion effect. Anchoring, confirmation bias and overconfidence are well supported.",
          UNDERGRADUATE: "Practice with feedback in a game or video reduced bias, and effects were still present about two months later.",
          GRADUATE: "Overprecision, excess certainty in one's estimates, persists on easy and hard tasks alike.",
          PHD: "Higher cognitive ability did not shrink the blind spot, supporting structural rather than vigilance-based fixes."
        }
      }
    ]
  },
  externalResources: [
    { title: 'Frontiers for Young Minds: Heuristics, the Mental Shortcuts We Use When We Solve Problems Under Pressure', url: 'https://kids.frontiersin.org/articles/10.3389/frym.2024.1274085', type: 'research' },
    { title: 'Ethics Unwrapped (UT Austin): Confirmation Bias', url: 'https://ethicsunwrapped.utexas.edu/glossary/confirmation-bias', type: 'article' },
    { title: 'Ethics Unwrapped (UT Austin): Overconfidence Bias', url: 'https://ethicsunwrapped.utexas.edu/glossary/overconfidence-bias', type: 'article' },
    { title: 'FEMA Emergency Management Institute: Heuristics and Cognitive Bias', url: 'https://emilms.fema.gov/is_0242c/groups/18.html', type: 'article' }
  ]
}
