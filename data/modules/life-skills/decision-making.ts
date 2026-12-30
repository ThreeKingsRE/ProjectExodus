// Life Skills: Decision-Making: Choosing Well on Purpose
import type { Module } from '@/types/modules'

export const decisionMaking: Module = {
  id: 'life-skills-decision-making',
  slug: 'decision-making',
  title: 'Decision-Making: Choosing Well on Purpose',
  description: {
    ELEMENTARY: 'Learn simple steps for making good choices: think of more ideas, try a little first, take a break, and choose what matters to you.',
    MIDDLE_SCHOOL: 'Practice a step-by-step way to make choices: widen your options, test your guesses, get some distance and plan for surprises.',
    HIGH_SCHOOL: 'Use research-backed tools to make better decisions about school, money, friends and the future, alone and in groups.',
    UNDERGRADUATE: 'Apply decision research on narrow framing, assumption testing, self-distancing, premortems, values and group processes to real choices.',
    GRADUATE: 'Examine the evidence on decision processes, from opportunity cost neglect and prospective hindsight to hidden profiles and reversibility.',
    PHD: 'Critically evaluate normative and descriptive decision theory, process interventions, option value under irreversibility and group decision research.'
  },
  topic: 'life-skills',
  category: 'DECISIONS',
  classroom: 'practical-skills',
  icon: 'Compass',
  color: 'terra',
  duration: { ELEMENTARY: 25, MIDDLE_SCHOOL: 35, HIGH_SCHOOL: 45, UNDERGRADUATE: 60, GRADUATE: 75, PHD: 90 },
  isMasterclass: false,
  lessons: [
    {
      id: 'decision-making-lesson-1',
      title: 'Widen Your Options, Test Your Guesses, Get Some Distance',
      order: 1,
      duration: 20,
      content: {
        ELEMENTARY: `<div class="lesson-content">
<h2>Three Helpers for Good Choices</h2>

<p>It is a rainy Saturday. A child says, "Should I watch a show, or not?" That sounds like there are only two choices. But wait. There are many more.</p>

<div class="image-placeholder" data-caption="A child at a window on a rainy day, with thought bubbles full of ideas">
[Image: A child looking out a rainy window, with thought bubbles showing a blanket fort, a book, a drawing and a board game]
</div>

<h3>Helper 1: Think of more ideas</h3>
<p>When a choice feels like "this or that," ask, "What else could I do?" The child thinks again. They could build a blanket fort, read a book, draw, or play a game with their family. Now there are lots of good choices. More ideas often lead to a better pick.</p>

<h3>Helper 2: Try a little first</h3>
<p>Sometimes you are not sure if you will like something. You can test it in a small way. Read the first page of a book before you borrow it. Try a new food with one small bite. A small try helps you learn without a big risk.</p>

<h3>Helper 3: Take a break before big choices</h3>
<p>When you feel very excited or very upset, it is harder to choose well. For big choices, you can wait, take a deep breath, or sleep on it. You can also ask yourself:</p>
<ul>
<li>How will I feel about this in a little while?</li>
<li>How will I feel about it next summer?</li>
<li>How will I feel about it when I am grown up?</li>
</ul>

<div class="key-concept">
<h4>Remember</h4>
<p>More ideas, a small try, and a little time can help you make choices you feel good about.</p>
</div>

<div class="reflection-question">
<h4>In My Journal</h4>
<p>1. Think of a choice I made this week. What other ideas could I have thought of? Draw or write them.</p>
<p>2. What is something new I could try in a small way first?</p>
<p>3. When I feel very excited or upset, what helps me slow down before I choose?</p>
</div>
</div>`,

        MIDDLE_SCHOOL: `<div class="lesson-content">
<h2>Choosing Well: Widen, Test, Step Back</h2>

<p>Picture a student who has saved $60 from birthdays. A friend just got new headphones, and the student is thinking, "Should I buy them, or not?" That question feels simple. But it hides a lot. Good decision-makers use three habits before they choose.</p>

<h3>Habit 1: Widen your options</h3>
<p>A "yes or no" question leaves out every other possibility. Turn it into "What are all the ways I could use this $60?" Maybe a cheaper pair, saving half, putting it toward a bike, or waiting for a sale. Researchers who studied hundreds of real decisions found that people who compared several options usually ended up happier with the result than people who only asked "yes or no."</p>
<p><strong>Quick tool:</strong> Imagine your first choice suddenly disappeared. What would you do instead? That answer is a new option.</p>

<h3>Habit 2: Test your guesses</h3>
<p>Every decision rests on guesses. "I will use these every day." "They will make me happier." Ask: How do I know? Is there a way to check?</p>
<ul>
<li>Borrow or try something before buying it.</li>
<li>Ask someone who already did what you are thinking about.</li>
<li>Look for a reason you might be wrong, not only reasons you are right.</li>
</ul>

<h3>Habit 3: Get some distance</h3>
<p>Strong feelings in the moment can push a choice one way. Two tricks help:</p>
<ul>
<li><strong>Sleep on it.</strong> For choices that can wait, a night's rest lets the first rush of feeling settle.</li>
<li><strong>Time travel.</strong> How will I feel about this choice in 10 minutes? In 10 months? In 10 years? The 10-minute feeling is often loud, while the 10-month and 10-year feelings show what really matters.</li>
</ul>

<div class="fun-fact">
<h4>Did You Know?</h4>
<p>Psychologists found that people often give wiser advice to a friend than they give themselves. So try asking, "What would I tell my best friend to do?" It gives you a little distance from your own feelings.</p>
</div>

<div class="activity-box">
<h4>Try This: The Disappearing Option</h4>
<p>Write down a choice you are facing. List the option you are leaning toward. Now cross it out and pretend it is not possible. Write at least two other things you could do. Did any of them turn out better than your first idea?</p>
</div>

<div class="key-concept">
<h4>Key Idea</h4>
<p>Widen your options, test your guesses, and step back before you choose. These three habits work for small choices and big ones.</p>
</div>

<div class="reflection-question">
<h4>Write It in Your Journal</h4>
<p>1. What is a choice I am facing right now? Write it as a "yes or no" question, then rewrite it as "What are all the ways I could...?"</p>
<p>2. What is one guess my choice depends on? How could I test it?</p>
<p>3. How will I feel about this choice in 10 minutes, 10 months and 10 years?</p>
</div>
</div>`,

        HIGH_SCHOOL: `<div class="lesson-content">
<h2>Better Decisions Start Before You Choose</h2>

<p>Most decision mistakes happen before the choosing: we consider too few options, trust guesses we never checked, and decide while emotions are running high. This lesson covers three research-backed habits that address each problem.</p>

<h3>1. Widen your options</h3>
<p>Psychologists call it <strong>narrow framing</strong> when a decision is set up as "whether or not" ("Should I take this job, or not?"). Management researcher Paul Nutt studied hundreds of real decisions in organizations. Decisions where leaders considered only one option failed more often than those where they compared several alternatives.</p>
<p>A related trap is <strong>opportunity cost neglect</strong>. In a 2009 study, Shane Frederick and colleagues found that people were less likely to buy a video when they were reminded that not buying it meant keeping the money for other purchases. The fact was obvious, but it changed choices once it was spoken out loud.</p>
<p><strong>Tools:</strong></p>
<ul>
<li>Change "whether or not" into "which of these."</li>
<li>The vanishing option: if your favorite choice disappeared, what would you do?</li>
<li>Ask, "What else could I do with this time or money?"</li>
<li>Look for "this AND that" options, like taking a part-time job while staying in a sport.</li>
</ul>

<h3>2. Test your assumptions</h3>
<p>Every choice rests on beliefs about the future: "I will like this major," "This car will be reliable." Confirmation bias pushes us to look only for support. Counter it by:</p>
<ul>
<li>Asking, "What would have to be true for this to be a good choice?" Then checking those conditions.</li>
<li>Running a small experiment: shadow someone in a career, take one class before committing to a program, rent before buying.</li>
<li>Asking people who made the choice before you, especially those who regret it.</li>
</ul>

<h3>3. Get distance</h3>
<p>Emotions are useful information, but a strong mood can spill over into unrelated choices. Anger, for example, tends to make people more optimistic about risk. Three ways to get distance:</p>
<ul>
<li><strong>Sleep on it.</strong> This helps mostly because time lets strong feelings settle and lets you see the choice fresh. A popular claim that your unconscious mind solves complex problems better while you are distracted did not hold up in larger replications.</li>
<li><strong>Time zoom.</strong> Picture how you will feel about the choice 10 minutes from now, 10 months from now and 10 years from now. The short view tends to be dominated by the moment; the longer views reveal what lasts.</li>
<li><strong>Advise a friend.</strong> Igor Grossmann and Ethan Kross found that people reason more wisely about a friend's dilemma than their own. Imagining you are advising a friend, or even talking to yourself by name, narrows that gap.</li>
</ul>

<div class="activity-box">
<h4>Try This: The Option Expander</h4>
<p>Choose a real decision. Write the original yes-or-no question. Then list at least four alternatives using these prompts: What if my first option vanished? What could I do with the same time or money? Is there a way to do both? Who has solved this problem in a different way?</p>
</div>

<div class="chapter-summary">
<h4>Key Takeaways</h4>
<ul>
<li>Narrow "whether or not" framing leads to worse decisions; compare several options.</li>
<li>Remind yourself of opportunity costs.</li>
<li>Test the key assumptions with small, low-cost experiments.</li>
<li>Get distance by waiting, zooming out in time and imagining you are advising a friend.</li>
<li>Optional further reading: Decisive (Chip Heath and Dan Heath).</li>
</ul>
</div>

<div class="reflection-question">
<h4>Write It in Your Journal</h4>
<p>1. Write down a decision I am facing. List at least four options, including one that combines two choices.</p>
<p>2. What is the biggest assumption behind my favorite option, and what small experiment could test it this month?</p>
<p>3. If my best friend brought me this exact decision, what would I advise them? How do I feel about it at 10 minutes, 10 months and 10 years?</p>
</div>
</div>`,

        UNDERGRADUATE: `<div class="lesson-content">
<h2>Process Before Choice: Framing, Assumptions and Distance</h2>

<p>Decision research distinguishes between the quality of a decision process and the quality of its outcome. Good processes do not guarantee good outcomes in an uncertain world, but they improve the odds. Many structured models describe the process. One version, published by UMass Dartmouth, lists seven steps: identify the decision, gather information, identify alternatives, weigh the evidence, choose, act, and review. This lesson focuses on the early steps where most errors enter.</p>

<h3>Widening the frame</h3>
<p>Paul Nutt's field studies of hundreds of organizational decisions found that roughly half of them failed by his criteria, and that decisions framed as a single "go or no-go" option failed more often than those comparing multiple alternatives. Considering even one additional option was associated with better outcomes.</p>
<p>Frederick, Novemsky, Wang, Dhar and Nowlis (2009) documented <strong>opportunity cost neglect</strong>. Simply adding the phrase "keeping the money for other purchases" to the "do not buy" option reduced purchase rates. Alternatives that are not salient are effectively invisible.</p>
<p><strong>Techniques:</strong> generate alternatives before evaluating any; use the vanishing-options test; consider multitracking, meaning running more than one option at once where possible; and look for people who have solved similar problems differently.</p>

<h3>Testing assumptions</h3>
<p>Decisions rest on predictions about future states and future preferences. Two cautions from research:</p>
<ul>
<li><strong>Affective forecasting errors:</strong> Daniel Gilbert and Timothy Wilson found that people often overestimate how intensely and how long future events will affect their feelings, partly because they focus on the event and ignore everything else that will be happening.</li>
<li><strong>Confirmation bias in information search:</strong> people seek evidence for their preferred option. Ask, "What would have to be true for this to be the right choice?" and test the weakest of those conditions.</li>
</ul>
<p>Small experiments, sometimes called "ooching," let you sample an option before committing: an internship before a career, a short-term lease before buying.</p>

<h3>Getting distance</h3>
<p>Jennifer Lerner and colleagues' (2015) review in the Annual Review of Psychology shows that emotions, including incidental emotions unrelated to the decision, systematically shape judgments. Anger, for example, raises perceived control and lowers perceived risk. George Loewenstein's work on hot-cold empathy gaps shows that people in a calm state underestimate how emotions will drive them later, and vice versa.</p>
<ul>
<li><strong>Waiting:</strong> Dijksterhuis and colleagues (2006) claimed "deliberation without attention" produced better complex choices, but a large replication by Nieuwenstein and colleagues (2015) found no reliable advantage. Sleep on it to let emotions settle and to come back with fresh eyes, not because of a special unconscious process.</li>
<li><strong>Temporal distance:</strong> imagine evaluating the choice 10 minutes, 10 months and 10 years from now. This counteracts present bias, the tendency to overweight immediate costs and rewards.</li>
<li><strong>Self-distancing:</strong> Grossmann and Kross (2014) found people reason more wisely about others' problems than their own, and that imagining the situation from a third-person perspective reduced this asymmetry.</li>
</ul>

<div class="activity-box">
<h4>Try This: An Assumption Map</h4>
<p>For a real decision, list every assumption your preferred option depends on. Rate each for importance and uncertainty. Design a low-cost test for the assumption that is both important and uncertain, and set a date to run it.</p>
</div>

<h3>A worked example</h3>
<p>Consider a student choosing between two summer jobs. The narrow frame is "Job A or Job B." Widening produces more options: negotiate fewer hours at A and take a short course; ask B about a later start; look for a role that combines the pay of A with the experience of B. Testing assumptions reveals that the student assumed Job B's skills would help with internships, so they email two upperclassmen who did it. Getting distance, they notice that excitement about Job A's location is doing most of the work, and that at the 10-month horizon the experience matters more to them than the location. The final choice may still be Job A, but it is now made for reasons they can name.</p>

<div class="chapter-summary">
<h4>Key Takeaways</h4>
<ul>
<li>Judge decisions by process as well as outcome.</li>
<li>Avoid single-option framing; make opportunity costs explicit.</li>
<li>Expect affective forecasting errors; test assumptions with small experiments.</li>
<li>Get distance from incidental emotion through time, temporal zooming and self-distancing.</li>
<li>Optional further reading: Decisive (Heath and Heath).</li>
</ul>
</div>

<div class="reflection-question">
<h4>Write It in Your Journal</h4>
<p>1. Describe a past decision where I considered only one option. What alternatives did I miss, and what would I do differently?</p>
<p>2. For a current decision, which assumption is most important and least certain? How will I test it?</p>
<p>3. Write about my decision in the third person, using my own name. What does that version of me notice?</p>
</div>
</div>`,

        GRADUATE: `<div class="lesson-content">
<h2>The Front End of Decisions: Alternatives, Beliefs and Affect</h2>

<p>Normative decision theory assumes a fixed set of options, probabilities and utilities. Real decisions require constructing all three. This lesson reviews evidence on the front end of decision-making, where alternatives are generated, beliefs are formed and affect enters.</p>

<h3>Alternative generation</h3>
<p>Paul Nutt's studies of strategic decisions in organizations found high failure rates and identified common process errors: premature commitment to one idea, limited search for alternatives and reliance on persuasion rather than evaluation. Decisions framed as a single proposal ("whether or not") had worse outcomes than those that compared alternatives.</p>
<p>Frederick et al. (2009) showed opportunity cost neglect: making the outside option explicit reduced purchase intentions, implying that consumers do not spontaneously represent alternative uses of resources. Ralph Keeney's value-focused thinking argues that alternatives should be generated from objectives rather than the reverse. Keeney and colleagues (Bond, Carlson and Keeney, 2008) found that decision-makers asked to list their objectives omitted roughly half of the objectives they later recognized as important, which constrains the alternatives they consider.</p>

<h3>Belief formation and assumption testing</h3>
<ul>
<li><strong>Positive test strategy:</strong> people tend to search for confirming information (Klayman and Ha, 1987). Explicitly identifying the conditions under which a preferred option would be wrong counters this.</li>
<li><strong>Affective forecasting:</strong> Wilson and Gilbert's research documents impact bias, the overestimation of the intensity and duration of emotional reactions, driven by focalism and immune neglect, our underestimation of how well we cope.</li>
<li><strong>Experiments:</strong> where decisions allow it, small-scale tests generate decision-relevant information more cheaply than analysis.</li>
</ul>

<h3>Affect and distance</h3>
<p>Lerner, Li, Valdesolo and Kassam (2015) propose an emotion-imbued choice model: integral emotions (arising from the decision) and incidental emotions (carried over from elsewhere) both shape appraisals. The appraisal-tendency framework (Lerner and Keltner, 2001) predicts specific carryover effects; for example, fear increases risk estimates and anger decreases them.</p>
<ul>
<li><strong>Unconscious thought:</strong> Dijksterhuis et al. (2006) reported that distraction improved complex choices, but a large preregistered replication (Nieuwenstein et al., 2015) and meta-analytic work did not support a reliable advantage. Delay is useful primarily for emotional regulation and information gathering.</li>
<li><strong>Construal level and temporal distance:</strong> distance shifts attention from concrete feasibility to abstract desirability (Trope and Liberman). Considering the decision at several time horizons, such as 10 minutes, 10 months and 10 years, deliberately rotates between these levels and counteracts present bias.</li>
<li><strong>Self-distancing:</strong> Grossmann and Kross (2014) documented Solomon's paradox, wiser reasoning about others' dilemmas than one's own, which was reduced by a third-person perspective. Kross and colleagues (2014) found that referring to oneself by name in self-talk improved emotional regulation under stress.</li>
</ul>

<div class="fun-fact">
<h4>Process Versus Outcome</h4>
<p>Baron and Hershey (1988) showed that people rate the same decision as better when it happened to turn out well. This outcome bias makes it hard to learn from experience. Recording your reasoning before outcomes are known is a simple remedy.</p>
</div>

<div class="activity-box">
<h4>Try This: Objectives First</h4>
<p>Take a real decision. Before looking at options, list every objective you can think of. Then use prompts (what would a mentor, a critic, your future self care about?) to extend the list. Compare the lists and generate at least two new alternatives that serve the objectives you initially missed.</p>
</div>

<h3>The value of information</h3>
<p>Decision analysis offers a formal criterion for assumption testing: the expected value of information. Information is worth gathering when it could change the choice and the expected improvement exceeds its cost. Two practical corollaries follow. First, research that cannot change which option you pick is not worth much for this decision, however interesting it is. Second, the assumptions worth testing are those to which the ranking of options is most sensitive. A simple sensitivity analysis, asking how much each estimate would need to change to flip the decision, identifies where small experiments pay off. This complements the behavioral finding that people tend to seek confirming rather than diagnostic information.</p>

<div class="chapter-summary">
<h4>Key Takeaways</h4>
<ul>
<li>Most decision failures begin in limited alternative search and premature commitment.</li>
<li>Generate objectives before alternatives; people miss many of their own objectives.</li>
<li>Anticipate impact bias and test key beliefs cheaply.</li>
<li>Delay helps through emotion regulation, not through unconscious computation.</li>
<li>Temporal and self-distancing shift construal and reduce egocentric reasoning.</li>
</ul>
</div>

<div class="reflection-question">
<h4>Write It in Your Journal</h4>
<p>1. For a decision in my research or career, list my objectives first. Which ones did I leave out the first time I thought about this choice?</p>
<p>2. What incidental emotions are present in my life right now that might be shaping this decision?</p>
<p>3. What would a trusted mentor advise me to do, and why might that differ from what I am inclined to do?</p>
</div>
</div>`,

        PHD: `<div class="lesson-content">
<h2>Constructing the Decision: Alternatives, Beliefs and Emotion</h2>

<p>Expected utility theory, in the tradition of von Neumann, Morgenstern and Savage, treats the option set, the state space and the utility function as given. Behavioral decision research shows that each is constructed during the decision, and that the construction process is where many failures originate. This lesson synthesizes evidence on that front end and evaluates interventions.</p>

<h3>Option set construction</h3>
<p>Nutt's research on strategic decisions documented high failure rates associated with idea-imposition tactics, limited search and single-alternative framing. Frederick et al. (2009) showed opportunity cost neglect, a salience failure in representing the outside option. Keeney's value-focused thinking reverses the usual order by deriving alternatives from objectives. Bond, Carlson and Keeney (2008) found that people omit about half of the objectives they later endorse, and that prompting with categories and challenges improved objective generation. Combined, these findings suggest that the binding constraint on decision quality is often search, not evaluation.</p>
<p>A related literature on choice set size cautions against a simple story. The influential "jam study" (Iyengar and Lepper, 2000) suggested larger assortments reduce purchase, but a meta-analysis by Scheibehenne, Greifeneder and Todd (2010) found a mean choice overload effect near zero with substantial heterogeneity. Chernev, Böckenholt and Goodman (2015) identified moderators such as choice set complexity and preference uncertainty. More options are neither uniformly good nor uniformly bad; the right number depends on how well the decider can evaluate them.</p>

<h3>Beliefs and preferences</h3>
<ul>
<li><strong>Hypothesis testing:</strong> Klayman and Ha's (1987) analysis implies that positive testing is biased only under specific structural conditions; decision aids should target those conditions.</li>
<li><strong>Affective forecasting:</strong> Wilson and Gilbert's work on impact bias, focalism and immune neglect indicates that predicted utility systematically diverges from experienced utility. Kahneman's distinction between decision utility and experienced utility formalizes the gap.</li>
<li><strong>Constructed preferences:</strong> preference reversals across elicitation modes (Lichtenstein and Slovic) indicate that preferences are often generated in the act of elicitation, which argues for multiple framings of the same decision.</li>
</ul>

<h3>Affect and psychological distance</h3>
<p>Lerner et al.'s (2015) review integrates appraisal-tendency theory: incidental emotions carry over via specific appraisal dimensions such as certainty and control. Loewenstein's hot-cold empathy gap shows that people mispredict state-dependent preferences in both directions.</p>
<p>The "deliberation-without-attention" effect (Dijksterhuis et al., 2006) has not survived scrutiny: Nieuwenstein et al. (2015) reported a high-powered replication with no advantage, and meta-analytic estimates are small and sensitive to publication bias. Waiting remains defensible on other grounds: emotional decay, sleep-related emotional processing and time to collect information.</p>
<p>Construal level theory (Trope and Liberman, 2010) predicts that temporal distance shifts weight from feasibility to desirability. Multi-horizon evaluation, asking how the choice will look at 10 minutes, 10 months and 10 years, can be modeled as an explicit correction for hyperbolic discounting and present bias (Laibson, 1997). Grossmann and Kross (2014) showed self-distancing attenuates Solomon's paradox in wise reasoning; independent replications of related self-distancing effects have been mixed in effect size, so claims should be calibrated accordingly.</p>

<div class="fun-fact">
<h4>Open Question</h4>
<p>Most interventions on the front end, such as objective prompts, vanishing options and self-distancing, are evaluated on immediate measures of reasoning rather than on downstream decision outcomes. Field studies with outcome measures remain scarce and valuable.</p>
</div>

<div class="activity-box">
<h4>Try This: Audit a Consequential Decision</h4>
<p>Choose a consequential decision from your field (a funding, design or policy choice). Reconstruct the option set as it was considered, the objectives stated, and the evidence sought. Identify where search was truncated, where opportunity costs were left implicit, and how emotion or incentives may have shaped construal.</p>
</div>

<h3>Normative benchmarks for search</h3>
<p>How much search is enough? Economic search theory, beginning with George Stigler, models search as continuing until the marginal expected benefit falls below its cost. Optimal stopping problems, such as the classic secretary problem, give stylized answers: under its strict assumptions, the best strategy is to observe about 37 percent of candidates and then choose the first one better than all of those seen. Real decisions rarely satisfy those assumptions, but the models clarify that both too little and too much search are errors, and that the optimal amount depends on search costs, the spread of option quality and whether rejected options can be recalled. Empirically, participants in sequential search tasks tend to stop earlier than the optimal rule prescribes, which is consistent with the field evidence on premature commitment.</p>

<div class="chapter-summary">
<h4>Key Takeaways</h4>
<ul>
<li>Option sets, beliefs and preferences are constructed; search is often the binding constraint.</li>
<li>Choice overload is heterogeneous, not a general law.</li>
<li>Predicted and experienced utility diverge systematically.</li>
<li>Delay is justified by emotional and informational benefits, not unconscious thought.</li>
<li>Multi-horizon evaluation and self-distancing correct for present bias and egocentrism, with modest, variable effects.</li>
</ul>
</div>

<div class="reflection-question">
<h4>Write It in Your Journal</h4>
<p>1. In my current research agenda, where has my search for alternatives been truncated by early commitment? What would a deliberately wider search look like?</p>
<p>2. Which of my professional preferences might be constructed by how options were presented to me?</p>
<p>3. Viewed from 10 minutes, 10 months and 10 years, how does a decision I am facing now change in character?</p>
</div>
</div>`
      }
    },
    {
      id: 'decision-making-lesson-2',
      title: 'Values, Doors You Can Reopen, Being Ready to Be Wrong, and Deciding Together',
      order: 2,
      duration: 25,
      content: {
        ELEMENTARY: `<div class="lesson-content">
<h2>Choosing What Matters, and Choosing Together</h2>

<h3>What matters to me?</h3>
<p>Things that matter most to you are called your <strong>values</strong>. Being kind, having fun, learning, and being with family are values. When you are stuck, ask, "Which choice fits what matters to me?"</p>

<h3>Doors that open both ways</h3>
<p>Some choices are like a door you can walk back through. If you pick a new snack and do not like it, you can pick a different one next time. Those choices can be quick.</p>
<p>Other choices are harder to undo, like giving away a favorite toy. For those, slow down and think more.</p>

<h3>What if it does not go my way?</h3>
<p>Before you start something, imagine it did not go the way you hoped. Ask, "What might get in the way?" Then make a plan. If you plan a picnic, you might pack a blanket in case the grass is wet.</p>

<h3>Choosing with others</h3>
<p>Picture a group of friends picking a game. Everyone shares an idea, one at a time. Everyone listens. Then they vote, or they find a game everyone is okay with. Even quiet friends get a turn to talk.</p>

<div class="image-placeholder" data-caption="Friends sitting in a circle, each taking a turn to share an idea">
[Image: A small group of children sitting in a circle on the grass, one speaking while the others listen]
</div>

<div class="key-concept">
<h4>Remember</h4>
<p>Choose what matters to you. Go fast on choices you can undo and slow on choices you cannot. Plan for surprises. Give everyone a turn when you choose together.</p>
</div>

<div class="reflection-question">
<h4>In My Journal</h4>
<p>1. Write or draw three things that matter most to me.</p>
<p>2. What is a choice I can undo easily? What is one that is harder to undo?</p>
<p>3. Next time my friends or family choose something together, how can I help everyone get a turn?</p>
</div>
</div>`,

        MIDDLE_SCHOOL: `<div class="lesson-content">
<h2>Values, Undo Buttons, Backup Plans and Group Choices</h2>

<h3>1. Start with what matters</h3>
<p>Your <strong>values</strong> are the things you care about most: maybe honesty, friendship, learning, family, creativity or health. When two options both look good, values help break the tie. Ask, "Which choice fits the person I want to be?"</p>

<h3>2. Does this choice have an undo button?</h3>
<p>Some decisions are easy to reverse, like trying a new club for a week or picking a lunch. Others are hard to undo, like posting something online, spending all your savings or saying something hurtful. A simple rule:</p>
<ul>
<li><strong>Easy to undo?</strong> Decide fairly quickly, try it and learn.</li>
<li><strong>Hard to undo?</strong> Slow down, gather information, and talk to someone you trust.</li>
</ul>

<h3>3. Get ready to be surprised</h3>
<p>Before a big choice, try a "what could go wrong" check. Imagine it is a month later and the plan did not work out. What happened? Maybe you ran out of time, or a friend changed plans. Thinking about this ahead helps you make a backup plan.</p>
<p>Also, a good choice can still have a disappointing result, because life has luck in it. Judge your choice by how carefully you made it, not only by how it turned out.</p>

<h3>4. Deciding as a group</h3>
<p>Groups can make better choices than one person, because they have more ideas and information. But they can also go wrong, for example when everyone just agrees with the loudest person. Helpful group habits:</p>
<ul>
<li>Let everyone write down ideas quietly first, then share.</li>
<li>Give everyone a turn to speak.</li>
<li>Ask, "Does anyone see a problem with this?"</li>
<li>Decide how you will decide: a vote, the leader chooses, or keep talking until everyone can live with it.</li>
</ul>

<div class="fun-fact">
<h4>Did You Know?</h4>
<p>Researchers found that people often come up with more ideas when they write ideas on their own first and then share, compared with shouting ideas out together. It gives quieter people a fair chance too.</p>
</div>

<div class="activity-box">
<h4>Try This: The Undo Sort</h4>
<p>List eight decisions you made or will make this month. Sort them into two columns: "Easy to undo" and "Hard to undo." Which ones did you spend too long on? Which ones deserved more thought?</p>
</div>

<div class="key-concept">
<h4>Key Idea</h4>
<p>Let your values guide you, match your speed to how reversible a choice is, plan for surprises, and use fair group habits so every voice counts.</p>
</div>

<div class="reflection-question">
<h4>Write It in Your Journal</h4>
<p>1. What are my top three values? Describe a choice where one of them helped me decide.</p>
<p>2. Think of a plan I have coming up. Imagine it did not work out. What got in the way, and what backup plan could help?</p>
<p>3. When my group decides things, does everyone get heard? What could I do to help?</p>
</div>
</div>`,

        HIGH_SCHOOL: `<div class="lesson-content">
<h2>Values, Reversibility, Being Ready to Be Wrong, and Group Decisions</h2>

<h3>1. Know what you are choosing for</h3>
<p>Many hard decisions are hard because two good things compete: time with friends versus time on a goal, a higher-paying job versus one that teaches more. Clarifying your <strong>values</strong>, the things you care about most, turns a tough choice into a clearer one. Decision researcher Ralph Keeney found that when people list what they want from a decision, they often leave out about half of the goals they later agree are important. So spend time on the list.</p>
<p><strong>Tool:</strong> Make a simple table. List your options across the top and your three to five most important values down the side. Rate how well each option serves each value. The table does not decide for you, but it shows trade-offs clearly.</p>

<h3>2. Small reversible choices versus big one-way choices</h3>
<p>Think of decisions as doors. Some are two-way doors: you can walk through, look around and come back, like trying an elective or a part-time job. Others are one-way doors: hard or impossible to undo, like signing a long loan, dropping out or sharing private information online.</p>
<ul>
<li>For two-way doors, decide quickly and learn by doing. Overthinking them wastes time.</li>
<li>For one-way doors, slow down, gather information and seek advice.</li>
</ul>
<p>Interesting twist: in a study by Daniel Gilbert and Jane Ebert, students who could exchange the photograph they had chosen liked it less than students whose choice was final. Keeping options open is not always as satisfying as we expect.</p>

<h3>3. Prepare to be wrong</h3>
<ul>
<li><strong>Premortem:</strong> before starting, imagine the plan has already failed and write down why. Psychologist Gary Klein developed this technique based on research showing that imagining an outcome has already happened helps people think of more reasons for it.</li>
<li><strong>Tripwires:</strong> set a clear signal that will make you rethink, such as "If my grade in this class is below a C by midterm, I will meet with the teacher and reconsider my schedule."</li>
<li><strong>Decision journal:</strong> write down what you decided, why, and what you expect to happen. Later, compare. This protects you from hindsight bias, the feeling that you "knew it all along."</li>
<li><strong>Separate the decision from the outcome:</strong> good choices can have bad luck, and bad choices can get lucky.</li>
</ul>

<h3>4. Deciding in groups</h3>
<p>Groups have more knowledge, but research shows common pitfalls:</p>
<ul>
<li><strong>Shared information gets discussed more than unique information.</strong> Group members tend to talk about what they all already know, so important facts held by one person stay hidden.</li>
<li><strong>Group brainstorming produces fewer ideas</strong> than the same people working alone and combining their lists, partly because people wait their turn and forget ideas.</li>
<li><strong>Groups can drift to extremes</strong> after discussion, a pattern called group polarization.</li>
</ul>
<p>Fixes: have members write ideas and estimates independently first, invite each person to share what only they know, ask someone to raise real objections, and agree on how you will decide. Common methods include a leader deciding, a small subgroup deciding, a majority vote, or consensus, where the group keeps working until everyone can at least accept the choice. Consensus builds strong commitment but takes more time.</p>

<div class="activity-box">
<h4>Try This: A Two-Minute Premortem</h4>
<p>Pick a plan you have for this month. Set a timer for two minutes and write, "It is a month from now and this did not work. Here is why..." Then pick the top two reasons and write one action for each that would prevent it.</p>
</div>

<div class="chapter-summary">
<h4>Key Takeaways</h4>
<ul>
<li>List your values carefully; people often miss half of what matters to them.</li>
<li>Go fast on two-way doors and slow on one-way doors.</li>
<li>Use premortems, tripwires and a decision journal to prepare to be wrong.</li>
<li>In groups, gather independent input first, surface unique information and choose a decision method.</li>
</ul>
</div>

<div class="reflection-question">
<h4>Write It in Your Journal</h4>
<p>1. List the values that matter most in a decision I am facing. Which option serves them best, and what trade-off am I making?</p>
<p>2. Is my biggest current decision a two-way door or a one-way door? Am I matching my speed to that?</p>
<p>3. Write a short premortem for one of my plans, and set one tripwire that will make me rethink it.</p>
</div>
</div>`,

        UNDERGRADUATE: `<div class="lesson-content">
<h2>Values, Reversibility, Planning for Error and Group Decisions</h2>

<h3>Values and trade-offs</h3>
<p>Ralph Keeney's value-focused thinking argues that decisions should start with objectives, not options. In empirical work (Bond, Carlson and Keeney, 2008), participants generating objectives for personally important decisions missed nearly half of those they later recognized as important. Prompting them with categories and asking them to challenge their lists improved coverage.</p>
<p><strong>Weighted decision matrix:</strong> list objectives, assign weights, score each option, and calculate weighted totals. Treat the result as a conversation starter. If the "winner" feels wrong, that reaction often reveals a value you left off the list.</p>
<p>Another distinction comes from Herbert Simon and later Barry Schwartz and colleagues (2002): <strong>maximizers</strong> try to find the best possible option, while <strong>satisficers</strong> choose the first option that meets their standards. In correlational studies, maximizers reported more regret and less satisfaction, even when their objective outcomes were sometimes better. For many everyday choices, "good enough" is a reasonable standard.</p>

<h3>Reversibility</h3>
<p>Matching effort to reversibility is a practical heuristic. Reversible decisions can be made quickly and corrected through feedback; irreversible ones justify slower analysis. Gilbert and Ebert (2002) found people preferred reversible options but were less satisfied with reversible choices, possibly because a final decision allows psychological processes that help people make peace with it. So keep options open when the information gained is worth it, not just out of habit.</p>

<h3>Preparing to be wrong</h3>
<ul>
<li><strong>Prospective hindsight:</strong> Mitchell, Russo and Pennington (1989) found that imagining an event had already occurred increased the number of reasons people generated for it. Gary Klein's premortem builds on this: assume the project failed, then explain why.</li>
<li><strong>Hindsight bias:</strong> Baruch Fischhoff (1975) showed that once people know an outcome, they overestimate how predictable it was. A decision journal written before the outcome is known keeps an honest record.</li>
<li><strong>Outcome bias:</strong> Baron and Hershey (1988) found that identical decisions were rated better when outcomes were good. Evaluate the process separately.</li>
<li><strong>Tripwires and exit criteria:</strong> deciding in advance what evidence would trigger a change reduces escalation of commitment.</li>
</ul>

<h3>Group decisions</h3>
<ul>
<li><strong>Hidden profiles:</strong> Stasser and Titus (1985) showed groups tend to discuss shared information and neglect information held by individuals, often missing the best option. A meta-analysis by Lu, Yuan and McLeod (2012) confirmed that groups rarely solve hidden-profile tasks.</li>
<li><strong>Brainstorming:</strong> Mullen, Johnson and Salas's (1991) meta-analysis found that nominal groups (individuals working alone, ideas pooled) outperform interacting brainstorming groups in idea quantity.</li>
<li><strong>Wisdom of crowds:</strong> averaging independent estimates is often accurate, but Lorenz and colleagues (2011) found that letting people see others' estimates reduced diversity and undermined this benefit.</li>
<li><strong>Groupthink:</strong> Irving Janis's concept is widely taught, but controlled tests of the full model have produced mixed support. The more robust lesson is that pressure for agreement suppresses dissent.</li>
</ul>
<p><strong>Process tools:</strong> collect independent input first; assign responsibility for surfacing unique information; decide how to decide (authority, subgroup, majority vote or consensus) based on the need for buy-in and time available; and seek consensus, meaning everyone can support the decision, rather than unanimity.</p>

<div class="activity-box">
<h4>Try This: Run a Better Meeting Decision</h4>
<p>Next time your group project or club makes a decision, propose this sequence: everyone writes their ideas and relevant facts silently for three minutes; each person shares one thing only they know; the group agrees on its decision method; someone volunteers to raise the strongest objection before the final choice.</p>
</div>

<h3>A worked example</h3>
<p>A student club must choose a fundraiser. Instead of open discussion, members first write ideas and facts on their own for three minutes. One member alone knows that the community center has a free date next month, a fact that would have stayed hidden if the loudest idea had carried the room. The group agrees in advance to use consensus, defined as an option everyone can support, and schedules a quick premortem: "It is the day after and the event went poorly. Why?" Two risks come up (low turnout, volunteer shortage), each with a fix. They write down the decision, the reasons and a review date.</p>

<div class="chapter-summary">
<h4>Key Takeaways</h4>
<ul>
<li>Start with objectives; you will likely miss some unless prompted.</li>
<li>Satisficing is often reasonable; maximizing is associated with more regret.</li>
<li>Match deliberation to reversibility.</li>
<li>Premortems, journals and exit criteria guard against hindsight and escalation.</li>
<li>Independent input and explicit sharing of unique information improve group decisions.</li>
</ul>
</div>

<div class="reflection-question">
<h4>Write It in Your Journal</h4>
<p>1. Build a weighted matrix for a decision I am facing. Did the result match my gut? If not, what value might be missing?</p>
<p>2. Am I a maximizer or a satisficer in different parts of my life? Where would "good enough" serve me better?</p>
<p>3. Recall a group decision that went poorly. What information stayed hidden, and how could the process have surfaced it?</p>
</div>
</div>`,

        GRADUATE: `<div class="lesson-content">
<h2>Objectives, Irreversibility, Error Management and Collective Choice</h2>

<h3>Objectives and value trade-offs</h3>
<p>Multi-attribute utility theory (Keeney and Raiffa, 1976) formalizes trade-offs across objectives. Keeney's value-focused thinking emphasizes that objective specification is itself a skill: Bond, Carlson and Keeney (2008) found that decision-makers omitted nearly half of their own later-endorsed objectives, and that structured prompting improved generation. In applied settings, distinguishing fundamental objectives (ends) from means objectives prevents double counting and clarifies trade-offs.</p>
<p>Schwartz et al. (2002) associated maximizing tendencies with regret and lower well-being; Iyengar, Wells and Schwartz (2006) found maximizing job seekers obtained higher starting salaries but felt worse about their outcomes. These are largely correlational, and measurement of maximizing has been debated, but they support satisficing for low-stakes decisions.</p>

<h3>Irreversibility and the value of waiting</h3>
<p>Economic work on irreversibility (Arrow and Fisher, 1974; Dixit and Pindyck, 1994) shows that when a decision is costly to reverse and uncertainty will resolve over time, there is option value in waiting. Conversely, for reversible decisions, delay forgoes learning by doing. The practical heuristic, fast on reversible and slow on irreversible, is consistent with this analysis. Psychologically, Gilbert and Ebert (2002) found reversible choices produced lower satisfaction, suggesting that the subjective cost of keeping doors open should be weighed against the informational benefit.</p>

<h3>Preparing to be wrong</h3>
<ul>
<li><strong>Premortem and prospective hindsight:</strong> Mitchell, Russo and Pennington (1989) reported that framing a future event as certain increased the number and specificity of explanations people generated. Klein's premortem applies this to project risk identification. Direct experimental evidence on premortems' effect on project outcomes is limited but growing.</li>
<li><strong>Hindsight and outcome bias:</strong> Fischhoff (1975) and Baron and Hershey (1988) show that outcomes contaminate memory of prior uncertainty and evaluation of decision quality. Prospective decision records and process-based evaluation are the standard safeguards.</li>
<li><strong>Escalation safeguards:</strong> predefined stopping rules and separating initial and continuation decision-makers reduce escalation of commitment.</li>
<li><strong>Calibration:</strong> recording probabilities and scoring them (for example, Brier scores) provides feedback that ordinary experience lacks.</li>
</ul>

<h3>Collective decision-making</h3>
<ul>
<li><strong>Information pooling:</strong> the hidden-profile paradigm (Stasser and Titus, 1985) and the meta-analysis by Lu et al. (2012) show biased sampling toward shared information. Interventions with some support include assigning expert roles, instructing groups to rank rather than choose, and structuring discussion to require each member's unique information.</li>
<li><strong>Idea generation:</strong> production blocking (Diehl and Stroebe, 1987) explains the nominal-group advantage. Brainwriting and electronic brainstorming partly mitigate it.</li>
<li><strong>Aggregation:</strong> independent estimates aggregated statistically, as in Delphi methods and prediction pools, preserve diversity that discussion can erode (Lorenz et al., 2011).</li>
<li><strong>Dissent:</strong> Charlan Nemeth's research suggests authentic dissent stimulates more divergent thinking than assigned devil's advocacy, though both help over none.</li>
<li><strong>Polarization and groupthink:</strong> group polarization is well replicated (Myers and Lamm, 1976); empirical support for Janis's full groupthink model is weaker (Esser, 1998).</li>
</ul>
<p>Choice of decision rule (authority, delegated subgroup, majority, consensus) trades speed against legitimacy and commitment. Consensus in the sense of "no one will block" differs from unanimity and is more achievable.</p>

<div class="activity-box">
<h4>Try This: Design a Decision Protocol</h4>
<p>For a recurring decision in your lab, team or organization, write a one-page protocol: how objectives are set, how alternatives are generated, how independent input is collected, how unique information is surfaced, what decision rule applies, what triggers a review, and how decisions and their rationales are recorded.</p>
</div>

<h3>Anticipated regret</h3>
<p>People often decide partly to avoid future regret. Marcel Zeelenberg and colleagues showed that anticipated regret depends on what feedback people expect: when people expect to learn how the forgone option would have turned out, they may choose in ways that minimize that comparison, which is not always the risk-averse choice. Over longer time spans, Thomas Gilovich and Victoria Medvec (1995) found that people more often report regretting things they did not do than things they did, while in the short term regrets of action are more painful. For decision-making this suggests two cautions: anticipated regret can be a useful signal about values, and it can also distort choices toward avoiding feedback rather than pursuing objectives. Asking which regret you would feel at the 10-year horizon helps separate the two.</p>

<div class="chapter-summary">
<h4>Key Takeaways</h4>
<ul>
<li>Objective specification is a skill; separate ends from means.</li>
<li>Irreversibility plus resolvable uncertainty creates option value in waiting.</li>
<li>Prospective records and process evaluation guard against hindsight and outcome bias.</li>
<li>Collect independent judgments before discussion; structure the sharing of unique information.</li>
<li>Authentic dissent outperforms role-played dissent; groupthink evidence is weaker than its fame.</li>
</ul>
</div>

<div class="reflection-question">
<h4>Write It in Your Journal</h4>
<p>1. For a major decision ahead of me, which uncertainties will resolve if I wait, and is the information worth the delay?</p>
<p>2. Write a decision record now: what I am choosing, why, what I expect, and what would make me revisit it.</p>
<p>3. In the groups I belong to, whose information tends to stay hidden? What structural change could I propose?</p>
</div>
</div>`,

        PHD: `<div class="lesson-content">
<h2>Values, Option Value, Error Management and Group Choice: A Critical Synthesis</h2>

<h3>Objectives and the construction of value</h3>
<p>Multi-attribute utility theory (Keeney and Raiffa, 1976) provides the normative structure for value trade-offs, while value-focused thinking (Keeney, 1992) treats objective elicitation as the core of decision quality. Bond, Carlson and Keeney (2008) found that people omit about half of their own later-endorsed objectives; follow-up work showed that category prompts and challenge procedures improve elicitation. Combined with evidence that preferences are constructed during elicitation (Lichtenstein and Slovic, 2006), this suggests that the decision analyst's task is as much to help form values as to measure them.</p>
<p>The maximizing literature (Schwartz et al., 2002; Iyengar, Wells and Schwartz, 2006) links maximizing with regret and lower satisfaction, though scales have been criticized for conflating high standards with alternative search and decision difficulty. Distinguishing these components matters, because high standards alone may be adaptive.</p>

<h3>Irreversibility and option value</h3>
<p>Arrow and Fisher's (1974) quasi-option value and the real-options framework of Dixit and Pindyck (1994) formalize the value of delaying irreversible commitments when information will arrive. Two implications follow. First, reversible decisions deserve speed, since delay forgoes learning. Second, an option to reverse has value only if it would actually be exercised in some states. Gilbert and Ebert (2002) add a psychological cost: reversible choices yielded lower satisfaction, consistent with the idea that commitment enables sense-making. A full analysis weighs informational option value against these affective costs and against the opportunity cost of delay.</p>

<h3>Managing error</h3>
<ul>
<li><strong>Prospective hindsight:</strong> Mitchell, Russo and Pennington (1989) found certainty framing increased explanation generation. Premortems operationalize this, though experimental evidence on downstream project outcomes is thinner than practitioner enthusiasm suggests. Some studies report reductions in overconfidence after premortems; replication with outcome measures is needed.</li>
<li><strong>Hindsight and outcome bias:</strong> Fischhoff (1975) and Baron and Hershey (1988) motivate prospective decision records and process-based evaluation. In organizational settings, evaluating decisions by outcome alone can induce excessive conservatism or reward luck.</li>
<li><strong>Stopping rules and escalation:</strong> precommitment to exit criteria counters escalation, though rigid rules carry their own costs when environments shift. Specifying review triggers rather than automatic exits balances the two.</li>
<li><strong>Calibration and scoring:</strong> proper scoring rules and forecast tracking (as in the Good Judgment Project) provide the feedback that intuition requires.</li>
</ul>

<h3>Collective choice</h3>
<ul>
<li><strong>Information sampling:</strong> Stasser and Titus's (1985) hidden-profile paradigm and Lu, Yuan and McLeod's (2012) meta-analysis establish that groups sample shared information preferentially and rarely discover hidden profiles. Explanations include probabilistic sampling, social validation of shared information and early preference negotiation. Interventions with support include delaying preference statements, ranking tasks and role assignment.</li>
<li><strong>Aggregation and independence:</strong> statistical aggregation of independent judgments exploits error cancellation; social influence reduces diversity and can increase confidence without improving accuracy (Lorenz et al., 2011). Delphi and nominal group techniques institutionalize independence.</li>
<li><strong>Idea generation:</strong> production blocking explains nominal-group advantages (Diehl and Stroebe, 1987; Mullen et al., 1991).</li>
<li><strong>Dissent and polarization:</strong> authentic minority dissent promotes divergent thinking (Nemeth); group polarization is robust; the groupthink model has mixed empirical support and is best treated as a heuristic description of concurrence-seeking.</li>
<li><strong>Social choice:</strong> aggregation rules have known limits (Arrow's impossibility theorem; agenda effects in pairwise majority voting). The choice of decision rule is not neutral and should be made explicitly, ideally before preferences on the substantive issue are known.</li>
</ul>

<div class="activity-box">
<h4>Try This: Evaluate an Intervention</h4>
<p>Select one decision-process intervention (premortem, devil's advocacy, Delphi, decision journals). Summarize the strongest evidence for it, the outcome measures used, and the gaps. Propose a study design that would test its effect on real decision outcomes in your field.</p>
</div>

<h3>Accountability as a process intervention</h3>
<p>Jennifer Lerner and Philip Tetlock's (1999) review distinguishes types of accountability. Pre-decisional accountability to an audience whose views are unknown, and accountability for the decision process rather than its outcome, tend to promote more self-critical, integratively complex thinking. Accountability to an audience with known views tends to produce conformity to those views, and post-decisional accountability tends to produce defensive justification. Outcome accountability can also amplify escalation of commitment. Institutional design therefore matters: review structures that ask decision-makers to explain their process in advance, to evaluators whose preferences are not known, are more likely to improve judgment than those that reward outcomes after the fact.</p>

<div class="chapter-summary">
<h4>Key Takeaways</h4>
<ul>
<li>Objectives are constructed and often incomplete; elicitation procedures matter.</li>
<li>Option value justifies delay only for irreversible commitments under resolvable uncertainty, net of affective and opportunity costs.</li>
<li>Error-management tools are well motivated; evidence on downstream outcomes is still developing.</li>
<li>Groups underuse unique information; independence and structure improve aggregation.</li>
<li>Decision rules are not neutral; choose them explicitly and early.</li>
</ul>
</div>

<div class="reflection-question">
<h4>Write It in Your Journal</h4>
<p>1. Which of my current commitments are truly irreversible, and what information would arrive if I waited? Is that option value real for me?</p>
<p>2. Which decision-process practice do I recommend to others without strong evidence? How would I test it?</p>
<p>3. In the committees or teams I work with, how was the decision rule chosen, and how might it have shaped outcomes?</p>
</div>
</div>`
      }
    }
  ],
  activities: [],
  game: {
    id: 'decision-making-game',
    type: 'matching',
    title: 'Decision Toolkit Match',
    description: 'Match each decision tool or trap to what it means or an example of it in everyday life.',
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
    id: 'decision-making-quiz',
    passingScore: 75,
    questions: [
      {
        id: 'dm-q1',
        question: {
          ELEMENTARY: "A choice feels like 'this or that.' What is a good question to ask?",
          MIDDLE_SCHOOL: "What does the 'disappearing option' trick help you do?",
          HIGH_SCHOOL: "What did Paul Nutt's research on real decisions suggest?",
          UNDERGRADUATE: "What did Frederick and colleagues (2009) show about opportunity costs?",
          GRADUATE: "What did Bond, Carlson and Keeney (2008) find about objectives?",
          PHD: "What do the findings on opportunity cost neglect and objective omission jointly suggest?"
        },
        options: {
          ELEMENTARY: ["Which one is faster?", "What else could I do?", "Which one is bigger?", "Who picked first?"],
          MIDDLE_SCHOOL: ["Pick your first idea faster", "Find new options you had not thought of", "Avoid making any choice", "Copy what a friend chose"],
          HIGH_SCHOOL: ["One option is always enough", "Decisions comparing several options failed less often than yes-or-no decisions", "Groups should never decide", "Speed matters more than options"],
          UNDERGRADUATE: ["People always consider alternative uses of money", "Making the outside option explicit reduced purchases", "Reminders had no effect", "People bought more when reminded"],
          GRADUATE: ["People list nearly all their objectives", "People omitted nearly half of the objectives they later endorsed", "Objectives do not affect choices", "Prompts made lists shorter"],
          PHD: ["Evaluation is always the main problem", "Search, not evaluation, is often the binding constraint on decision quality", "More options always reduce quality", "Objectives are fixed before decisions"]
        },
        correctIndex: 1,
        explanation: {
          ELEMENTARY: "Asking what else you could do often finds even better choices.",
          MIDDLE_SCHOOL: "Imagining your first choice is gone pushes you to think of new ideas.",
          HIGH_SCHOOL: "Nutt found that single-option, yes-or-no decisions failed more often than decisions that compared alternatives.",
          UNDERGRADUATE: "Simply reminding people they could keep the money for other things changed their choices.",
          GRADUATE: "People missed about half of the objectives they later agreed were important, which limits the alternatives they consider.",
          PHD: "Both findings point to incomplete representation of options and goals, so improving search is often more valuable than refining evaluation."
        }
      },
      {
        id: 'dm-q2',
        question: {
          ELEMENTARY: "Which choice is like a door you can walk back through?",
          MIDDLE_SCHOOL: "Which decision is hardest to undo?",
          HIGH_SCHOOL: "How should you treat a 'two-way door' decision?",
          UNDERGRADUATE: "What did Gilbert and Ebert (2002) find about reversible choices?",
          GRADUATE: "When does economic theory say there is option value in waiting?",
          PHD: "Which consideration should a full analysis of reversibility include?"
        },
        options: {
          ELEMENTARY: ["Giving away a favorite toy forever", "Trying a new snack", "Cutting your hair very short", "Breaking a promise"],
          MIDDLE_SCHOOL: ["Trying a new club for a week", "Posting something private online", "Picking a lunch", "Choosing a library book"],
          HIGH_SCHOOL: ["Spend weeks researching it", "Decide fairly quickly, try it and learn", "Never decide", "Ask everyone you know"],
          UNDERGRADUATE: ["People were happier with reversible choices", "People preferred reversible options but were less satisfied with them", "Reversibility had no effect", "People always chose final options"],
          GRADUATE: ["Whenever a decision is easy", "When a decision is costly to reverse and uncertainty will resolve over time", "Only for small purchases", "Never; acting fast is always better"],
          PHD: ["Only the financial cost of reversing", "Informational option value, weighed against affective costs and the opportunity cost of delay", "Only the decision-maker's mood", "Nothing; reversibility is irrelevant"]
        },
        correctIndex: 1,
        explanation: {
          ELEMENTARY: "If you do not like a new snack, you can pick a different one next time.",
          MIDDLE_SCHOOL: "Once something private is online, it is very hard to take back. Slow down on choices like that.",
          HIGH_SCHOOL: "Choices you can undo are best made fairly quickly so you can learn by doing.",
          UNDERGRADUATE: "Students who could exchange their photograph liked it less than those whose choice was final.",
          GRADUATE: "Irreversibility plus uncertainty that will resolve creates value in waiting for information.",
          PHD: "Option value must be weighed against the lower satisfaction of open choices and the cost of delay."
        }
      },
      {
        id: 'dm-q3',
        question: {
          ELEMENTARY: "Before a picnic, you think, 'What might get in the way?' Why is this helpful?",
          MIDDLE_SCHOOL: "Your plan was careful, but it rained. What is true?",
          HIGH_SCHOOL: "What is a premortem?",
          UNDERGRADUATE: "Why keep a decision journal written before outcomes are known?",
          GRADUATE: "What did Mitchell, Russo and Pennington (1989) find about prospective hindsight?",
          PHD: "What is the fairest summary of the evidence on premortems?"
        },
        options: {
          ELEMENTARY: ["So you can plan ahead, like bringing a blanket", "So you can stay home", "So you can worry all day", "So you can skip the picnic"],
          MIDDLE_SCHOOL: ["A good choice can still have a disappointing result because of luck", "It means the choice was bad", "You should never plan again", "Plans never matter"],
          HIGH_SCHOOL: ["Imagining a plan has already failed and writing down why", "A meeting after something ends", "A medical checkup", "Deciding without thinking"],
          UNDERGRADUATE: ["To prove you were right", "To protect against hindsight and outcome bias", "Because journals replace thinking", "To avoid making decisions"],
          GRADUATE: ["It had no effect", "Imagining an event had already happened increased the reasons people generated", "It made people more overconfident", "It only worked for experts"],
          PHD: ["Proven to improve project outcomes in many trials", "Well motivated by prospective hindsight research, with limited evidence on downstream outcomes", "Shown to be harmful", "Unrelated to any research"]
        },
        correctIndex: 0,
        explanation: {
          ELEMENTARY: "Thinking ahead helps you make a plan, so a small problem does not spoil the fun.",
          MIDDLE_SCHOOL: "Life has luck in it. Judge a choice by how carefully you made it, not only by how it turned out.",
          HIGH_SCHOOL: "A premortem assumes the plan failed and asks why, so you can prevent those problems.",
          UNDERGRADUATE: "A record made beforehand shows what you actually knew, so outcomes do not rewrite your memory.",
          GRADUATE: "Treating an outcome as certain made explanations easier to generate.",
          PHD: "The mechanism is supported, but rigorous tests on real project outcomes remain limited."
        }
      },
      {
        id: 'dm-q4',
        question: {
          ELEMENTARY: "What helps when friends choose a game together?",
          MIDDLE_SCHOOL: "Why might writing ideas quietly first help a group?",
          HIGH_SCHOOL: "What is a common problem when groups discuss a decision?",
          UNDERGRADUATE: "What did Lorenz and colleagues (2011) find about the wisdom of crowds?",
          GRADUATE: "What does Charlan Nemeth's research suggest about dissent?",
          PHD: "What do hidden-profile studies, including Lu, Yuan and McLeod's (2012) meta-analysis, show?"
        },
        options: {
          ELEMENTARY: ["The loudest friend picks", "Nobody talks", "Everyone takes a turn and listens", "Only one friend gets to play"],
          MIDDLE_SCHOOL: ["It makes the meeting longer for no reason", "Only the leader's ideas count", "It gives everyone, including quiet people, a fair chance and often produces more ideas", "It is against the rules"],
          HIGH_SCHOOL: ["Groups always share every fact", "Groups never disagree", "Members mostly discuss what everyone already knows, so unique facts stay hidden", "Groups always choose the safest option"],
          UNDERGRADUATE: ["Seeing others' estimates improved accuracy", "Crowds are always wrong", "Social influence reduced diversity and undermined the crowd's accuracy", "Averages never work"],
          GRADUATE: ["Dissent always harms groups", "Role-played dissent works best", "Authentic dissent stimulates more divergent thinking than assigned devil's advocacy", "Dissent has no effect"],
          PHD: ["Groups reliably pool unique information", "Hidden profiles are easy to solve", "Groups preferentially sample shared information and rarely discover hidden profiles", "The effect failed to replicate"]
        },
        correctIndex: 2,
        explanation: {
          ELEMENTARY: "When everyone gets a turn and others listen, the choice is fair and has more good ideas.",
          MIDDLE_SCHOOL: "Writing first means people do not forget ideas while waiting, and quiet people get heard.",
          HIGH_SCHOOL: "Groups tend to talk about shared information, so ask each person to share what only they know.",
          UNDERGRADUATE: "Independent estimates average well; seeing others' answers makes estimates more similar and less accurate as a group.",
          GRADUATE: "Genuine disagreement prompts more original thinking than someone playing a role.",
          PHD: "Biased sampling of shared information is robust; structured procedures are needed to surface unique information."
        }
      }
    ]
  },
  externalResources: [
    { title: 'UMass Dartmouth: Decision-Making Process (seven steps)', url: 'https://umassd.edu/fycm/decision-making/process', type: 'article' },
    { title: 'University of Minnesota Extension: Best Methods for Making Group Decisions', url: 'https://extension.umn.edu/leadership-development/best-methods-making-group-decisions', type: 'article' },
    { title: 'University of Maine Cooperative Extension: Thinking Together, Making Better Decisions in Groups', url: 'https://extension.umaine.edu/publications/?p=3990', type: 'tool' }
  ]
}
