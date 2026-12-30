// Life Skills: Procrastination: Why We Put Things Off
import type { Module } from '@/types/modules'

export const procrastination: Module = {
  id: 'life-skills-procrastination',
  slug: 'procrastination',
  title: 'Procrastination: Why We Put Things Off',
  description: {
    ELEMENTARY: 'Find out why we sometimes say "later" to things, and learn tiny, kind ways to get started.',
    MIDDLE_SCHOOL: 'Learn why putting things off is mostly about feelings, not laziness, and try simple tricks that make starting easier.',
    HIGH_SCHOOL: 'Explore the research on procrastination as short-term mood repair, and build a toolkit of tiny steps, clear tasks and fewer temptations.',
    UNDERGRADUATE: 'Study procrastination as an emotion-regulation problem, from task aversiveness and present bias to self-compassion and environment design.',
    GRADUATE: 'Examine the mood-repair account of procrastination, temporal motivation theory and the intervention evidence, and apply it to long, unstructured work.',
    PHD: 'Evaluate the evidence on procrastination as a breakdown of self-regulation over time, including neural claims about reward, and design a rigorous personal intervention.'
  },
  topic: 'life-skills',
  category: 'MOTIVATION',
  classroom: 'practical-skills',
  icon: 'Clock',
  color: 'terra',
  duration: { ELEMENTARY: 25, MIDDLE_SCHOOL: 35, HIGH_SCHOOL: 45, UNDERGRADUATE: 60, GRADUATE: 75, PHD: 90 },
  isMasterclass: false,
  lessons: [
    {
      id: 'procrastination-lesson-1',
      title: 'Why We Put Things Off: Feelings, Not Laziness',
      order: 1,
      duration: 20,
      content: {
        ELEMENTARY: `<div class="lesson-content">
<h2>The "Later" Feeling</h2>

<p>It is Saturday morning. There is a messy pile of toys on the bedroom floor. A child looks at the pile and thinks, "I will clean it later." Then they go play a game instead. The game feels good right away. The pile is still there.</p>

<p>Saying "later" to something we need to do is called <strong>procrastination</strong> (pro-cras-tin-AY-shun). Everyone does it sometimes. Grown-ups do it too.</p>

<div class="image-placeholder" data-caption="A pile of toys and a child thinking about later">
[Image: A child standing next to a pile of toys, with a thought bubble showing a clock]
</div>

<h3>Why do we say "later"?</h3>
<p>Scientists who study this have learned something important. We usually do not put things off because we are lazy. We put things off because the job gives us a yucky feeling. It might feel boring. It might feel too big. We might not know where to start.</p>

<p>When we say "later," the yucky feeling goes away for a little while. That feels nice. But the job is still waiting, and sometimes the feeling grows.</p>

<h3>Now feels louder than later</h3>
<p>Fun things happen now. The good feeling from a clean room comes later. Our brains pay more attention to now, so the fun thing often wins.</p>

<div class="fun-fact">
<h4>Did You Know?</h4>
<p>Even scientists and teachers put things off. It is a normal human thing, and it is something we can learn about.</p>
</div>

<div class="key-concept">
<h4>Remember</h4>
<p>Putting things off is usually about a feeling, not about being lazy. If you notice the feeling, you can be kind to yourself and find a small way to start.</p>
</div>

<div class="reflection-question">
<h4>In My Journal</h4>
<p>1. What is one thing I said "later" to this week?</p>
<p>2. What feeling did that job give me? Was it boring, too big, or confusing?</p>
<p>3. What was I doing instead, and how did it feel?</p>
</div>
</div>`,

        MIDDLE_SCHOOL: `<div class="lesson-content">
<h2>Why Do We Put Things Off?</h2>

<p>A student has a science project due Friday. On Monday they open the instructions, read the first line, feel a little knot in their stomach, and close the laptop. "I'll start tomorrow." On Tuesday the same thing happens. By Thursday night the knot is huge, and the project gets done in a rush.</p>

<p>Does that sound familiar? Putting off something you meant to do, even when you know waiting will make things harder, is called <strong>procrastination</strong>. Almost everyone does it at least sometimes.</p>

<h3>It is mostly about feelings</h3>
<p>Many people think procrastination means being lazy. Psychologists who study it, such as Fuschia Sirois and Timothy Pychyl, have found something different. Procrastination is mostly a way to escape an uncomfortable feeling right now. The task makes us feel bored, worried, confused or unsure of ourselves. Putting it off makes that feeling go away for a moment. Researchers call this <strong>short-term mood repair</strong>: we fix our mood now and hand the problem to our future self.</p>

<p>A lazy person would not care about the project. But the student in the story cares a lot. That is exactly why the task feels uncomfortable.</p>

<h3>What makes a task feel hard to start?</h3>
<ul>
<li><strong>It is boring or frustrating.</strong> Nobody looks forward to it.</li>
<li><strong>It is unclear.</strong> "Do the project" is fuzzy. When we do not know the first step, our brains back away.</li>
<li><strong>It feels too big.</strong> A huge task can feel like a mountain with no path.</li>
<li><strong>The reward is far away.</strong> The good grade comes in a week. The video is fun right now.</li>
</ul>

<div class="fun-fact">
<h4>Did You Know?</h4>
<p>Your brain gives extra weight to things that happen now compared with things that happen later. Scientists call this the pull of the present. A small reward today can feel bigger than a large reward next week.</p>
</div>

<h3>Why "lazy" is the wrong word</h3>
<p>Calling yourself lazy does not help you start. It usually adds another bad feeling, which makes you want to escape even more. A better question is: "What feeling is this task giving me?" Once you name the feeling, you can do something about it.</p>

<div class="activity-box">
<h4>Try This: Feeling Detective</h4>
<p>Pick one task you have been putting off. Write it down. Next to it, write the feeling it gives you: bored, worried, confused, overwhelmed, or something else. Then write one thing about the task that is unclear.</p>
</div>

<div class="key-concept">
<h4>Key Idea</h4>
<p>Procrastination is mostly a way to escape a bad feeling now, at the cost of later. Tasks that are boring, unclear, big or far from their reward are the easiest to put off.</p>
</div>

<div class="reflection-question">
<h4>Write It in Your Journal</h4>
<p>1. What is a task I have been putting off? What feeling shows up when I think about it?</p>
<p>2. Which part of the task is boring, unclear, too big, or has a far-away reward?</p>
<p>3. What did I do instead, and how did I feel afterward?</p>
</div>
</div>`,

        HIGH_SCHOOL: `<div class="lesson-content">
<h2>The Real Reason We Put Things Off</h2>

<p>You have an essay due in five days. You sit down, open a blank document, and suddenly your phone, your snack drawer and even your messy closet look interesting. Two hours later the document is still blank and you feel worse than when you started.</p>

<p>Procrastination is choosing to delay something you intended to do, even though you expect the delay to leave you worse off. That last part matters. Planning to do something later for a good reason is just scheduling. Procrastination is the delay you know will cost you.</p>

<h3>Mood repair, not laziness</h3>
<p>Psychologists Fuschia Sirois and Timothy Pychyl describe procrastination as <strong>short-term mood repair</strong>. A task brings up an unpleasant feeling: boredom, anxiety, frustration, self-doubt. Avoiding the task removes the feeling right away. That relief is a reward, so the brain learns to reach for avoidance again next time. Meanwhile the cost lands on your future self, who now has less time and more stress.</p>

<p>One classic experiment supports this. Researchers put some participants in a bad mood, then gave them time to practice for a test or to do fun activities. Upset participants put off practicing more, as you might expect. But when they were told their mood was "frozen" and could not be changed for a while, the extra delay disappeared. The delay was a strategy to feel better, and when it could not work, people stopped using it.</p>

<h3>What makes a task "aversive"</h3>
<p>Researchers studying which tasks get delayed most often keep finding the same features. Tasks are harder to start when they are:</p>
<ul>
<li>Boring, frustrating or difficult</li>
<li>Ambiguous (you do not know exactly what "done" looks like)</li>
<li>Unstructured (no clear steps or order)</li>
<li>Low in personal meaning or enjoyment</li>
</ul>
<p>Notice that uncertainty shows up twice. "Write the essay" is foggy. "Write three possible opening sentences" is clear. The fog itself is a feeling we try to escape.</p>

<h3>The pull of the present</h3>
<p>People tend to weigh rewards and costs that arrive now much more heavily than those that arrive later. Economists call this <strong>present bias</strong>. A good grade in two weeks has to compete with a funny video in two seconds. This is not a flaw in your character. It is a common pattern in how humans, and many animals, value time.</p>

<div class="fun-fact">
<h4>Myth Check: The "Procrastination Chemical"</h4>
<p>You may see posts saying one brain chemical, like dopamine, "causes" procrastination. That is too simple. Dopamine is involved in learning what is rewarding and in deciding whether something is worth effort, but many brain systems work together in these choices. No single chemical explains why you put off your essay.</p>
</div>

<h3>The cost of "later"</h3>
<p>In a well-known study of college students, procrastinators reported less stress early in the semester, but more stress and more illness near the end, and they earned lower grades. The early relief was real. So was the later cost.</p>

<div class="chapter-summary">
<h4>Key Takeaways</h4>
<ul>
<li>Procrastination is a delay you expect will cost you, not just any delay.</li>
<li>It works as short-term mood repair: escape a bad feeling now, pay later.</li>
<li>Boring, unclear, unstructured and meaningless-feeling tasks are the easiest to put off.</li>
<li>Present bias makes now feel louder than later.</li>
<li>No single brain chemical causes procrastination.</li>
</ul>
</div>

<div class="reflection-question">
<h4>Write It in Your Journal</h4>
<p>1. Think of the last task I procrastinated on. What exact feeling was I escaping when I avoided it?</p>
<p>2. Which features made it hard to start: boring, unclear, unstructured, low meaning, or a far-off reward?</p>
<p>3. What did my future self have to deal with because of the delay?</p>
</div>
</div>`,

        UNDERGRADUATE: `<div class="lesson-content">
<h2>Procrastination as Emotion Regulation</h2>

<p>Procrastination is usually defined as the voluntary delay of an intended course of action despite expecting to be worse off for the delay. Each part of that definition does work. It is voluntary (not caused by an emergency), it involves something you intended to do, and you anticipate harm. That separates procrastination from strategic delay, such as waiting for more information before making a decision.</p>

<p>Surveys consistently find that most college students procrastinate on academic work at least some of the time, and a meaningful share of adults describe themselves as chronic procrastinators. It is common enough that it is better understood as a predictable human pattern than as a personal oddity.</p>

<h3>The mood-repair account</h3>
<p>In an influential 2013 review, Fuschia Sirois and Timothy Pychyl argued that procrastination reflects the <strong>priority of short-term mood regulation</strong> over the pursuit of longer-term goals. An aversive task triggers negative affect. Avoidance reduces that affect immediately, which is negatively reinforcing: the behavior is strengthened because it removes something unpleasant. The costs are shifted onto the "future self," whom people tend to think about with less emotional connection, almost like a stranger.</p>

<p>Experimental support comes from work by Dianne Tice and colleagues (2001). Participants in an induced bad mood delayed practicing for an upcoming test, but only when they believed procrastinating could improve their mood. When told their mood was temporarily "frozen," they did not delay more than others. This suggests delay is often instrumental: a tactic for feeling better.</p>

<h3>Task aversiveness and uncertainty</h3>
<p>Work by Allan Blunt and Pychyl found that tasks rated as boring, frustrating, difficult, ambiguous, unstructured, and low in intrinsic reward or personal meaning were the ones people tended to delay. Ambiguity deserves special attention. When the next action is unclear, starting requires a decision you have not made yet, and uncertainty is itself unpleasant. Much procrastination is really avoidance of an unmade decision.</p>

<h3>Temporal motivation theory</h3>
<p>Piers Steel's 2007 meta-analysis in <em>Psychological Bulletin</em> synthesized hundreds of studies. Procrastination was most strongly associated with task aversiveness, impulsiveness, distractibility and low conscientiousness, and only weakly with traits like perfectionism, which is often assumed to be a major cause. Steel and Cornelius König summarized the pattern in <strong>temporal motivation theory</strong>: motivation for a task rises with how much you expect to succeed and how much you value the outcome, and falls as the reward gets further away, especially for people who are more impulsive. Distant rewards lose the contest with immediate ones.</p>

<div class="fun-fact">
<h4>Myth Check: Reward and the Brain</h4>
<p>Popular content often blames procrastination on "dopamine addiction." The reality is more careful. Dopamine signals are involved in learning which actions lead to reward and in weighing effort against benefit. Brain imaging studies show regions that track how valuable an option is, and how that value shrinks with delay. But valuing the present is a whole-system process, and no single chemical or region "causes" procrastination.</p>
</div>

<h3>Why "lazy" is the wrong label</h3>
<p>Laziness implies not caring about the outcome. Procrastinators frequently care a great deal, which is why the task feels threatening. The label also adds shame, and shame is one more negative emotion to escape. In this way harsh self-judgment can keep the cycle going.</p>

<h3>The costs</h3>
<p>Tice and Roy Baumeister's 1997 longitudinal study found that student procrastinators reported lower stress early in the term but higher stress and more illness later, along with lower grades. Sirois has linked chronic procrastination to higher stress, poorer health behaviors and delays in seeking care. Procrastination trades a small comfort now for a larger cost later.</p>

<div class="chapter-summary">
<h4>Key Takeaways</h4>
<ul>
<li>Procrastination is voluntary delay with expected harm, distinct from strategic waiting.</li>
<li>The mood-repair account explains it as negative reinforcement: avoidance relieves discomfort now.</li>
<li>Aversive and ambiguous tasks, impulsiveness and distant rewards are the strongest predictors.</li>
<li>Neural accounts of reward are real but do not reduce procrastination to one chemical.</li>
<li>Optional further reading: Sirois's book on procrastination (APA Books, 2022).</li>
</ul>
</div>

<div class="reflection-question">
<h4>Write It in Your Journal</h4>
<p>1. Describe a recent procrastination episode using the mood-repair model: the task, the feeling, the avoidance, the relief, and the later cost.</p>
<p>2. Which predictor from Steel's meta-analysis fits me best: aversive tasks, impulsiveness, distractibility or distant rewards? What is my evidence?</p>
<p>3. Is there an unmade decision hiding inside a task I keep avoiding? What is it?</p>
</div>
</div>`,

        GRADUATE: `<div class="lesson-content">
<h2>The Science of Delay: Mood, Value and Time</h2>

<p>Graduate and professional work is close to an ideal environment for procrastination: long projects, distant and uncertain rewards, weak external structure, high self-evaluative stakes, and constant digital alternatives. Understanding the mechanisms helps you design around them instead of relying on willpower.</p>

<h3>Defining the construct</h3>
<p>Researchers define procrastination as the voluntary, needless delay of an intended action despite expecting to be worse off. The definition excludes purposeful delay (incubation, waiting for data) and delay caused by real constraints. In practice the boundary is fuzzy, which is one reason self-report scales such as the Pure Procrastination Scale and the Irrational Procrastination Scale were developed to target the irrational component.</p>

<h3>Mood repair and the future self</h3>
<p>Sirois and Pychyl's 2013 review in <em>Social and Personality Psychology Compass</em> framed procrastination as giving priority to short-term mood regulation. Their argument draws on two strands. First, avoidance of an aversive task is negatively reinforced, which explains why procrastination can become habitual. Second, people think about their future selves with less vividness and emotional connection. Hal Hershfield's work on future-self continuity suggests that when the future self feels like a different person, costs placed on that person feel smaller. Studies by Pychyl's group have reported that lower future-self continuity is associated with more procrastination, though this evidence is largely correlational.</p>

<p>The strongest causal evidence for the mood-repair mechanism remains Tice, Bratslavsky and Baumeister (2001). In a "mood-freezing" manipulation, distressed participants delayed test practice only when they believed delay could lift their mood. This positions procrastination as goal-directed emotion regulation: rational in the moment, costly over time.</p>

<h3>Temporal motivation theory and present bias</h3>
<p>Steel's (2007) meta-analysis found that task aversiveness, task delay, low self-efficacy, impulsiveness, distractibility and low conscientiousness (especially its organization and achievement-striving facets) were the most consistent correlates. Perfectionism, despite its popular reputation, showed little overall relation, although some later work distinguishes perfectionistic concerns (fear of mistakes, which relates to procrastination) from perfectionistic strivings (high standards, which may not).</p>

<p>Temporal motivation theory expresses utility as expectancy times value, divided by a term that grows with delay and impulsiveness. It mirrors hyperbolic discounting in behavioral economics, where value falls steeply over short delays and more gently over long ones. Hyperbolic discounting predicts preference reversals: you sincerely plan to write tomorrow, and tomorrow the same trade-off looks different. Ted O'Donoghue and Matthew Rabin's models of present-biased agents describe exactly this kind of repeated postponement.</p>

<div class="fun-fact">
<h4>Careful With Neural Claims</h4>
<p>A 2004 imaging study by Samuel McClure and colleagues proposed separate systems: limbic regions responding to immediate rewards and lateral prefrontal regions to all rewards. A 2007 study by Joseph Kable and Paul Glimcher argued instead that regions such as the ventral striatum and medial prefrontal cortex track subjective value at all delays. Both lines agree that the brain represents delayed rewards as worth less. Neither supports the idea that one chemical "causes" procrastination.</p>
</div>

<h3>Heritability and traits</h3>
<p>A twin study by Daniel Gustavson and colleagues (2014) found that procrastination is moderately heritable and shares much of its genetic influence with impulsivity, with the overlap linked to difficulties in goal management. This does not mean procrastination is fixed. Heritable traits still respond strongly to environment and strategy, and the shared link with goal management points directly to interventions.</p>

<h3>Why "lazy" fails as a description</h3>
<p>Laziness implies low valuation of the outcome. Graduate procrastinators often value the outcome intensely, and the self-evaluative threat ("this chapter will show I am not good enough") is a major source of the aversiveness. Labels that add shame increase the very affect that drives avoidance.</p>

<h3>Costs</h3>
<p>Tice and Baumeister (1997) found a crossover: procrastinators had lower stress and fewer symptoms early in a term, then higher stress, more illness and lower grades later. Sirois's procrastination-health model links chronic procrastination to stress, poorer health behaviors and delayed treatment seeking, with some evidence associating it with cardiovascular conditions in community samples.</p>

<div class="chapter-summary">
<h4>Key Takeaways</h4>
<ul>
<li>Procrastination is needless, voluntary delay with expected harm; measurement focuses on the irrational part.</li>
<li>Experimental evidence supports a mood-repair mechanism; future-self disconnection adds to it.</li>
<li>Temporal motivation theory and hyperbolic discounting explain preference reversals.</li>
<li>Neural evidence shows delayed rewards are discounted, but the architecture is debated, and no single chemical is responsible.</li>
<li>Traits matter, but they point to strategies rather than fixed outcomes.</li>
</ul>
</div>

<div class="reflection-question">
<h4>Write It in Your Journal</h4>
<p>1. Which part of my current major project carries the most self-evaluative threat, and how does that show up as avoidance?</p>
<p>2. Where do I see preference reversals in my own week: plans I made sincerely that looked different when the moment came?</p>
<p>3. How connected do I feel to the person who will finish this project? What would make that person feel more real to me?</p>
</div>
</div>`,

        PHD: `<div class="lesson-content">
<h2>Procrastination as Self-Regulation in Time: Evidence and Open Questions</h2>

<p>Doctoral work combines nearly every risk factor for procrastination identified in the literature: long time horizons, ambiguous success criteria, high identity stakes, low external structure and uncertain rewards. This lesson reviews the main theoretical accounts, the quality of the evidence behind them, and the places where popular claims outrun the data.</p>

<h3>Construct and measurement</h3>
<p>Most researchers define procrastination as the voluntary delay of an intended action despite expecting to be worse off. The "despite expecting" clause makes it an intention-behavior gap with a temporal structure. Measurement relies mostly on trait self-report (for example, Lay's General Procrastination Scale, Tuckman's scale, the Pure Procrastination Scale and the Irrational Procrastination Scale), which raises familiar concerns about common-method variance and the gap between trait reports and behavior. Behavioral indices, such as timing of assignment submissions or experience-sampling of task engagement, are less common but help address this.</p>

<h3>The mood-repair account</h3>
<p>Sirois and Pychyl (2013) proposed that procrastination reflects the priority of short-term mood regulation. Three bodies of evidence support it. First, the mood-freezing experiments of Tice, Bratslavsky and Baumeister (2001) showed that induced negative affect increased delay only when participants believed delay could repair their mood. Second, task-aversiveness research (Blunt and Pychyl, 2000) shows that the tasks people delay are rated as boring, frustrating, ambiguous, unstructured and low in meaning. Third, research on self-compassion and self-forgiveness, covered in the next lesson, shows that reducing negative self-directed affect reduces later procrastination. The account is coherent, but much of the supporting work is correlational and uses student samples, and the mood-freezing paradigm has not been widely replicated with modern preregistered methods.</p>

<h3>Temporal motivation theory</h3>
<p>Steel's (2007) meta-analysis aggregated hundreds of correlations and found the most robust predictors to be task aversiveness, impulsiveness, distractibility, low self-efficacy and low conscientiousness. Temporal motivation theory (Steel and König, 2006) integrates expectancy-value theory with hyperbolic discounting. It predicts that effort should rise as deadlines approach, which matches classic findings of work "piling up" before deadlines. A limitation is that the model is descriptive at the aggregate level; it explains when motivation is low but says less about the affective process that produces avoidance in a given moment. The mood-repair and temporal-motivation accounts are best read as complementary: one describes valuation over time, the other the emotional mechanism that tips choices toward the present.</p>

<h3>Reward, value and the brain: what can be said</h3>
<p>Intertemporal choice is one of the better-studied problems in decision neuroscience. McClure and colleagues (2004) proposed a dual-system account, with limbic regions especially responsive to immediately available rewards. Kable and Glimcher (2007) argued for a single valuation network in which activity in ventral striatum, medial prefrontal and posterior cingulate cortex tracks subjectively discounted value at all delays. The debate continues, with later work suggesting that lateral prefrontal regions contribute to self-control by modulating value signals rather than by acting as a separate system.</p>

<p>Dopamine is involved in reward prediction error learning and in effort-based decision making, and manipulating dopamine in animals changes willingness to work for rewards. It is a reasonable hypothesis that these systems contribute to the relative pull of immediate options. It is not accurate to say procrastination is "caused by" a dopamine deficit or surplus. No study has established a single neurochemical cause, and the behavior depends on appraisal, emotion regulation, attention and context.</p>

<p>A few imaging studies have related trait procrastination to structural or functional differences, for example in amygdala and dorsal anterior cingulate connectivity. These are generally small-sample, cross-sectional and unreplicated, and should be treated as hypothesis-generating.</p>

<h3>Genetics</h3>
<p>Gustavson and colleagues (2014) reported in a twin sample that procrastination is moderately heritable and genetically overlaps strongly with impulsivity, with the shared variance linked to goal-management ability. Heritability estimates describe variance in a population and environment; they do not imply that procrastination in an individual is unchangeable.</p>

<h3>Implications for the label "lazy"</h3>
<p>The literature consistently locates procrastination in emotion regulation, valuation over time and self-regulatory capacity, not in indifference to outcomes. Shame-based framing is also counterproductive on mechanistic grounds, because it adds the very affect that avoidance relieves.</p>

<div class="chapter-summary">
<h4>Key Takeaways</h4>
<ul>
<li>Trait self-report dominates the field; behavioral and experience-sampling measures strengthen claims.</li>
<li>Mood-repair and temporal motivation accounts are complementary rather than rival.</li>
<li>Neural work supports value discounting over delay, with an unresolved architecture; single-chemical claims are not supported.</li>
<li>Heritability findings point toward goal management as a lever, not toward fixed destiny.</li>
</ul>
</div>

<div class="reflection-question">
<h4>Write It in Your Journal</h4>
<p>1. If I studied my own procrastination for a month, what behavioral measure (not just a self-rating) would I use, and what confounds would I expect?</p>
<p>2. Which parts of my research are high in ambiguity or identity threat? How do those map onto the task-aversiveness dimensions?</p>
<p>3. What popular claim about procrastination have I believed that this lesson's evidence does not support?</p>
</div>
</div>`
      }
    },
    {
      id: 'procrastination-lesson-2',
      title: 'Getting Unstuck: Kindness, Tiny Steps and Fewer Temptations',
      order: 2,
      duration: 20,
      content: {
        ELEMENTARY: `<div class="lesson-content">
<h2>Small Steps and Kind Words</h2>

<p>Remember the pile of toys? Here are some kind and easy ways to get started on a job you have been putting off.</p>

<h3>1. Be kind to yourself</h3>
<p>If you put something off, you are not in trouble with yourself. Try saying, "That's okay. Lots of people put things off. I can start now." Kind words help the yucky feeling get smaller, and that makes starting easier.</p>

<h3>2. Take a tiny first step</h3>
<p>A big job can feel like a mountain. So do not climb the whole mountain. Just take one step. "Pick up five toys." "Write my name on the page." Tiny steps are easy to start, and once you start, you often want to keep going.</p>

<div class="image-placeholder" data-caption="A big mountain with small steps leading up">
[Image: A tall mountain with a path of small stepping stones going up the side]
</div>

<h3>3. Make the job clear</h3>
<p>"Clean my room" is fuzzy. "Put the blocks in the blue bin" is clear. When you know exactly what to do, it is easier to begin.</p>

<h3>4. Move the fun things away</h3>
<p>If a game or a show is right next to you, it is hard to do your job. Put it in another room until you finish your tiny step.</p>

<div class="activity-box">
<h4>Try This: The Five Minute Start</h4>
<p>Pick one job. Ask a grown-up to set a timer for five minutes. Work on the job until the timer rings. Then you can choose to stop or keep going.</p>
</div>

<div class="key-concept">
<h4>Remember</h4>
<p>Kind words, tiny steps, clear jobs and fewer distractions help you start. Starting is often the hardest part, and you can do it.</p>
</div>

<div class="reflection-question">
<h4>In My Journal</h4>
<p>1. What kind words can I say to myself when I want to say "later"?</p>
<p>2. What is one tiny first step for a job I have been putting off?</p>
<p>3. After I tried a five minute start, how did I feel?</p>
</div>
</div>`,

        MIDDLE_SCHOOL: `<div class="lesson-content">
<h2>How to Get Unstuck</h2>

<p>Back to the student with the science project. What if, on Monday, they had done something different? Instead of "start the project," they said, "Open the instructions and highlight the three things the teacher wants." That takes five minutes. Then on Tuesday, "Pick my topic from the list." Small, clear steps. The project gets done without a Thursday night panic.</p>

<p>Since procrastination is mostly about escaping a feeling, the best tools work on the feeling and make starting easier.</p>

<h3>Tool 1: Be kind to yourself</h3>
<p>It might seem like being hard on yourself would push you to do better. Research says the opposite. In one study, college students who forgave themselves for putting off studying for their first exam procrastinated less before the next exam. Being kind lowers the bad feeling, and a smaller bad feeling is easier to face. Try asking, "What got in the way?" and "What would help next time?"</p>

<h3>Tool 2: Shrink the first step</h3>
<p>Your brain resists big, fuzzy tasks. So make the first step so small it almost feels silly. "Write one sentence." "Do problem number one." "Find the book." Researcher Timothy Pychyl suggests you do not need to wait until you feel like starting. You just need to pick the next action and begin. Feelings often catch up once you are moving.</p>

<h3>Tool 3: Make it clear</h3>
<p>Turn "study for the test" into "make ten flash cards from chapter 4." Write down what "done" looks like. Clear tasks feel less scary.</p>

<h3>Tool 4: Add friction to distractions</h3>
<p><strong>Friction</strong> means anything that makes something a little harder to do. Put your phone in another room. Close extra tabs. Keep games off your desk while you work. When distractions take more effort to reach, it is easier to stay with your task.</p>

<h3>Tool 5: Use an if-then plan</h3>
<p>"If it is 4 p.m. and I am home, then I will sit at the kitchen table and do my first math problem." Plans that name when and where you will start help you start without having to decide again.</p>

<div class="fun-fact">
<h4>Did You Know?</h4>
<p>Starting is often the hardest part. Once people begin a task, it frequently feels less unpleasant than they expected.</p>
</div>

<div class="activity-box">
<h4>Try This: The Tiny Step Ladder</h4>
<p>Take your putting-off task from Lesson 1. Break it into five tiny steps, each one taking ten minutes or less. Do step one today.</p>
</div>

<div class="key-concept">
<h4>Key Idea</h4>
<p>Be kind to yourself, shrink the first step, make the task clear, add friction to distractions and plan when you will start.</p>
</div>

<div class="reflection-question">
<h4>Write It in Your Journal</h4>
<p>1. What did I say to myself the last time I put something off? What would a kind friend say instead?</p>
<p>2. What are my five tiny steps, and how did step one go?</p>
<p>3. Which distraction pulls at me most, and how can I add friction to it?</p>
</div>
</div>`,

        HIGH_SCHOOL: `<div class="lesson-content">
<h2>A Toolkit for Getting Unstuck</h2>

<p>If procrastination is short-term mood repair, then the most useful strategies either reduce the bad feeling, make the task less aversive, or make the escape route less tempting. Here is a toolkit built on research.</p>

<h3>1. Self-compassion instead of self-criticism</h3>
<p>Many people believe being harsh with themselves keeps them motivated. The evidence points the other way. In a study by Michael Wohl, Timothy Pychyl and Shannon Bennett, first-year students who reported forgiving themselves for procrastinating on their first midterm procrastinated less when studying for the next one. Fuschia Sirois's research has found that people who procrastinate a lot tend to be less self-compassionate, and that low self-compassion helps explain why procrastinators feel more stress.</p>
<p>Self-compassion is not making excuses. It means treating yourself as you would a friend: noticing what happened honestly, recognizing that everyone struggles, and turning toward what you will do next. Research by Juliana Breines and Serena Chen found that people who wrote to themselves with self-compassion about a mistake were more motivated to improve, not less.</p>

<h3>2. The tiny first step</h3>
<p>The feeling of aversion is usually strongest before you begin. Make the first action so small that the feeling barely has time to show up: open the document and write a messy first sentence, or set a ten-minute timer. Pychyl's advice is to stop waiting to feel like it and simply ask, "What is the next action?"</p>

<h3>3. Make the task clear</h3>
<p>Because ambiguity is one of the strongest triggers, clarity is a powerful tool. For any project, write down:</p>
<ul>
<li>What "done" looks like</li>
<li>The very next physical action (verb first: "list," "draft," "email," "read pages 10 to 15")</li>
<li>Any decision you have been avoiding, so you can make it or ask someone</li>
</ul>

<h3>4. Plan when and where</h3>
<p>If-then plans, called <strong>implementation intentions</strong> by psychologist Peter Gollwitzer, link a situation to an action: "If I finish dinner, then I will open my history notes at my desk." A large body of research shows these plans help people follow through on goals.</p>

<h3>5. Remove friction from the task, add friction to temptations</h3>
<p>Set up your materials the night before so starting takes zero effort. Meanwhile, put distance between you and your favorite escapes: phone charging in another room, distracting apps logged out or moved off your home screen, a website blocker during study time. You are not relying on willpower; you are changing the path of least resistance.</p>

<h3>6. Bring the reward closer</h3>
<p>Because distant rewards feel weak, add a near one. Researchers have tested <strong>temptation bundling</strong>, such as only listening to a favorite audiobook while exercising, and found it increased gym visits for a while. You might only allow a favorite playlist while doing homework.</p>

<div class="activity-box">
<h4>Try This: The Unstuck Card</h4>
<p>On a card, write: the task, the feeling it brings up, a kind sentence to yourself, the next tiny action, your if-then plan, and one temptation you will add friction to. Use the card for one week.</p>
</div>

<div class="chapter-summary">
<h4>Key Takeaways</h4>
<ul>
<li>Self-forgiveness and self-compassion are linked to less procrastination, not more.</li>
<li>Tiny first steps reduce the feeling that drives avoidance.</li>
<li>Clarity about "done" and the next action defuses ambiguity.</li>
<li>If-then plans, low friction for the task and high friction for temptations help you follow through.</li>
</ul>
</div>

<div class="reflection-question">
<h4>Write It in Your Journal</h4>
<p>1. Write the kind, honest sentence I want to say to myself the next time I notice I am putting something off.</p>
<p>2. What is my Unstuck Card for this week? Which tool helped most when I tried it?</p>
<p>3. What is one change to my space or phone that would make my escape routes harder to reach?</p>
</div>
</div>`,

        UNDERGRADUATE: `<div class="lesson-content">
<h2>Interventions That Work: Affect, Structure and Environment</h2>

<p>A good intervention should target the mechanism. If procrastination is driven by negative affect, ambiguity, distant rewards and easily accessible alternatives, then strategies should reduce aversive affect, clarify the task, bring rewards closer and redesign the environment. This lesson organizes the evidence that way.</p>

<h3>Targeting affect: self-compassion and self-forgiveness</h3>
<p>Wohl, Pychyl and Bennett (2010) followed first-year university students across two midterms. Students who reported more self-forgiveness for procrastinating before the first exam procrastinated less before the second, and this relationship was partly explained by reduced negative affect. Sirois (2014) found across samples that trait procrastination was associated with lower self-compassion, and that self-compassion partly accounted for the link between procrastination and stress.</p>
<p>Self-compassion, in Kristin Neff's model, combines self-kindness, a sense of common humanity and mindful awareness of difficult feelings. Breines and Chen (2012) found that a brief self-compassion writing exercise after a personal mistake increased motivation to make amends and to improve. The key point is that self-compassion does not lower standards. It lowers the emotional cost of facing the task, which removes some of the reason to avoid it.</p>
<p>Mindful acceptance works similarly. Noticing "I feel anxious about this" without immediately acting on it creates a pause between the feeling and the escape.</p>

<h3>Targeting ambiguity: making tasks concrete</h3>
<p>Ambiguous goals invite delay. Concrete goals do the opposite. Practical steps include defining done, breaking the project into sub-tasks, and naming the next action with a verb. Construal-level research suggests that thinking about tasks concretely (how) rather than abstractly (why) can make them feel closer in time and easier to start. Concreteness also exposes hidden decisions, which you can make deliberately instead of avoiding indefinitely.</p>

<h3>Targeting the start: tiny first steps</h3>
<p>Aversion tends to peak in anticipation. Once you are engaged, many tasks feel less unpleasant than predicted. A deliberately small first step (a ten-minute timer, a single paragraph, one problem) lowers the activation threshold. This also builds a record of starting, which supports self-efficacy, one of Steel's robust predictors.</p>

<h3>Targeting follow-through: implementation intentions and deadlines</h3>
<p>Gollwitzer and Sheeran's 2006 meta-analysis of 94 studies found that if-then plans had a medium-to-large effect on goal attainment. They work in part by delegating the decision to start to a cue. Deadlines also help. In a study by Dan Ariely and Klaus Wertenbroch (2002), students who set their own spaced deadlines did better than those with a single end deadline, though evenly spaced deadlines set by the instructor worked best. Interim deadlines turn one distant reward into several closer ones.</p>

<h3>Targeting the environment: friction and temptation</h3>
<p>Making temptations harder to reach is more reliable than resisting them. Phone in another room, notifications off, blockers on, and materials prepared in advance shift the default. Katherine Milkman and colleagues (2014) tested temptation bundling, restricting access to tempting audiobooks to the gym, and found an increase in gym attendance that faded over time. The lesson is that pairing a near reward with a far-reward task helps, but needs maintenance.</p>

<h3>Structured programs</h3>
<p>A 2018 meta-analysis by Wendelien van Eerde and Katrin Klingsieck found that procrastination interventions, on average, produced meaningful reductions, with cognitive-behavioral approaches showing some of the strongest effects. Many studies were small, so effect estimates are uncertain, but the overall direction is encouraging.</p>

<h3>Putting it together: a worked example</h3>
<p>Imagine a lab report you have avoided for a week. Start by naming the mechanism. You notice dread when you open the file (affect), you are not sure how to structure the discussion section (ambiguity), the grade is two weeks away (distant reward), and your phone is always beside you (environment). Now match tools to each. Write two self-compassionate sentences acknowledging that the report is hard and that avoiding it is a common response. Define done for today as "a bulleted outline of the discussion," and email the teaching assistant one question about structure. Set an interim deadline with a classmate to swap outlines on Thursday. Put your phone in a drawer and open only the report file. Each step is small, and together they address every driver at once. Afterward, note what happened, so that next time you know which mechanism was strongest for you.</p>

<div class="chapter-summary">
<h4>Key Takeaways</h4>
<ul>
<li>Match interventions to mechanisms: affect, ambiguity, distance of reward and environment.</li>
<li>Self-forgiveness and self-compassion predict less later procrastination.</li>
<li>Concrete next actions, tiny starts and if-then plans lower the barrier to starting.</li>
<li>Interim deadlines and temptation bundling bring rewards closer.</li>
<li>Friction against temptations beats relying on willpower.</li>
</ul>
</div>

<div class="reflection-question">
<h4>Write It in Your Journal</h4>
<p>1. For my most-avoided task, which mechanism is strongest: affect, ambiguity, distant reward or environment? Which matching strategy will I try?</p>
<p>2. Write a self-compassionate paragraph to myself about a recent procrastination episode, then note what I will do next.</p>
<p>3. What interim deadlines can I set for a project due more than two weeks away, and who could help keep me to them?</p>
</div>
</div>`,

        GRADUATE: `<div class="lesson-content">
<h2>Designing Your Own Procrastination Intervention</h2>

<p>The intervention literature is more useful when treated as a design toolkit than as a list of tips. Below, strategies are grouped by mechanism, with notes on the strength of the evidence and how to adapt them to long, self-directed work.</p>

<h3>1. Affect regulation: self-compassion, self-forgiveness and acceptance</h3>
<p>Wohl, Pychyl and Bennett (2010) found that self-forgiveness for procrastinating before a first exam predicted reduced procrastination before a subsequent exam, mediated in part by lower negative affect. Sirois (2014) reported that procrastinators show lower trait self-compassion and that self-compassion partly mediates the procrastination-stress link. Breines and Chen (2012) showed experimentally that self-compassion following a mistake increased self-improvement motivation. Together these support a model in which self-criticism increases the aversiveness of re-engaging, while self-compassion reduces it.</p>
<p>Acceptance-based approaches, such as acceptance and commitment therapy, target the same mechanism by teaching people to act in line with values while unpleasant feelings are present, rather than waiting for them to pass. For graduate work, where anxiety about evaluation rarely disappears, this is especially relevant.</p>

<h3>2. Reducing ambiguity</h3>
<p>Long projects stay ambiguous unless deliberately structured. Useful practices include a running "next actions" list written at the end of each work session, explicit criteria for done at the level of sections or analyses, and a decision log that records unresolved choices. Ending a session mid-task with a note on exactly what comes next lowers the cost of restarting.</p>

<h3>3. Lowering the activation threshold</h3>
<p>Time-boxed starts (for example, a 15- to 25-minute block) work because anticipatory aversion is typically greater than experienced aversion. Starting also generates information that resolves some uncertainty. The aim is to make beginning cheap and routine, then let momentum do the rest.</p>

<h3>4. Commitment devices and deadlines</h3>
<p>Ariely and Wertenbroch (2002) showed that people recognize their own present bias and will self-impose deadlines, but that self-chosen deadlines were less effective than evenly spaced external ones. Practical implication: build external structure through writing groups, scheduled meetings with an advisor or peer, or public interim milestones. Implementation intentions (Gollwitzer and Sheeran's 2006 meta-analysis, d around 0.65) can be layered on top by tying each work block to a stable cue.</p>

<h3>5. Environmental design</h3>
<p>Self-control research increasingly suggests that people who appear high in self-control often face fewer temptations, partly because they arrange their environments well. Practical levers: separate devices or user accounts for focused work, site blockers during set hours, a dedicated work location, and pre-staged materials. Temptation bundling (Milkman, Minson and Volpp, 2014) produced gains that decayed, which is a reminder that environmental fixes need periodic refreshing.</p>

<h3>6. Structured programs</h3>
<p>Van Eerde and Klingsieck's (2018) meta-analysis of intervention studies reported an overall medium effect, with cognitive-behavioral interventions among the most effective. Alexander Rozental and colleagues have run randomized trials of internet-delivered CBT for procrastination with reported moderate improvements. Limitations include small samples, reliance on self-report outcomes, and short follow-ups.</p>

<h3>When it is more than everyday procrastination</h3>
<p>Persistent difficulty starting and finishing tasks across many areas of life can be a feature of attention-deficit/hyperactivity disorder, depression or anxiety disorders. In those cases, the strategies in this lesson can still help, but they are not a substitute for assessment and care from a qualified clinician. Signs worth taking seriously include long-standing patterns that began in childhood, major impairment across settings, low mood or loss of interest that lasts for weeks, and avoidance driven by intense fear. Seeking help is an informed choice, not an admission of weakness, and many universities offer free counseling and disability services.</p>

<h3>Perfectionism, revisited</h3>
<p>Even though overall perfectionism relates weakly to procrastination, perfectionistic concerns (fear of mistakes, doubts about actions, worry about others' judgment) can make high-stakes tasks intensely aversive. For people with this profile, lowering the stakes of a first draft is often the most effective lever. Labeling drafts as "zero drafts," agreeing with a reader to give feedback only on structure, and setting a fixed time limit for a first pass all reduce self-evaluative threat.</p>

<h3>Building a personal protocol</h3>
<ol>
<li><strong>Baseline.</strong> For one week, log start times, intended versus actual work blocks, and the feeling present when you delayed.</li>
<li><strong>Diagnose.</strong> Classify episodes by mechanism: affect, ambiguity, distant reward, environment.</li>
<li><strong>Intervene.</strong> Choose one or two matching strategies, not ten.</li>
<li><strong>Evaluate.</strong> After two to three weeks, compare against baseline using a behavioral measure such as blocks started on time.</li>
</ol>

<div class="chapter-summary">
<h4>Key Takeaways</h4>
<ul>
<li>Self-compassion and acceptance reduce the affective cost of re-engaging with aversive work.</li>
<li>Next-action notes, done criteria and decision logs reduce ambiguity in long projects.</li>
<li>External, spaced commitments outperform self-imposed single deadlines.</li>
<li>Environmental design is a reliable lever but needs maintenance.</li>
<li>CBT-based programs show the strongest, though still uncertain, effects.</li>
</ul>
</div>

<div class="reflection-question">
<h4>Write It in Your Journal</h4>
<p>1. Draft my personal protocol: what will I log at baseline, which mechanisms do I expect, and which two strategies will I test?</p>
<p>2. What external structure (peer, group, advisor meeting) could I add to my next milestone?</p>
<p>3. What does my self-talk sound like after a lost work day, and how would I rewrite it in a self-compassionate but honest way?</p>
</div>
</div>`,

        PHD: `<div class="lesson-content">
<h2>Interventions: Mechanisms, Effect Sizes and Single-Case Design</h2>

<p>This lesson evaluates intervention evidence through a methodological lens and then applies it to designing a rigorous single-case study of your own procrastination.</p>

<h3>Affect-focused interventions</h3>
<p>The self-forgiveness finding of Wohl, Pychyl and Bennett (2010) is frequently cited as evidence that self-compassion reduces procrastination. It is a prospective correlational study in a modest student sample, with mediation through negative affect. That design supports temporal ordering but not causal inference. Sirois (2014) adds cross-sectional data across several samples linking low self-compassion to procrastination and stress. Experimental evidence for the broader claim that self-compassion increases improvement motivation comes from Breines and Chen (2012), whose manipulation used short writing tasks with undergraduates. A reasonable synthesis: the evidence is consistent and mechanistically coherent but would benefit from preregistered randomized trials of self-compassion training with behavioral procrastination outcomes.</p>
<p>Acceptance and commitment approaches and mindfulness training target the coupling between aversive affect and avoidance. Some trials report reductions in procrastination, though outcome measures are mostly self-report, and active-control comparisons are rare.</p>

<h3>Cognitive-behavioral programs</h3>
<p>Van Eerde and Klingsieck's (2018) meta-analysis found that interventions overall reduced procrastination with a medium effect, with CBT among the most effective approaches. Heterogeneity was substantial, many studies lacked randomization or adequate controls, and publication bias could not be excluded. Internet-delivered CBT trials, such as those by Rozental and colleagues, improve on this with randomization and larger samples, yet effects on objective performance remain less established than effects on self-reported procrastination.</p>

<h3>Structure and commitment</h3>
<p>Implementation intentions have one of the stronger evidence bases in self-regulation (Gollwitzer and Sheeran's 2006 meta-analysis of 94 studies, d around 0.65), though some later analyses suggest effects are smaller in field settings and that publication bias may have inflated early estimates. Ariely and Wertenbroch (2002) showed both that people are sophisticated about their own present bias and that self-set deadlines are suboptimal, which aligns with models of partially naive present-biased agents in behavioral economics. Commitment devices with real stakes can be effective, though uptake is often low and some people commit to unrealistic targets.</p>

<h3>Environment and situational self-control</h3>
<p>A growing view holds that much successful self-control is situational: avoiding or modifying temptations before they arise rather than resisting them in the moment. Studies of trait self-control have found that people high in this trait report fewer temptations and rely more on habits. For procrastination, this argues for interventions that modify choice architecture, such as device separation, scheduled blocking and pre-staged materials. Temptation bundling (Milkman, Minson and Volpp, 2014) produced effects that decayed after the intervention ended, highlighting durability as an open problem.</p>

<h3>Open questions</h3>
<ul>
<li>Do affect-focused interventions change behavior directly, or mainly improve well-being while behavior changes less?</li>
<li>Which components of multi-component CBT programs carry the effect?</li>
<li>How durable are improvements beyond a few months?</li>
<li>Do mechanisms differ between chronic procrastination linked to conditions such as ADHD or depression and everyday procrastination? Clinical assessment matters for the former.</li>
</ul>

<h3>Designing a single-case experiment</h3>
<p>An ABAB or multiple-baseline design lets you evaluate one strategy on yourself with more rigor than casual trial and error.</p>
<ol>
<li><strong>Operationalize.</strong> Choose a behavioral outcome, such as minutes between a scheduled start and actual start, or proportion of planned blocks begun within five minutes.</li>
<li><strong>Baseline (A).</strong> Record for 7 to 10 workdays.</li>
<li><strong>Intervention (B).</strong> Introduce one strategy, such as a written self-compassionate reframe before each block, or device separation.</li>
<li><strong>Withdrawal or staggered introduction.</strong> Return to baseline or introduce the strategy across different task types at different times.</li>
<li><strong>Analyze.</strong> Plot the data, inspect level and trend changes, and note confounds such as deadline proximity.</li>
</ol>

<h3>Threats to validity in self-experiments</h3>
<p>Personal experiments are vulnerable to the same problems as clinical ones. People often start an intervention when procrastination is at its worst, so improvement may partly reflect regression to the mean. Expectancy effects are hard to blind. Deadline proximity, workload and sleep vary week to week and can mimic or mask an effect. Self-reported outcomes drift as your standards change. Mitigations include committing to the outcome measure and analysis in advance, recording covariates such as hours slept and days to the nearest deadline, and preferring behavioral timestamps (file modification times, calendar logs) over end-of-day ratings. The goal is not publishable certainty but a more honest answer than intuition alone provides.</p>

<div class="chapter-summary">
<h4>Key Takeaways</h4>
<ul>
<li>Self-compassion findings are consistent but mostly correlational; randomized behavioral trials are needed.</li>
<li>CBT programs show medium average effects with high heterogeneity and possible publication bias.</li>
<li>Implementation intention effects are real but likely smaller than early estimates.</li>
<li>Situational self-control and choice architecture are promising, with durability unresolved.</li>
<li>Single-case designs bring rigor to personal experimentation.</li>
</ul>
</div>

<div class="reflection-question">
<h4>Write It in Your Journal</h4>
<p>1. Write my single-case design: outcome measure, baseline length, intervention, and how I will handle deadline proximity as a confound.</p>
<p>2. Which open question in this literature could my own field's methods help answer?</p>
<p>3. What would convince me that a strategy I like does not actually work for me?</p>
</div>
</div>`
      }
    }
  ],
  activities: [],
  game: {
    id: 'procrastination-game',
    type: 'matching',
    title: 'Unstuck Match',
    description: 'Match each reason we put things off to the strategy that helps with it.',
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
    id: 'procrastination-quiz',
    passingScore: 75,
    questions: [
      {
        id: 'proc-q1',
        question: {
          ELEMENTARY: 'Why do we usually put things off?',
          MIDDLE_SCHOOL: 'What do researchers say procrastination is mostly about?',
          HIGH_SCHOOL: 'What does "short-term mood repair" mean in procrastination research?',
          UNDERGRADUATE: 'Which finding best supports the idea that procrastination is a mood-repair strategy?',
          GRADUATE: 'In the mood-freezing experiment by Tice and colleagues (2001), what happened when participants believed their mood could not change?',
          PHD: 'What is the main inferential strength of the mood-freezing paradigm for the mood-repair account?'
        },
        options: {
          ELEMENTARY: ['Because we are lazy', 'Because the job gives us a yucky feeling', 'Because we do not care', 'Because jobs are always fun'],
          MIDDLE_SCHOOL: ['Being lazy', 'Not being smart enough', 'Escaping an uncomfortable feeling right now', 'Having too much free time'],
          HIGH_SCHOOL: ['Fixing a bad mood now by avoiding the task, at a cost later', 'Taking a nap to feel better', 'Finishing tasks early to feel proud', 'Asking a friend to do the task'],
          UNDERGRADUATE: ['Procrastinators score low on intelligence tests', 'Upset people delayed only when they believed delay could improve their mood', 'Perfectionism was the strongest predictor', 'Procrastinators always finish late'],
          GRADUATE: ['They delayed even more', 'The extra delay disappeared', 'They stopped attending the study', 'They practiced less but scored higher'],
          PHD: ['It uses a large representative sample', 'It manipulates the expected mood benefit of delay, isolating its instrumental role', 'It measures procrastination with brain imaging', 'It has been replicated in dozens of preregistered studies']
        },
        correctIndex: 1,
        explanation: {
          ELEMENTARY: 'We usually say "later" because the job feels boring, too big or confusing. It is about a feeling, not about being lazy.',
          MIDDLE_SCHOOL: 'Researchers found that procrastination is mostly a way to escape a bad feeling now. Being lazy is not the main reason.',
          HIGH_SCHOOL: 'Mood repair means escaping the bad feeling a task gives you right now, and handing the cost to your future self.',
          UNDERGRADUATE: 'When people were told their mood was frozen, the extra delay went away. This suggests delay is a tactic to feel better.',
          GRADUATE: 'When delay could not repair mood, distressed participants no longer delayed more than others.',
          PHD: 'By changing whether delay could repair mood, the design isolates the instrumental function of delay, though modern replications are limited.'
        }
      },
      {
        id: 'proc-q2',
        question: {
          ELEMENTARY: 'Which is a tiny first step?',
          MIDDLE_SCHOOL: 'Which is the best way to make a task easier to start?',
          HIGH_SCHOOL: 'Why do unclear tasks get put off more often?',
          UNDERGRADUATE: 'Which task features did Blunt and Pychyl link to procrastination?',
          GRADUATE: 'Which practice most directly reduces ambiguity in a long project?',
          PHD: 'Which statement about perfectionism and procrastination fits the evidence best?'
        },
        options: {
          ELEMENTARY: ['Clean the whole house', 'Pick up five toys', 'Do everything at once', 'Wait until tomorrow'],
          MIDDLE_SCHOOL: ['Make the first step very small and clear', 'Wait until you feel like it', 'Do the hardest part first, all at once', 'Tell yourself you are lazy'],
          HIGH_SCHOOL: ['They are always easy', 'Not knowing the next step is itself an uncomfortable feeling', 'Teachers give them less credit', 'They take less time'],
          UNDERGRADUATE: ['Short, fun and clear', 'Boring, frustrating, ambiguous, unstructured and low in meaning', 'Group tasks only', 'Tasks with immediate rewards'],
          GRADUATE: ['Working longer hours', 'Writing the next action and done criteria at the end of each session', 'Switching projects often', 'Waiting for inspiration'],
          PHD: ['Overall perfectionism is the strongest predictor', 'Overall relations are weak; perfectionistic concerns may relate more than strivings', 'Perfectionism always protects against procrastination', 'It has never been studied']
        },
        correctIndex: 1,
        explanation: {
          ELEMENTARY: 'Picking up five toys is small and easy to start. Once you start, it often feels easier to keep going.',
          MIDDLE_SCHOOL: 'A small, clear first step lowers the uncomfortable feeling and gets you moving.',
          HIGH_SCHOOL: 'When we do not know what to do first, uncertainty feels unpleasant, and we back away from it.',
          UNDERGRADUATE: 'Those features make tasks aversive, and aversive tasks are the ones people delay most.',
          GRADUATE: 'Next-action notes and done criteria turn a foggy project into clear steps, which lowers the cost of restarting.',
          PHD: 'Steel found little overall link with perfectionism; later work separates fear of mistakes from high standards.'
        }
      },
      {
        id: 'proc-q3',
        question: {
          ELEMENTARY: 'You put off a job. What is a kind thing to say to yourself?',
          MIDDLE_SCHOOL: 'What did researchers find about students who forgave themselves for procrastinating?',
          HIGH_SCHOOL: 'How does self-compassion relate to procrastination?',
          UNDERGRADUATE: 'Why might self-compassion reduce procrastination, according to the mood-repair account?',
          GRADUATE: 'Which describes the design of Wohl, Pychyl and Bennett (2010)?',
          PHD: 'What is the most accurate summary of the evidence that self-compassion reduces procrastination?'
        },
        options: {
          ELEMENTARY: ['I am so bad at this', 'Lots of people put things off. I can start now', 'I will never do it', 'Someone else should do it'],
          MIDDLE_SCHOOL: ['They procrastinated more', 'Nothing changed', 'They procrastinated less on the next exam', 'They dropped the class'],
          HIGH_SCHOOL: ['It makes people lazier', 'It is linked to less procrastination', 'It has no link at all', 'It only helps adults'],
          UNDERGRADUATE: ['It lowers standards', 'It reduces the negative feeling that avoidance would relieve', 'It increases fear of failure', 'It removes all deadlines'],
          GRADUATE: ['A brain imaging study', 'A prospective study across two midterms', 'A large national survey', 'A randomized drug trial'],
          PHD: ['Proven by many large randomized trials', 'Consistent and coherent, but mostly correlational with small student samples', 'Contradicted by most studies', 'Based only on case reports']
        },
        correctIndex: 2,
        explanation: {
          ELEMENTARY: 'Kind words make the yucky feeling smaller, which makes it easier to start.',
          MIDDLE_SCHOOL: 'Students who forgave themselves after the first exam put things off less before the second one.',
          HIGH_SCHOOL: 'People who are kinder to themselves tend to procrastinate less, and self-forgiveness predicted less later procrastination.',
          UNDERGRADUATE: 'If avoidance works by relieving bad feelings, lowering those feelings in a kinder way removes part of the reason to avoid.',
          GRADUATE: 'The study followed students from one midterm to the next, linking self-forgiveness to less later procrastination.',
          PHD: 'The findings agree with each other, but stronger randomized trials with behavioral outcomes are still needed.'
        }
      },
      {
        id: 'proc-q4',
        question: {
          ELEMENTARY: 'A game is right next to you while you do homework. What could help?',
          MIDDLE_SCHOOL: 'What does adding "friction" to a distraction mean?',
          HIGH_SCHOOL: 'Which statement about brain chemicals and procrastination is accurate?',
          UNDERGRADUATE: 'What did Ariely and Wertenbroch (2002) find about deadlines?',
          GRADUATE: 'What did Milkman and colleagues find about temptation bundling?',
          PHD: 'Which is the most defensible claim about the neuroscience of delayed reward?'
        },
        options: {
          ELEMENTARY: ['Play the game first for a long time', 'Put the game in another room until your tiny step is done', 'Hold the game while you work', 'Skip the homework'],
          MIDDLE_SCHOOL: ['Making it a little harder to reach', 'Using it more often', 'Rubbing your hands together', 'Asking for more screen time'],
          HIGH_SCHOOL: ['Dopamine alone causes procrastination', 'Many brain systems work together; no single chemical explains it', 'The brain has no role in it', 'Procrastination is a vitamin problem'],
          UNDERGRADUATE: ['Deadlines never help', 'Self-set deadlines helped, but evenly spaced external deadlines worked best', 'One final deadline worked best', 'People ignore deadlines entirely'],
          GRADUATE: ['It had no effect', 'It increased gym visits, but the effect faded over time', 'It made people quit the gym', 'It worked only with money rewards'],
          PHD: ['A single dopamine deficit causes procrastination', 'One brain region alone decides all choices', 'Delayed rewards are represented as less valuable, but whether one or two systems do this is debated', 'Imaging has shown procrastination is untreatable']
        },
        correctIndex: 1,
        explanation: {
          ELEMENTARY: 'Moving the game away makes it easier to focus on your tiny step.',
          MIDDLE_SCHOOL: 'Friction means making something a bit harder to do, like putting your phone in another room.',
          HIGH_SCHOOL: 'Dopamine is involved in reward and effort, but many systems work together. No single chemical causes procrastination.',
          UNDERGRADUATE: 'Self-imposed deadlines helped, but evenly spaced deadlines set by the instructor helped most.',
          GRADUATE: 'Pairing an audiobook with the gym increased visits at first, and the effect faded, so it needs maintenance.',
          PHD: 'Studies agree delayed rewards are discounted, while the single-system versus dual-system debate continues.'
        }
      }
    ]
  },
  externalResources: [
    { title: 'APA Speaking of Psychology: Why We Procrastinate and What to Do About It, with Fuschia Sirois', url: 'https://www.apa.org/news/podcasts/speaking-of-psychology/procrastinate', type: 'article' },
    { title: 'Carleton University: Procrastination Problem? Tim Pychyl Knows Why', url: 'https://carleton.ca/news/story/procrastination-problem-tim-pychyl/', type: 'article' },
    { title: 'Greater Good Science Center (UC Berkeley): The Five Myths of Self-Compassion', url: 'https://greatergood.berkeley.edu/article/item/the_five_myths_of_self_compassion', type: 'article' }
  ]
}
