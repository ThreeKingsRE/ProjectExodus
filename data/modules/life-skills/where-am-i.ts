// Life Skills: Where Am I? Honest Reflection and a Three-Month Plan
import type { Module } from '@/types/modules'

export const whereAmI: Module = {
  id: 'life-skills-where-am-i',
  slug: 'where-am-i',
  title: 'Where Am I? Honest Reflection and a Three-Month Plan',
  description: {
    ELEMENTARY: 'Look at where you are now, picture where you want to go, and choose one small step to start.',
    MIDDLE_SCHOOL: 'Take an honest, kind look at your days, then build a simple three-month plan with check-ins.',
    HIGH_SCHOOL: 'Reflect honestly on your life right now and turn it into a three-month plan backed by habit and goal research.',
    UNDERGRADUATE: 'Use reflective journaling, goal-setting theory and implementation intentions to audit your life and plan the next 90 days.',
    GRADUATE: 'Apply the evidence on goals, habits, self-monitoring and self-compassion to a structured personal review and quarterly plan.',
    PHD: 'Examine the research behind reflection and behavior change, its effect sizes and limits, and design a rigorous personal quarter.'
  },
  topic: 'life-skills',
  category: 'SELF-REFLECTION',
  classroom: 'practical-skills',
  icon: 'NotebookPen',
  color: 'terra',
  duration: { ELEMENTARY: 25, MIDDLE_SCHOOL: 35, HIGH_SCHOOL: 45, UNDERGRADUATE: 60, GRADUATE: 75, PHD: 90 },
  isMasterclass: false,
  lessons: [
    {
      id: 'where-am-i-lesson-1',
      title: 'An Honest Look: Where You Are, Where You Want to Be, and How You Got Here',
      order: 1,
      duration: 20,
      content: {
        ELEMENTARY: `<div class="lesson-content">
<h2>You Are Here</h2>

<p>Have you ever seen a big map at a park? It often has a little dot that says "You are here." That dot helps you find your way. Before you can walk to the pond or the playground, you need to know where you are standing.</p>

<p>Your life has a "You are here" dot too. In this lesson you will find it.</p>

<div class="image-placeholder" data-caption="A park map with a dot that says You are here">
[Image: A friendly park map with a small dot labeled You are here and paths leading to a pond, a garden and a playground]
</div>

<h3>Step 1: Where am I now?</h3>
<p>Think about your days. Be honest and be kind, like you would be with a friend.</p>
<ul>
<li><strong>My days:</strong> What do I do most days? What do I like? What feels hard?</li>
<li><strong>My feelings:</strong> Do I feel happy, tired, worried or calm most of the time?</li>
<li><strong>My body:</strong> Am I getting enough sleep, water, outside time and movement?</li>
<li><strong>Things I keep putting off:</strong> Is there something I keep saying "later" to?</li>
</ul>

<h3>Step 2: Where do I want to go?</h3>
<p>Close your eyes and picture yourself a little older. What are you doing? How do you treat people? What are you good at? That picture is like the pond on the map. It is where you are walking to.</p>

<h3>Step 3: What helped, and what got in the way?</h3>
<p>Think about a time something went well. What helped? Now think about a time something did not go the way you hoped. What got in the way? This is not about being in trouble. It is about being a good detective of your own life.</p>

<div class="fun-fact">
<h4>Did You Know?</h4>
<p>Scientists who study learning have found that people often learn more when they stop and think about what happened, not only when they practice more.</p>
</div>

<div class="key-concept">
<h4>Remember</h4>
<p>Knowing where you are is the first step to getting where you want to go. Being honest and kind with yourself makes the next step easier.</p>
</div>

<div class="reflection-question">
<h4>In My Journal</h4>
<p>1. Where am I now? Write or draw three things about my days, my feelings and my body.</p>
<p>2. Where do I want to go? Draw or write what I hope I will be like when I am a little older.</p>
<p>3. What is one thing that helped me this week, and one thing that got in the way?</p>
</div>
</div>`,

        MIDDLE_SCHOOL: `<div class="lesson-content">
<h2>Where Am I, Really?</h2>

<p>Picture a hiker with a phone map. The blue dot shows where they are, and the pin shows where they want to be. The phone can only draw a route because it knows both points. If the blue dot is wrong, every direction after it is wrong too.</p>

<p>Planning your own life works the same way. You need an honest blue dot (where you are now) and a clear pin (where you want to be). This lesson helps you find both, and then look back at the path that got you here.</p>

<h3>Part 1: Where am I now?</h3>
<p>Answer these as honestly as you can. Nobody else has to see your answers.</p>
<ul>
<li><strong>Daily life:</strong> What does a normal school day look like from wake-up to bedtime? Where does my free time go?</li>
<li><strong>Money:</strong> Do I get any money, like an allowance or gifts? Do I know where it goes? Do I save any of it?</li>
<li><strong>Feelings:</strong> How do I feel most days? What makes me feel good? What brings me down?</li>
<li><strong>Health:</strong> How much sleep do I get? Do I move my body, drink water and eat real meals?</li>
<li><strong>Putting things off:</strong> What have I been avoiding? Homework, a hard talk, cleaning, practicing something?</li>
</ul>

<div class="fun-fact">
<h4>Did You Know?</h4>
<p>Putting things off is usually not about being lazy. Researchers who study procrastination have found it is mostly about avoiding a feeling, like boredom, worry or not knowing where to start. Once you notice the feeling, the task often gets easier to begin.</p>
</div>

<h3>Part 2: Where do I want to be?</h3>
<p>Now picture yourself one year from now. Try to make the picture clear. Instead of "better at school," try "turning in my work on time and understanding math enough to help a friend." Instead of "healthier," try "sleeping by 10 and playing outside after school." A clear picture is easier to walk toward.</p>

<h3>Part 3: What happened along the way?</h3>
<p>Look back at the last few months. What choices did I make? Do I notice patterns, like always starting homework late or feeling grumpy after staying up? This is not about blaming yourself or anyone else. It is about owning your part so you can change it. You can only steer the parts of the path that are yours.</p>

<div class="activity-box">
<h4>Try This: The Two Columns</h4>
<p>Draw a line down a page. On the left, write "What helped me." On the right, write "What got in the way." Fill in at least three things on each side from the last month.</p>
</div>

<div class="key-concept">
<h4>Key Idea</h4>
<p>An honest starting point plus a clear picture of where you want to go gives you a route. Looking at your past choices with kindness, not blame, shows you which parts of the route you can change.</p>
</div>

<div class="reflection-question">
<h4>Write It in Your Journal</h4>
<p>1. Where am I now? Write two or three honest sentences each about my daily life, my feelings and my health.</p>
<p>2. Where do I want to be one year from now? Describe it as clearly as I can.</p>
<p>3. What is one pattern I noticed in my choices, and what helped or got in the way?</p>
</div>
</div>`,

        HIGH_SCHOOL: `<div class="lesson-content">
<h2>An Honest Look in the Mirror</h2>

<p>Most people spend more time planning a weekend than looking at where their life is heading. That is not a character flaw. Reflection is uncomfortable, and nobody teaches it as a skill. But it is a skill, and like any skill it gets easier with practice.</p>

<p>This lesson walks through three questions: Where am I now? Where do I want to be? What happened along the way? Answer them in writing. Research on reflective and expressive writing suggests that putting thoughts into words helps people organize experiences and notice patterns they miss when thoughts just loop in their heads.</p>

<h3>Question 1: Where am I now?</h3>
<p>Go area by area. Be specific and factual, the way a good journalist would describe a scene.</p>
<ul>
<li><strong>Daily life:</strong> What time do I actually wake up and go to sleep? How many hours go to school, work, phone, friends, family, rest?</li>
<li><strong>Money:</strong> Where does my money come from (job, allowance, gifts)? Where does it go? Do I save any? Do I owe anyone?</li>
<li><strong>Feelings:</strong> What emotions show up most often? When do I feel most like myself?</li>
<li><strong>Health:</strong> Sleep, food, movement, stress. Teenagers generally need 8 to 10 hours of sleep a night. How close am I?</li>
<li><strong>What I am putting off:</strong> List the things I keep pushing to "tomorrow."</li>
</ul>

<div class="fun-fact">
<h4>Myth Check: Procrastination</h4>
<p>Procrastination is often called laziness. Research by psychologists such as Fuschia Sirois and Timothy Pychyl points to something else: it is mostly a way of escaping a bad feeling right now (boredom, anxiety, self-doubt) at the cost of your future self. That is useful news, because feelings can be managed. Breaking a task into a tiny first step, or naming the feeling, often gets you moving.</p>
</div>

<h3>Question 2: Where do I want to be?</h3>
<p>Write a clear picture of the life and the person you are working toward. Two kinds of detail help:</p>
<ul>
<li><strong>What your days look like:</strong> where you live, what you do, how you spend your mornings.</li>
<li><strong>Who you are:</strong> how you treat people, what you are known for, what you stand for.</li>
</ul>
<p>Research on goals (self-determination theory, from Edward Deci and Richard Ryan) suggests that goals you choose because they matter to you tend to last longer than goals chosen to impress others or avoid guilt. So ask: is this picture mine?</p>

<h3>Question 3: What happened along the way?</h3>
<p>Look at the gap between where you are and where you want to be. Then trace how you got here. Which decisions moved you forward? Which patterns pulled you back? Some things were outside your control, like family situations or money. Name those honestly too. Then focus on the choices that were yours.</p>
<p>The goal is ownership, not blame. Blame says "I am a bad person." Ownership says "I made this choice, I see what it led to, and I can choose differently." Studies on self-compassion by Juliana Breines and Serena Chen found that people who looked at their mistakes with kindness were more motivated to improve, not less.</p>

<div class="activity-box">
<h4>Try This: The Gap Map</h4>
<p>Make three columns: Now, Want, and What Happened. For each life area (daily life, money, feelings, health, putting off), fill in one line across all three columns.</p>
</div>

<div class="chapter-summary">
<h4>Key Takeaways</h4>
<ul>
<li>Write your reflection down; it helps you see patterns.</li>
<li>Describe where you are with facts, not judgments.</li>
<li>Make your future picture specific and truly your own.</li>
<li>Own your choices without blaming yourself or others. Kindness toward yourself supports change.</li>
</ul>
</div>

<div class="reflection-question">
<h4>Write It in Your Journal</h4>
<p>1. Where am I right now in daily life, money, feelings and health? What am I putting off?</p>
<p>2. Describe the life and the person I am working toward in as much detail as I can.</p>
<p>3. What decisions and patterns got me here? Which ones are mine to change?</p>
</div>
</div>`,

        UNDERGRADUATE: `<div class="lesson-content">
<h2>The Personal Audit: Present State, Desired State and the Path Between</h2>

<p>College is often the first time your days are mostly your own to design. That freedom is real, and so is the drift that can come with it. A personal audit is a structured way to stop, look honestly at where you are, and decide where you are going. It borrows from a simple idea used in design and management: define the current state, define the desired state, and study the gap.</p>

<h3>Why write it down</h3>
<p>Reflection works better on paper than in your head. James Pennebaker's expressive writing studies, starting in the 1980s, found that writing about meaningful experiences was linked to modest benefits in mood and health for many people. Later meta-analyses show the average effect is small and varies a lot from person to person, so treat journaling as a useful tool, not a cure. In work settings, a field experiment by Giada Di Stefano, Francesca Gino, Gary Pisano and Bradley Staats found that trainees who spent time at the end of the day writing about what they had learned did better on later assessments than those who spent that time practicing. Reflection turns experience into learning.</p>

<h3>Part 1: Current state</h3>
<p>Audit each area with numbers where you can. Numbers keep you honest.</p>
<ul>
<li><strong>Daily life:</strong> Track one ordinary week. When do you wake, sleep, study, work, scroll, socialize? Your screen-time report is useful data, not an accusation.</li>
<li><strong>Money:</strong> Monthly income (work, aid, family), fixed costs (rent, phone, transit), flexible spending (food out, subscriptions), savings, and any debt including credit card balances and student loans. You do not need to fix anything yet; just see it.</li>
<li><strong>Feelings:</strong> What moods dominate? When do you feel energized versus drained? If you notice persistent low mood, hopelessness or anxiety that interferes with daily life, your campus counseling center is a good place to talk it through.</li>
<li><strong>Health:</strong> Sleep (adults generally need at least 7 hours), food, movement, substances, medical or dental care you have been delaying.</li>
<li><strong>Avoidance list:</strong> Emails unanswered, forms unfiled, conversations not had, projects not started.</li>
</ul>

<div class="fun-fact">
<h4>Myth Check: "I procrastinate because I am lazy"</h4>
<p>Fuschia Sirois and Timothy Pychyl describe procrastination as giving priority to short-term mood repair: you escape the discomfort of a task now and hand the cost to your future self. It is an emotion-regulation problem more than a time-management or character problem. Strategies that target the feeling (shrinking the first step, self-compassion after a slip, pairing the task with something pleasant) tend to work better than self-criticism.</p>
</div>

<h3>Part 2: Desired state</h3>
<p>Write a short, vivid description of a typical day three to five years from now, and a paragraph about the person you want to be. Then test it. Kennon Sheldon and Andrew Elliot's work on self-concordant goals shows that goals pursued for personal interest and values receive more sustained effort and produce more well-being when attained than goals pursued for external pressure or guilt. If a part of your picture is really someone else's expectation, notice that. You can still choose it, but choose it on purpose.</p>

<h3>Part 3: What happened along the way</h3>
<p>Now look at the gap and work backward. List three to five key decisions from the last year or two and what they led to. Then look for patterns, which are more useful than single events: "I take on too many commitments in September and drop them in November," or "I study only the night before."</p>
<p>Separate three kinds of causes: your choices, other people's choices, and circumstances (health, money, family, systems). Owning your part does not mean pretending the other two do not exist. It means putting your energy where you have control.</p>
<p>Tone matters. Kristin Neff defines self-compassion as self-kindness, a sense of common humanity (everyone struggles) and mindful awareness of what you feel without exaggerating it. Breines and Chen (2012) found that students prompted to view a personal weakness or mistake self-compassionately were more motivated to improve and studied longer after a setback than those prompted to boost self-esteem. Harsh self-talk feels like accountability, but it tends to feed avoidance.</p>

<div class="activity-box">
<h4>Exercise: The One-Week Time and Money Log</h4>
<p>For seven days, log your time in rough 1-hour blocks and every purchase. At the end, total each category. Compare what you see with what you guessed before starting. The gap between your guess and the log is itself useful information.</p>
</div>

<div class="chapter-summary">
<h4>Key Takeaways</h4>
<ul>
<li>Audit the present with data: time, money, mood, health and avoidance.</li>
<li>Describe a desired state that is vivid and self-concordant.</li>
<li>Look for patterns in your decisions, and separate choices from circumstances.</li>
<li>Self-compassion supports improvement; self-criticism tends to feed avoidance.</li>
<li>Optional further reading: The War of Art (Pressfield), for one writer's take on resistance and creative work.</li>
</ul>
</div>

<div class="reflection-question">
<h4>Write It in Your Journal</h4>
<p>1. What did my audit show about my time, money, feelings, health and the things I avoid? What surprised me?</p>
<p>2. Describe a typical day and the person I want to be in a few years. Which parts are truly mine?</p>
<p>3. What two or three patterns in my decisions explain most of the gap, and what part of each is mine to own?</p>
</div>
</div>`,

        GRADUATE: `<div class="lesson-content">
<h2>Structured Self-Review: Evidence, Method and Honest Attribution</h2>

<p>Graduate and professional life rewards output and rarely schedules time to look up. A structured self-review is a deliberate pause to model your own situation the way you would model any system: establish the current state, specify the target state, and explain the trajectory. This lesson covers the method and the evidence behind each step.</p>

<h3>1. Establishing the current state</h3>
<p>Self-report is noisy. People routinely misestimate how they spend time, how much they spend, and how they feel on average, partly because memory overweights peaks and recent events. So combine retrospective reflection with a short period of real-time logging.</p>
<ul>
<li><strong>Time:</strong> a one- or two-week log in 30- or 60-minute blocks, coded by category (deep work, shallow work, care, rest, commuting, media).</li>
<li><strong>Money:</strong> monthly net income, fixed and variable expenses, emergency savings, and all debt with interest rates. Education only, not advice: high-interest consumer debt generally grows faster than most people expect, so knowing the rates matters.</li>
<li><strong>Affect:</strong> brief daily mood ratings. Experience-sampling research (pioneered by Mihaly Csikszentmihalyi and colleagues) shows that in-the-moment reports often differ from what people later remember.</li>
<li><strong>Health:</strong> sleep, activity, nutrition, substance use, deferred care. Persistent sleep loss affects attention, mood and judgment.</li>
<li><strong>Avoidance inventory:</strong> list tasks you have postponed for more than two weeks and the feeling each one brings up.</li>
</ul>

<h3>2. Specifying the desired state</h3>
<p>Write a description of the life you are working toward at a concrete level: daily rhythms, work, relationships, health, finances, contribution. Then evaluate it against two lines of research.</p>
<p><strong>Self-concordance.</strong> Sheldon and Elliot (1999) showed that goals that express personal interests and values attract more sustained effort and yield greater well-being when achieved. Sheldon and Houser-Marko (2001) found that attaining self-concordant goals led to further gains, a kind of upward spiral.</p>
<p><strong>Mental contrasting.</strong> Gabriele Oettingen's research shows that positive fantasies alone can lower effort; the mind partly experiences the reward in advance. Contrasting the desired future with the most important obstacle in the present increases commitment when the goal is feasible and helps people let go when it is not. Her WOOP sequence (Wish, Outcome, Obstacle, Plan) turns this into a short routine, which the next lesson builds on.</p>

<h3>3. Explaining the trajectory without blame</h3>
<p>Map the key decision points of the last one to three years and the patterns that connect them. Attribution theory (Bernard Weiner and others) distinguishes causes by locus (me or outside me), stability (fixed or changeable) and controllability. Explanations that are internal but changeable and controllable ("I did not ask for help early") tend to support motivation; explanations that are internal and fixed ("I am bad at this") tend to undermine it.</p>
<p>Also separate decisions from outcomes. A reasonable choice can turn out badly because of chance, and a poor choice can work out by luck. Judge a decision by what you knew and could reasonably have found out at the time. Annie Duke's popular book Thinking in Bets is optional further reading on this distinction.</p>
<p>Finally, self-compassion is not leniency. Neff's three components (self-kindness, common humanity, mindfulness) describe a stance that keeps mistakes in view without catastrophizing them. Breines and Chen (2012, Personality and Social Psychology Bulletin) found across four experiments that self-compassion after a failure or transgression increased motivation to make amends, avoid repeating the mistake and study harder for a retest.</p>

<div class="fun-fact">
<h4>Myth Check: Procrastination and willpower</h4>
<p>Two popular ideas deserve caution. First, procrastination is better understood as short-term mood regulation (Sirois and Pychyl, 2013) than as laziness. Second, the idea that willpower is a fuel tank that runs down with use ("ego depletion") did not hold up in a large multi-lab replication (Hagger and colleagues, 2016). Designing your environment and planning for obstacles tends to beat trying to summon more willpower.</p>
</div>

<div class="activity-box">
<h4>Exercise: Decision Ledger</h4>
<p>List five consequential decisions from the past two years. For each, record: what you knew then, what you chose, what happened, how much was choice versus chance, and what you would repeat or change. Look for the pattern across all five.</p>
</div>

<div class="chapter-summary">
<h4>Key Takeaways</h4>
<ul>
<li>Pair memory with short real-time logs; both are biased in different ways.</li>
<li>Test your desired state for self-concordance and contrast it with present obstacles.</li>
<li>Use changeable, controllable attributions and judge decisions separately from outcomes.</li>
<li>Self-compassion supports accountability and repair.</li>
</ul>
</div>

<div class="reflection-question">
<h4>Write It in Your Journal</h4>
<p>1. What does my current-state data show in time, money, mood, health and avoidance, and where did it differ from my memory?</p>
<p>2. What is the life I am working toward, and what is the single biggest present obstacle to it?</p>
<p>3. Looking at my decision ledger, which pattern matters most, and how would I describe it in changeable, controllable terms?</p>
</div>
</div>`,

        PHD: `<div class="lesson-content">
<h2>Reflection as Method: What the Evidence Supports and Where It Is Thin</h2>

<p>Researchers are trained to be skeptical of other people's claims and are often less rigorous about their own lives. This lesson treats personal reflection as a measurement and inference problem: how to estimate your current state with known biases, specify a target state that will sustain effort, and explain your trajectory with defensible causal reasoning. Along the way it reviews the literature, including effect sizes and open questions.</p>

<h3>Measuring the current state</h3>
<p>Retrospective self-report is vulnerable to recall bias, peak and end effects, and mood-congruent memory. Experience sampling and day reconstruction methods (Kahneman, Krueger and colleagues, 2004) were developed in part because global evaluations diverge from momentary experience. For a personal audit, the practical implication is a mixed-method design: a structured narrative reflection plus one to two weeks of time, spending and mood logging. Expect reactivity; the act of monitoring changes behavior, which is a bias for measurement and a benefit for change.</p>
<p>Audit the domains the rest of this chapter uses: daily structure, finances (income, fixed and variable costs, savings, debt and interest rates, as general education only), affect, health behaviors, and an avoidance inventory. For each avoided task, note the anticipated emotion. Sirois and Pychyl (2013) frame procrastination as the priority of short-term mood repair over long-term goals, and Steel's (2007) meta-analysis links it most strongly to task aversiveness, low self-efficacy, impulsiveness and delay of reward. That model predicts that interventions which reduce aversiveness or increase perceived ability should outperform exhortation.</p>

<h3>Specifying the target state</h3>
<p>Goal content and motivation quality both matter. Self-determination theory distinguishes autonomous from controlled regulation; Sheldon and Elliot's (1999) self-concordance model shows autonomous goals receive more sustained effort and produce more well-being on attainment. Oettingen's work on mental contrasting (for example, Oettingen, Pak and Schnetter, 2001) shows that indulging in positive fantasy alone predicts lower effort and achievement, while contrasting the desired future with present reality produces commitment proportional to expectations of success. This is one of the better-replicated findings in the motivation literature and is a corrective to popular "visualize it and it will come" advice.</p>
<p>Write the target state at two levels of abstraction (Construal Level Theory suggests both matter): a high-level description of values and identity, and a low-level description of an ordinary day. The first supplies meaning; the second supplies actionable detail.</p>

<h3>Explaining the trajectory</h3>
<p>Treat your history as an observational dataset with all the usual problems: confounding, selection, small n, and hindsight bias (Fischhoff, 1975), which makes outcomes seem more predictable than they were. Useful disciplines:</p>
<ul>
<li><strong>Separate decision quality from outcome quality.</strong> Evaluate each choice by the information and options available at the time.</li>
<li><strong>Look for recurring structures rather than single causes.</strong> Patterns across several decisions are more informative than any one vivid episode.</li>
<li><strong>Code attributions.</strong> Weiner's dimensions (locus, stability, controllability) predict downstream emotion and persistence. Internal, unstable and controllable explanations are associated with more adaptive responses.</li>
<li><strong>Name structural factors.</strong> Funding precarity, caregiving, health and institutional constraints are real causes. Owning your part does not require ignoring them.</li>
</ul>

<h3>The role and limits of reflective writing</h3>
<p>Pennebaker and Beall (1986) launched the expressive writing paradigm. Frattaroli's (2006) meta-analysis of 146 studies found a small average effect across outcomes, with substantial heterogeneity; later work has examined moderators and found mixed results. Reflection appears more reliable when it is structured and oriented toward lessons and next actions: Di Stefano, Gino, Pisano and Staats found that a brief, end-of-day written reflection on lessons learned improved later performance relative to additional practice. Unstructured rumination, by contrast, is associated with worse mood (Nolen-Hoeksema's work), so the design of the reflection matters.</p>

<h3>Self-compassion as a performance variable</h3>
<p>Neff (2003) operationalized self-compassion as self-kindness, common humanity and mindfulness. Breines and Chen (2012) found in four experiments that self-compassion following a failure, weakness or transgression increased self-improvement motivation, including longer study time before a retest. Meta-analytic work associates self-compassion with lower psychopathology, though much of that literature is correlational, and there has been debate about whether the scale's positive and negative items measure one construct. Treat it as a well-supported stance with an evolving measurement base.</p>

<div class="fun-fact">
<h4>Myth Check</h4>
<p>"Ego depletion," the idea that self-control runs on a limited resource, failed to replicate in a 23-lab registered replication (Hagger and colleagues, 2016), and later multi-site work also found effects close to zero. Plans and environments that reduce the need for in-the-moment self-control are a safer bet than strategies built on conserving willpower.</p>
</div>

<div class="chapter-summary">
<h4>Key Takeaways</h4>
<ul>
<li>Use mixed methods: structured narrative plus short-term logging; expect and use reactivity.</li>
<li>Pair autonomous goals with mental contrasting; positive fantasy alone predicts lower effort.</li>
<li>Explain your trajectory with decision-outcome separation and attribution coding, and guard against hindsight bias.</li>
<li>Structured, forward-looking reflection outperforms rumination; self-compassion supports improvement.</li>
</ul>
</div>

<div class="reflection-question">
<h4>Write It in Your Journal</h4>
<p>1. Where does my logged data disagree with my remembered picture of my life, and what bias best explains the gap?</p>
<p>2. State my target life at a high level (values, identity) and a low level (an ordinary day). What is the main obstacle between now and then?</p>
<p>3. Across my key decisions, what recurring structure do I see, and how much of it is choice, chance or circumstance?</p>
</div>
</div>`
      }
    },
    {
      id: 'where-am-i-lesson-2',
      title: 'Your Three-Month Plan: Clear Out, Build Consistency, Grow',
      order: 2,
      duration: 20,
      content: {
        ELEMENTARY: `<div class="lesson-content">
<h2>Three Months, Three Steps</h2>

<p>A seed does not turn into a big plant in one day. First it gets room in the soil. Then it gets water every day. Then it grows taller. You can grow the same way, one month at a time.</p>

<div class="image-placeholder" data-caption="A seed, a sprout and a small plant in three pots">
[Image: Three flower pots in a row showing a seed, a small sprout and a leafy plant]
</div>

<h3>Month 1: Make room</h3>
<ul>
<li><strong>Stop one thing</strong> that makes your days harder. Maybe it is a show right before bed, or leaving your backpack on the floor.</li>
<li><strong>Start one small thing every day.</strong> Wake up at the same time each morning, or finish one small job each day, like making your bed.</li>
</ul>

<h3>Month 2: Do it again and again</h3>
<ul>
<li>Make a <strong>morning routine</strong>: maybe wake up, wash your face, eat breakfast, pack your bag.</li>
<li>Make an <strong>evening routine</strong>: maybe clean up, read, brush your teeth, lights out.</li>
<li>Choose <strong>three small promises</strong> to keep each day, like reading for 10 minutes, helping at home and drinking water.</li>
</ul>

<h3>Month 3: Grow a little</h3>
<p>Pick one thing you want to get better at, like reading, drawing, being a good friend or running. Then make it just a little harder. If you read 10 minutes a day, try 15.</p>

<h3>Check in every 15 days</h3>
<p>Twice a month, sit down with your journal and ask three questions:</p>
<ol>
<li>What helped me get closer to where I want to go?</li>
<li>What got in the way?</li>
<li>What will I change a little?</li>
</ol>

<div class="fun-fact">
<h4>Did You Know?</h4>
<p>When scientists watched people build new habits, it often took about two months, and sometimes longer, for a habit to feel easy. Missing one day did not undo their progress. So if you miss a day, just start again tomorrow.</p>
</div>

<div class="key-concept">
<h4>Remember</h4>
<p>Small steps, done again and again, add up to big growth. One small step today is a great start.</p>
</div>

<div class="reflection-question">
<h4>In My Journal</h4>
<p>1. What is one thing I will stop, and one small thing I will start every day this month?</p>
<p>2. What are my three small promises for each day?</p>
<p>3. What is one small step I can take today?</p>
</div>
</div>`,

        MIDDLE_SCHOOL: `<div class="lesson-content">
<h2>Your Three-Month Plan</h2>

<p>Big changes rarely happen all at once. People who try to change everything on a Monday often feel tired of it by Friday. A better way is to change a little at a time, in an order that makes sense. This plan uses three months, each with its own job.</p>

<h3>Month 1: Clear out</h3>
<p>Before you add new things, make some space.</p>
<ul>
<li><strong>Stop one thing that drags you down.</strong> Pick just one: scrolling in bed, skipping breakfast, leaving homework until late at night. Be specific.</li>
<li><strong>Start one small daily habit.</strong> Good choices: a set wake-up time, or finishing one task a day all the way to the end.</li>
</ul>
<p>Make it easier with an if-then plan: "If it is 9:30 p.m., then my phone goes on the charger in the kitchen." Researchers have found that if-then plans like this make people much more likely to follow through, because the cue reminds you what to do.</p>

<h3>Month 2: Build consistency</h3>
<ul>
<li><strong>A simple morning routine</strong> (for example: wake up, water, get dressed, breakfast, check your bag).</li>
<li><strong>A simple evening routine</strong> (for example: pack tomorrow's bag, screens off, read, sleep).</li>
<li><strong>Three daily commitments</strong> you keep every day. Keep them small enough that you can do them on a hard day, like 15 minutes of homework before anything fun, 10 minutes of reading, and one kind thing for someone at home.</li>
</ul>

<h3>Month 3: Grow</h3>
<p>Now set a few specific goals, one in each area:</p>
<ul>
<li><strong>Money:</strong> for example, save a set part of any allowance or gift money toward something you want.</li>
<li><strong>Getting things done:</strong> for example, turn in every assignment on time this month.</li>
<li><strong>Growing as a person:</strong> for example, learn a new skill or practice an instrument three times a week.</li>
</ul>
<p>Then raise the challenge a little. Not a lot, just enough to feel a stretch.</p>

<h3>The 15-day check-in</h3>
<p>Every 15 days, open your journal and answer three questions:</p>
<ol>
<li>What moved me closer to the life I want?</li>
<li>What got in the way?</li>
<li>What will I adjust?</li>
</ol>

<div class="fun-fact">
<h4>Myth Check: The 21-Day Habit</h4>
<p>You might have heard a habit takes 21 days. When researchers in London actually measured it, it typically took people about two months for a new habit to feel automatic, and some took much longer. Missing a single day did not ruin it. So be patient with yourself.</p>
</div>

<div class="key-concept">
<h4>Key Idea</h4>
<p>Clear out, build consistency, then grow. Small, steady steps with regular check-ins beat big promises.</p>
</div>

<div class="reflection-question">
<h4>Write It in Your Journal</h4>
<p>1. Month 1: What is one thing I will stop and one small daily habit I will start? Write my if-then plan.</p>
<p>2. Month 2: What will my morning and evening routines be, and what are my three daily commitments?</p>
<p>3. On which dates will I do my 15-day check-ins?</p>
</div>
</div>`,

        HIGH_SCHOOL: `<div class="lesson-content">
<h2>A Three-Month Plan That Actually Works</h2>

<p>New Year's resolutions have a reputation for fading by February. That is not because people do not care. It is usually because the plan is too big, too vague, or has no way to adjust. Research on goals and habits points to a better design: start small, make plans tied to specific cues, track progress, and check in on a schedule. Here is a three-month plan built on those ideas.</p>

<h3>Month 1: Clear out</h3>
<p><strong>Stop one thing that drags you down.</strong> Choose the single habit that costs you the most, based on your reflection from Lesson 1. Examples: scrolling past midnight, energy drinks after school, skipping classes you find boring.</p>
<p><strong>Start one small daily habit.</strong> A set wake time is a strong choice because sleep affects nearly everything else. Another option: finish one meaningful task every day, completely.</p>
<p>Use an <strong>implementation intention</strong>, an if-then plan: "When I get home from school, I will put my phone in my room and start homework at the kitchen table." Psychologist Peter Gollwitzer developed this idea, and a review of 94 studies found if-then plans had a medium-to-large effect on reaching goals. The cue does the remembering for you.</p>
<p>To stop a habit, change the cue or add friction. Charging your phone outside your bedroom works better than promising yourself not to look at it.</p>

<h3>Month 2: Build consistency</h3>
<ul>
<li><strong>Morning routine:</strong> 3 to 5 steps, same order every day.</li>
<li><strong>Evening routine:</strong> 3 to 5 steps that set up tomorrow (bag packed, screens off, lights out at a set time).</li>
<li><strong>Three daily commitments:</strong> small enough to do on your worst day. Consistency matters more than size at this stage.</li>
</ul>
<p>Habits form through repetition in a stable context. Phillippa Lally's team at University College London followed 96 people building a new daily habit and found it took a median of 66 days for the behavior to feel automatic, with a range from 18 to 254 days. Missing a single day did not meaningfully set people back. So treat a slip as normal and restart at the next cue.</p>

<h3>Month 3: Grow</h3>
<p>Set specific goals in three areas:</p>
<ul>
<li><strong>Money:</strong> for example, save a fixed amount from each paycheck, or track every purchase for a month.</li>
<li><strong>Productivity:</strong> for example, finish a project or raise one grade by turning in every assignment.</li>
<li><strong>Personal growth:</strong> for example, read one book a month, or practice a skill three times a week.</li>
</ul>
<p>Goal-setting research by Edwin Locke and Gary Latham found that specific, challenging goals usually lead to better performance than "do your best." So once your routines are steady, raise the challenge a little: more time, a harder level, a bigger target.</p>

<h3>The 15-day check-in</h3>
<p>Put six dates on your calendar now, roughly every 15 days. At each one, answer in your journal:</p>
<ol>
<li>What moved me closer to the life I want?</li>
<li>What got in the way?</li>
<li>What will I adjust?</li>
</ol>
<p>Tracking matters. A review of 138 studies found that monitoring progress toward a goal helped people reach it, especially when they wrote the progress down.</p>

<div class="chapter-summary">
<h4>Key Takeaways</h4>
<ul>
<li>Month 1: stop one thing, start one small daily habit, use if-then plans.</li>
<li>Month 2: routines and three daily commitments; consistency over intensity.</li>
<li>Month 3: specific goals for money, productivity and growth, then raise the challenge.</li>
<li>Check in every 15 days and write your progress down. Habits often take about two months or more.</li>
</ul>
</div>

<div class="reflection-question">
<h4>Write It in Your Journal</h4>
<p>1. Write my Month 1 plan: the one thing I will stop, the one habit I will start, and an if-then plan for each.</p>
<p>2. List my morning routine, evening routine and three daily commitments for Month 2.</p>
<p>3. What specific money, productivity and growth goals will I set for Month 3?</p>
</div>
</div>`,

        UNDERGRADUATE: `<div class="lesson-content">
<h2>Designing Your Next 90 Days</h2>

<p>A quarter is long enough to change habits and short enough to stay focused. The plan below sequences change deliberately: remove friction first, stabilize routines second, pursue growth goals third, with a structured review every 15 days. Each phase is grounded in a specific body of research.</p>

<h3>Month 1: Clear out (subtraction before addition)</h3>
<p><strong>Stop one thing.</strong> Choose the behavior from your Lesson 1 audit with the biggest downstream cost. Habits are cued by context: Wendy Wood's research shows that a large share of daily behavior is repeated in the same settings with little deliberation. That is why breaking a habit works best by changing the context, not by relying on intention. Remove the cue (apps off the home screen), add friction (log out, leave the card at home), or substitute a competing response.</p>
<p><strong>Start one small daily anchor.</strong> A fixed wake time stabilizes sleep and gives the day a predictable start. Alternatively, "one finished task a day" builds a track record of completion, which matters for self-efficacy: Albert Bandura found that mastery experiences are the strongest source of belief in your own ability.</p>
<p><strong>Write implementation intentions.</strong> Format: "If [situation], then I will [response]." Gollwitzer and Sheeran's 2006 meta-analysis of 94 studies found a medium-to-large effect (d = 0.65) on goal attainment. Plans that name a specific time and place work best. Write one for starting your habit and one for your most likely obstacle ("If I wake up late, then I still do a 5-minute version").</p>

<h3>Month 2: Build consistency</h3>
<ul>
<li><strong>Morning routine:</strong> a short chain where each step cues the next (alarm, water, light, movement, plan the day).</li>
<li><strong>Evening routine:</strong> shut down work, set tomorrow's top three tasks, devices away, consistent bedtime.</li>
<li><strong>Three daily commitments:</strong> keep them minimal enough to survive a bad day.</li>
</ul>
<p>Lally and colleagues (2010) found a median of 66 days to reach automaticity, with wide individual variation (18 to 254 days), and that a single missed day did not materially affect the process. The popular claim that habits take 21 days does not match these measurements. Plan for the long version and expect some days to be messy.</p>

<h3>Month 3: Grow</h3>
<p>With routines stable, set specific growth goals:</p>
<ul>
<li><strong>Money:</strong> for example, build a starter emergency fund, set a monthly spending limit for one category, or pay down a credit card balance. (General education: paying off high-interest debt and keeping some savings for emergencies are widely recommended basics; for your own situation, free resources from the Consumer Financial Protection Bureau or your campus financial aid office can help.)</li>
<li><strong>Productivity:</strong> for example, complete a portfolio piece, a research draft, or a set number of focused study blocks per week.</li>
<li><strong>Personal growth:</strong> for example, a skill, a relationship you want to invest in, or a health target.</li>
</ul>
<p>Locke and Latham's goal-setting theory, built on hundreds of studies, finds that specific, difficult goals outperform vague "do your best" goals, provided you are committed, receive feedback, and the task is not so complex that you need to learn first. For complex goals, set learning goals ("figure out three ways to...") before performance goals. Then raise the challenge gradually, about one notch at a time.</p>

<h3>The 15-day check-in</h3>
<p>Schedule six reviews now. Answer three questions in writing:</p>
<ol>
<li>What moved me closer to the life I want?</li>
<li>What got in the way?</li>
<li>What will I adjust?</li>
</ol>
<p>Harkin and colleagues' 2016 meta-analysis of 138 studies found that prompting people to monitor goal progress improved goal attainment (d = 0.40), with larger effects when progress was physically recorded or reported to others. Dai, Milkman and Riis's work on the "fresh start effect" suggests that natural landmarks (a new month, a birthday) boost motivation, so use the 1st and 15th as restart points.</p>

<div class="activity-box">
<h4>Build It: The One-Page Quarter</h4>
<p>On one page: Month 1 stop and start behaviors with if-then plans; Month 2 routines and three commitments; Month 3 goals in money, productivity and growth; six check-in dates. Keep it where you will see it daily.</p>
</div>

<div class="chapter-summary">
<h4>Key Takeaways</h4>
<ul>
<li>Change context and friction to stop habits; use if-then plans to start them.</li>
<li>Expect habit formation to take around two months or more, and do not let one slip derail you.</li>
<li>Set specific, challenging goals once routines are stable; use learning goals for complex tasks.</li>
<li>Write progress down and review it every 15 days.</li>
</ul>
</div>

<div class="reflection-question">
<h4>Write It in Your Journal</h4>
<p>1. What will I stop and start in Month 1, and what are my if-then plans, including one for my most likely obstacle?</p>
<p>2. What are my Month 2 routines and three daily commitments, and what is the smallest version of each for a hard day?</p>
<p>3. What are my Month 3 goals for money, productivity and growth, and how will I raise the challenge?</p>
</div>
</div>`,

        GRADUATE: `<div class="lesson-content">
<h2>A Quarterly Plan as a Behavior-Change Intervention</h2>

<p>Think of your next quarter as an intervention you are designing and evaluating on yourself. The sequence is deliberate: reduce friction and remove a costly behavior, stabilize the routines that carry everything else, then pursue performance goals with escalating difficulty. A fixed review cadence closes the feedback loop.</p>

<h3>Phase 1 (Month 1): Clear out</h3>
<p><strong>Target one behavior to stop.</strong> Habitual behavior is triggered by stable contexts and runs with little deliberation (Wood and Neal, 2007; Wood and Rünger, 2016). Because habits are cue-driven, intention alone rarely changes them. Effective tactics change the context: remove or hide cues, add friction or effort, and exploit moments when context naturally shifts (moving, a new term). Wood and colleagues describe this "habit discontinuity" window as a good time to change.</p>
<p><strong>Install one daily anchor.</strong> A consistent wake time regularizes sleep timing; one completed task per day builds mastery experiences, Bandura's strongest source of self-efficacy.</p>
<p><strong>Specify implementation intentions.</strong> Gollwitzer's if-then plans delegate initiation to situational cues. Gollwitzer and Sheeran (2006), across 94 studies, report d = 0.65 for goal attainment, with benefits for both getting started and staying on track despite distractions. Combine them with mental contrasting (Oettingen's MCII, known publicly as WOOP: Wish, Outcome, Obstacle, Plan), which identifies the obstacle the if-then plan should target. Meta-analytic work on MCII reports positive effects, though smaller than for implementation intentions alone and variable across studies.</p>

<h3>Phase 2 (Month 2): Build consistency</h3>
<ul>
<li><strong>Morning and evening routines</strong> as short behavior chains, each step cueing the next.</li>
<li><strong>Three daily commitments</strong> defined by a minimum viable version so that adherence is possible under load.</li>
</ul>
<p>Lally, van Jaarsveld, Potts and Wardle (2010) modeled automaticity curves for 96 participants: median 66 days to plateau, range 18 to 254, with considerable unexplained variance and many participants not reaching a plateau within the 12-week study. A single missed opportunity did not materially affect the trajectory. Practical implication: a quarter is roughly the right horizon for one or two habits, not ten.</p>

<h3>Phase 3 (Month 3): Grow</h3>
<p>Set specific goals for money, productivity and personal growth, then step up difficulty. Locke and Latham's goal-setting theory (2002 review in American Psychologist) identifies moderators: commitment, feedback, task complexity, and ability. For complex or novel tasks, specific performance goals can backfire early on; learning goals ("identify and test three strategies for...") tend to work better until competence develops. Proximal sub-goals support self-efficacy better than distant goals alone (Bandura and Schunk, 1981).</p>
<p>For money goals, keep it educational: track net cash flow, build an emergency buffer, and know the interest rate on every debt. Public resources from the CFPB cover budgeting and debt basics; individual investment, tax or legal decisions call for qualified, independent advice.</p>

<h3>The 15-day review</h3>
<p>Six reviews per quarter, each answering:</p>
<ol>
<li>What moved me closer to the life I want?</li>
<li>What got in the way?</li>
<li>What will I adjust?</li>
</ol>
<p>Harkin and colleagues (2016, Psychological Bulletin; 138 studies) found progress monitoring increased goal attainment (d = 0.40), more so when progress was physically recorded or made public. The review also guards against two failure modes: rigid persistence with a plan that is not working, and quiet abandonment after a lapse. The fresh start effect (Dai, Milkman and Riis, 2014) suggests anchoring reviews on salient dates increases the motivation to re-engage.</p>

<div class="fun-fact">
<h4>Evidence Note</h4>
<p>Effect sizes from meta-analyses are averages across many populations and settings, and publication bias tends to inflate them. Expect your own results to vary. That is exactly why you measure and review.</p>
</div>

<div class="activity-box">
<h4>Protocol: Your Quarter on One Page</h4>
<p>Specify: target behavior to stop and the context change you will use; daily anchor; two to four if-then plans; Month 2 routines and minimum versions of three commitments; Month 3 goals with first sub-goals; six review dates and the metric you will record.</p>
</div>

<div class="chapter-summary">
<h4>Key Takeaways</h4>
<ul>
<li>Break habits by changing context; start behaviors with if-then plans targeted at identified obstacles.</li>
<li>Plan for automaticity to take months, with lapses as expected noise.</li>
<li>Use specific, challenging goals with proximal sub-goals; learning goals for complex tasks.</li>
<li>Record progress and review every 15 days to adapt rather than persist blindly or quit.</li>
</ul>
</div>

<div class="reflection-question">
<h4>Write It in Your Journal</h4>
<p>1. What behavior will I stop, what context change will I make, and what are my if-then plans?</p>
<p>2. What are the minimum viable versions of my three daily commitments?</p>
<p>3. What metric will I record for each Month 3 goal, and what would make me adjust or drop a goal at a review?</p>
</div>
</div>`,

        PHD: `<div class="lesson-content">
<h2>The Quarter as an N-of-1 Experiment</h2>

<p>A personal quarterly plan can be run like a single-case design: a defined intervention sequence, repeated measurement, and scheduled decision points. This lesson specifies the three-phase plan, grounds each component in the literature, and flags where the evidence is weaker than popular accounts suggest.</p>

<h3>Phase 1: Clear out</h3>
<p><strong>Removing a costly behavior.</strong> Dual-process accounts of habit (Wood and Rünger, 2016, Annual Review of Psychology) describe habits as context-response associations learned through repeated reward, which persist even when goals change. This explains why intention-behavior gaps are largest for frequent behaviors in stable contexts (Webb and Sheeran's 2006 meta-analysis found that medium-to-large changes in intention produced only small-to-medium changes in behavior). Interventions should therefore target the context: cue removal, increased friction, and use of naturally occurring discontinuities (Verplanken and colleagues' habit discontinuity hypothesis).</p>
<p><strong>Installing a daily anchor.</strong> A fixed wake time or one completed task per day is chosen for low cost and high downstream influence. Completion generates mastery experiences, the strongest source of self-efficacy in Bandura's framework.</p>
<p><strong>Implementation intentions and MCII.</strong> Gollwitzer and Sheeran (2006): 94 independent tests, d = 0.65. Proposed mechanisms include heightened accessibility of the specified cue and automatic initiation of the linked response. Mental contrasting with implementation intentions (Oettingen and Gollwitzer) adds obstacle identification; meta-analytic estimates for MCII are positive but smaller and heterogeneous (for example, Wang and colleagues, 2021). A reasonable reading is that if-then planning is one of the more robust self-regulation tools, while the incremental value of the contrasting step depends on context.</p>

<h3>Phase 2: Build consistency</h3>
<p>Lally and colleagues (2010, European Journal of Social Psychology) fitted asymptotic curves to self-reported automaticity (the Self-Report Habit Index) in 96 participants: median 66 days to 95 percent of plateau, range 18 to 254, with poor model fit for a substantial minority. Limitations: self-selected sample, self-reported automaticity, simple behaviors, attrition. Still, it is better evidence than the popular "21 days," which traces to anecdote rather than measurement. A 2023 machine-learning study by Buyalskaya and colleagues (Proceedings of the National Academy of Sciences), using large datasets of gym visits and hospital handwashing, estimated that habit formation timelines differ by behavior, from weeks for handwashing to months for gym attendance. Design implication: two months of stable routines (morning, evening, three minimum-viable commitments) is a starting horizon, not a guarantee.</p>

<h3>Phase 3: Grow</h3>
<p>Goal-setting theory (Locke and Latham, 1990; 2002) is among the best-supported theories in organizational psychology: specific, difficult goals outperform vague ones, moderated by commitment, feedback, ability and task complexity. Important boundary conditions: for complex tasks requiring strategy discovery, early performance goals can impair performance relative to learning goals (Winters and Latham, 1996; Seijts and Latham), and highly specific goals can narrow attention and encourage corner-cutting (Ordóñez and colleagues' 2009 critique, "Goals gone wild," and Locke and Latham's reply). Set specific money, productivity and growth goals, use proximal sub-goals, and increase difficulty incrementally while watching for goal-induced tunnel vision. Money content remains educational: cash flow, emergency savings, debt and interest; individual investment, tax or legal decisions belong with qualified, independent advisers.</p>

<h3>Measurement and review</h3>
<p>Harkin and colleagues (2016): 138 studies, d = 0.40 for progress monitoring on goal attainment, moderated by physical recording and public reporting. Define one primary metric per goal, record daily, and plot it. At each 15-day review, answer:</p>
<ol>
<li>What moved me closer to the life I want?</li>
<li>What got in the way?</li>
<li>What will I adjust?</li>
</ol>
<p>Pre-register your decision rules before the quarter begins: what level of adherence triggers a redesign, and what evidence would justify dropping a goal. This limits post-hoc rationalization and the sunk-cost pull. Anchor reviews on salient dates to exploit the fresh start effect (Dai, Milkman and Riis, 2014, Management Science). Note that single-case inference is limited: regression to the mean, seasonal effects and life events confound before-after comparisons, so treat findings as working hypotheses for the next quarter.</p>

<div class="fun-fact">
<h4>Open Questions</h4>
<p>How durable are habit-based changes beyond a year? How much do individual differences (conscientiousness, executive function, socioeconomic constraints) moderate these effects? Most intervention studies have short follow-ups and WEIRD samples, so there is real room for better evidence.</p>
</div>

<div class="chapter-summary">
<h4>Key Takeaways</h4>
<ul>
<li>Target contexts, not intentions, to change habits; use implementation intentions as a robust initiation tool.</li>
<li>Habit timelines vary widely by person and behavior; 21 days is folklore.</li>
<li>Goal specificity and difficulty help, within known boundary conditions.</li>
<li>Measure daily, review every 15 days, and pre-commit to decision rules.</li>
</ul>
</div>

<div class="reflection-question">
<h4>Write It in Your Journal</h4>
<p>1. Write my quarterly design: the stop behavior and context change, the daily anchor, my if-then plans and my primary metric for each goal.</p>
<p>2. What decision rules will I commit to now for redesigning or dropping a goal at a review?</p>
<p>3. What confounds could mislead me when I compare this quarter with the last one, and how will I account for them?</p>
</div>
</div>`
      }
    }
  ],
  activities: [],
  game: {
    id: 'where-am-i-game',
    type: 'matching',
    title: 'Plan Builder Match',
    description: 'Match each step of reflection and planning to what it means or an example of it.',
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
    id: 'where-am-i-quiz',
    passingScore: 75,
    questions: [
      {
        id: 'wai-q1',
        question: {
          ELEMENTARY: "What is the best first step before you plan where to go?",
          MIDDLE_SCHOOL: "Why do you need an honest picture of where you are now before you plan?",
          HIGH_SCHOOL: "What is the main purpose of the \"Where am I now?\" part of reflection?",
          UNDERGRADUATE: "Why does the lesson recommend pairing memory with a short time and money log?",
          GRADUATE: "Why combine retrospective reflection with real-time logging in a self-review?",
          PHD: "What is the main methodological reason to add experience sampling or daily logs to a retrospective self-audit?"
        },
        options: {
          ELEMENTARY: ["Pretend everything is perfect", "Find out where you are right now", "Pick the hardest goal", "Wait until you are older"],
          MIDDLE_SCHOOL: ["So you can feel bad about yourself", "Because a route needs a correct starting point", "So you can skip the planning part", "Because teachers require it"],
          HIGH_SCHOOL: ["To judge yourself harshly", "To describe your current life with facts so you can plan from it", "To compare yourself to friends", "To decide who to blame"],
          UNDERGRADUATE: ["Logs are more fun than writing", "People often misjudge how they spend time and money, so data keeps you honest", "Memory is always accurate", "Logs replace the need to reflect"],
          GRADUATE: ["Real-time logs have no biases", "Memory overweights peaks and recent events, so the two sources correct each other", "Logging is required by goal-setting theory", "Retrospection is more accurate than logs"],
          PHD: ["To eliminate reactivity", "Global retrospective evaluations diverge from momentary experience because of recall biases", "Because self-report is always invalid", "To increase sample size beyond n of 1"]
        },
        correctIndex: 1,
        explanation: {
          ELEMENTARY: "Like the dot on a park map, you need to know where you are before you can find your way.",
          MIDDLE_SCHOOL: "A map app needs your real location to draw a route. Your plan needs an honest starting point too.",
          HIGH_SCHOOL: "Describing where you are with facts, not judgments, gives you a solid place to plan from.",
          UNDERGRADUATE: "People often guess wrong about their own time and spending. A short log shows the real picture.",
          GRADUATE: "Memory and real-time reports are biased in different ways, so using both gives a fuller picture.",
          PHD: "Research such as the day reconstruction method shows remembered evaluations differ from momentary reports, so mixed methods improve estimates."
        }
      },
      {
        id: 'wai-q2',
        question: {
          ELEMENTARY: "You missed one day of your new habit. What should you do?",
          MIDDLE_SCHOOL: "What did researchers find about how long it takes a new habit to feel automatic?",
          HIGH_SCHOOL: "In the University College London habit study, what was the median time for a habit to feel automatic?",
          UNDERGRADUATE: "What did Lally and colleagues (2010) find about habit formation?",
          GRADUATE: "Which statement best summarizes Lally and colleagues' (2010) findings?",
          PHD: "Which is a fair reading of the evidence on habit formation timelines?"
        },
        options: {
          ELEMENTARY: ["Give up on it", "Start again the next day", "Do it ten times tomorrow", "Pick a new habit"],
          MIDDLE_SCHOOL: ["Exactly 21 days", "One week", "About two months on average, sometimes much longer", "One year for everyone"],
          HIGH_SCHOOL: ["21 days", "7 days", "66 days", "365 days"],
          UNDERGRADUATE: ["Everyone takes 21 days", "Missing one day resets the habit", "A median of 66 days with a wide range, and one missed day did not derail it", "Habits form only with large rewards"],
          GRADUATE: ["Automaticity reached a plateau at 21 days for most", "Median 66 days, range 18 to 254, and single lapses had little effect", "Complex behaviors formed habits fastest", "All participants reached a plateau within 12 weeks"],
          PHD: ["Timelines are fixed at about three weeks", "Habit formation is instantaneous after one reward", "Timelines vary widely by person and behavior; 21 days is not supported by measurement", "Self-report automaticity measures are unrelated to habit"]
        },
        correctIndex: 2,
        explanation: {
          ELEMENTARY: "Missing one day does not undo your progress. Just start again tomorrow.",
          MIDDLE_SCHOOL: "When researchers measured it, people took about two months on average, and missing a day did not ruin it.",
          HIGH_SCHOOL: "The median was 66 days, with a range from 18 to 254 days.",
          UNDERGRADUATE: "Lally's team found a median of 66 days, wide variation, and little harm from a single missed day.",
          GRADUATE: "The study reported a median of 66 days, a range of 18 to 254, and minimal effect of single lapses.",
          PHD: "Lally and later studies show wide variation by person and behavior; the 21-day figure comes from anecdote, not data."
        }
      },
      {
        id: 'wai-q3',
        question: {
          ELEMENTARY: "Which of these is an if-then plan?",
          MIDDLE_SCHOOL: "Which is the best example of an if-then plan?",
          HIGH_SCHOOL: "What is an implementation intention?",
          UNDERGRADUATE: "What did Gollwitzer and Sheeran's (2006) meta-analysis find about implementation intentions?",
          GRADUATE: "What role does mental contrasting play when combined with implementation intentions (WOOP)?",
          PHD: "Which best describes the evidence for implementation intentions versus MCII?"
        },
        options: {
          ELEMENTARY: ["I will read more someday", "If I finish dinner, then I will read for 10 minutes", "Reading is good", "I like books"],
          MIDDLE_SCHOOL: ["I will try harder", "If it is 9:30 p.m., then my phone goes on the charger in the kitchen", "I should sleep more", "Phones are bad"],
          HIGH_SCHOOL: ["A wish about the future", "A plan linking a specific situation to a specific action", "A long-term life vision", "A reward for finishing"],
          UNDERGRADUATE: ["No measurable effect", "A small negative effect", "A medium-to-large positive effect across 94 studies", "Effects only for physical exercise"],
          GRADUATE: ["It replaces the need for a plan", "It identifies the key obstacle that the if-then plan should target", "It is a form of positive visualization only", "It lowers commitment to feasible goals"],
          PHD: ["MCII effects are consistently larger than implementation intentions alone", "Implementation intentions show robust medium-to-large effects; MCII effects are positive but smaller and more variable", "Neither has been studied meta-analytically", "Both show null effects in preregistered work"]
        },
        correctIndex: 1,
        explanation: {
          ELEMENTARY: "An if-then plan says when you will do something and what you will do.",
          MIDDLE_SCHOOL: "It names a clear cue (9:30 p.m.) and a clear action (phone on the charger in the kitchen).",
          HIGH_SCHOOL: "Implementation intentions are if-then plans that tie a situation to a response, so the cue reminds you to act.",
          UNDERGRADUATE: "Across 94 studies, if-then plans had a medium-to-large effect (d = 0.65) on reaching goals.",
          GRADUATE: "Mental contrasting surfaces the main obstacle, and the if-then plan says what to do when it appears.",
          PHD: "If-then planning has robust meta-analytic support; the added contrasting step shows smaller, more variable effects."
        }
      },
      {
        id: 'wai-q4',
        question: {
          ELEMENTARY: "Something did not go the way you hoped. What is a kind question to ask yourself?",
          MIDDLE_SCHOOL: "What is the difference between owning a choice and blaming yourself?",
          HIGH_SCHOOL: "What did Breines and Chen find about self-compassion after a mistake?",
          UNDERGRADUATE: "Which description of procrastination fits the research best?",
          GRADUATE: "Which attribution for a setback tends to support persistence?",
          PHD: "Why does the lesson recommend pre-committing to decision rules for your 15-day reviews?"
        },
        options: {
          ELEMENTARY: ["Why am I so bad?", "Who can I blame?", "Why bother trying?", "What got in the way, and what could help next time?"],
          MIDDLE_SCHOOL: ["There is no difference", "Blaming means you never made a choice", "Owning a choice means you can never change it", "Owning says what you chose and what you will try next; blaming just makes you feel bad"],
          HIGH_SCHOOL: ["It made people lazier", "It had no effect", "It made people avoid the topic", "It made people more motivated to improve"],
          UNDERGRADUATE: ["A sign of laziness", "A lack of intelligence", "A time-management problem only", "Mostly a way to escape a bad feeling now, at the cost of later"],
          GRADUATE: ["I am bad at this and always will be", "Nothing I do matters", "The task was impossible for anyone", "I did not ask for help early, and I can next time"],
          PHD: ["To guarantee success", "To avoid measuring anything", "Because goals should never change", "To limit post-hoc rationalization and the pull of sunk costs"]
        },
        correctIndex: 3,
        explanation: {
          ELEMENTARY: "Kind, curious questions help you learn what to try next time.",
          MIDDLE_SCHOOL: "Ownership looks forward to what you can change. Blame just makes you feel bad without helping.",
          HIGH_SCHOOL: "People who viewed their mistakes with kindness were more motivated to improve, not less.",
          UNDERGRADUATE: "Sirois and Pychyl describe procrastination as short-term mood repair: escaping discomfort now and passing the cost to your future self.",
          GRADUATE: "Internal, changeable and controllable explanations point to action and tend to support persistence.",
          PHD: "Setting rules in advance makes it harder to explain away results or keep going just because you have already invested."
        }
      }
    ]
  },
  externalResources: [
    { title: 'NIDDK: Changing Your Habits for Better Health', url: 'https://www.niddk.nih.gov/health-information/diet-nutrition/changing-habits-better-health', type: 'article' },
    { title: 'National Cancer Institute: Implementation Intentions (research construct overview)', url: 'https://cancercontrol.cancer.gov/brp/research/constructs/implementation-intentions', type: 'research' },
    { title: 'APA TOPSS: WOOP Scenarios and Group Discussion (classroom activity)', url: 'https://www.apa.org/ed/precollege/topss/lessons/activities/activity-wish-outcome-obstacle-plan.pdf', type: 'tool' },
    { title: 'Greater Good Science Center (UC Berkeley): The Five Myths of Self-Compassion', url: 'https://greatergood.berkeley.edu/article/item/the_five_myths_of_self_compassion', type: 'article' }
  ]
}
