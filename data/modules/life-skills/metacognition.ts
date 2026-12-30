// Life Skills: Metacognition: Watching Your Own Thinking
import type { Module } from '@/types/modules'

export const metacognition: Module = {
  id: 'life-skills-metacognition',
  slug: 'metacognition',
  title: 'Metacognition: Watching Your Own Thinking',
  description: {
    ELEMENTARY: 'Learn to notice your thoughts, check how you learn best and ask, "How do I know?"',
    MIDDLE_SCHOOL: 'Notice your thinking, find study habits that really work and check whether you know what you think you know.',
    HIGH_SCHOOL: 'Use planning, monitoring and evaluating to learn smarter, and learn why feeling sure is not the same as being right.',
    UNDERGRADUATE: 'Apply research on metacognition, study strategies, calibration and belief updating to how you learn and decide.',
    GRADUATE: 'Examine metacognitive knowledge and regulation, illusions of learning, calibration and open-minded belief revision, with the evidence behind each.',
    PHD: 'Review how metacognition is defined and measured, what predicts accurate self-assessment, and where popular claims outrun the data.'
  },
  topic: 'life-skills',
  category: 'THINKING SKILLS',
  classroom: 'fundamentals',
  icon: 'Brain',
  color: 'terra',
  duration: { ELEMENTARY: 25, MIDDLE_SCHOOL: 35, HIGH_SCHOOL: 45, UNDERGRADUATE: 60, GRADUATE: 75, PHD: 90 },
  isMasterclass: false,
  lessons: [
    {
      id: 'metacognition-lesson-1',
      title: 'Noticing Your Thoughts and How You Learn',
      order: 1,
      duration: 20,
      content: {
        ELEMENTARY: `<div class="lesson-content">
<h2>Thinking About Your Thinking</h2>

<p>A girl is building a block tower. It keeps falling over. She stops and says to herself, "Hmm. What am I doing? I keep putting the big blocks on top." She moves the big blocks to the bottom, and the tower stands.</p>

<p>She did something special. She did not just think about blocks. She thought about her own thinking. That has a big name: <strong>metacognition</strong> (say it: met-uh-cog-nish-un). It means watching your own thinking, like a coach watching a game.</p>

<div class="image-placeholder" data-caption="A child looking at a block tower and thinking">
[Image: A child sitting next to a block tower, with a thought bubble showing the big blocks moved to the bottom]
</div>

<h3>Notice your thoughts</h3>
<p>Thoughts pop into your head all day. Some are helpful, like "I can ask for help." Some are not so helpful, like "This is too hard for me." You can notice a thought and say, "That is just a thought. Is it true?"</p>

<h3>Notice how you learn</h3>
<p>Here is a secret from scientists who study learning. Reading something again and again can feel like learning, but it does not always stick. A better trick is to close the book and try to remember. Then check. Trying to remember helps your brain hold on.</p>

<div class="fun-fact">
<h4>Did You Know?</h4>
<p>Your brain keeps changing when you practice. Each time you try to remember something, you make that memory a little stronger.</p>
</div>

<div class="key-concept">
<h4>Remember</h4>
<p>Metacognition means watching your own thinking. You can notice your thoughts, and you can notice what helps you learn.</p>
</div>

<div class="reflection-question">
<h4>In My Journal</h4>
<p>1. What is one thought I had today? Was it helpful?</p>
<p>2. What is something I learned this week? How did I learn it?</p>
<p>3. What is one thing I want to try remembering without looking, and then check?</p>
</div>
</div>`,

        MIDDLE_SCHOOL: `<div class="lesson-content">
<h2>Watching Your Own Mind</h2>

<p>Two students study for the same science quiz. One reads the chapter three times and highlights almost every line. It feels easy by the end, so they feel ready. The other reads it once, then closes the book and writes down everything they can remember. They check what they missed and try again. That feels harder. Who usually does better on the quiz? Research says the second student.</p>

<p>The second student was using <strong>metacognition</strong>: thinking about their own thinking. They did not just study. They checked whether they actually knew the material.</p>

<h3>Part 1: Noticing your thoughts</h3>
<p>Your mind talks to you all day. A thought like "I am bad at math" can feel like a fact, but it is really a guess your brain made. Metacognition lets you step back and ask: Is this thought true? Is it helpful? Is there another way to see it? A kinder, more accurate thought might be, "Math is hard for me right now, and I am still learning."</p>

<h3>Part 2: Knowing how you learn</h3>
<p>Scientists who study learning have compared many study habits. Two stand out:</p>
<ul>
<li><strong>Self-testing:</strong> quiz yourself, use flashcards, or explain the idea out loud without looking.</li>
<li><strong>Spacing:</strong> study a little on several days instead of a lot the night before.</li>
</ul>
<p>Rereading and highlighting feel productive, but they help much less. They make the words look familiar, and "familiar" is easy to confuse with "I know it."</p>

<div class="fun-fact">
<h4>Myth Check: Learning Styles</h4>
<p>Maybe you have heard that you are a "visual learner" or an "auditory learner." Many people believe it, but when researchers tested whether teaching people in their favorite style helps them learn more, they did not find good evidence for it. What helps most is matching the method to the subject (a map for geography, a diagram for science) and testing yourself.</p>
</div>

<div class="activity-box">
<h4>Try This: The Blank Page Check</h4>
<p>Pick something you learned this week. On a blank page, write everything you remember about it without looking. Then open your notes and mark what you missed. The missed parts are exactly what to study next.</p>
</div>

<div class="key-concept">
<h4>Key Idea</h4>
<p>Metacognition means noticing your thoughts and checking what you really know. Feeling ready and being ready are not always the same, so test yourself to find out.</p>
</div>

<div class="reflection-question">
<h4>Write It in Your Journal</h4>
<p>1. What is a thought about myself that pops up a lot? Is it true, and is it helpful? What is a kinder, more accurate way to say it?</p>
<p>2. How do I usually study? What helped, and what got in the way?</p>
<p>3. What is one subject where I will try the blank page check this week?</p>
</div>
</div>`,

        HIGH_SCHOOL: `<div class="lesson-content">
<h2>The Mind Watching Itself</h2>

<p>Psychologist John Flavell used the word <strong>metacognition</strong> in the 1970s to describe "thinking about thinking": knowing how your own mind works and using that knowledge to steer it. It sounds abstract, but you use it every time you reread a sentence because you realize you did not understand it, or stop yourself from sending a text you might regret.</p>

<p>Researchers usually split metacognition into two parts:</p>
<ul>
<li><strong>Metacognitive knowledge:</strong> what you know about yourself as a thinker, about the task in front of you, and about which strategies work.</li>
<li><strong>Metacognitive regulation:</strong> what you do with that knowledge: planning, monitoring and evaluating your work. Lesson 2 covers this.</li>
</ul>

<h3>Noticing your thoughts</h3>
<p>Your mind produces a running stream of thoughts, and much of it happens on autopilot. A large study by Matthew Killingsworth and Daniel Gilbert, which pinged people on their phones at random times, found their minds were wandering from what they were doing almost half the time. That is normal. The skill is noticing it.</p>
<p>When a thought shows up ("Everyone thinks I am awkward," "I will never get this"), you can treat it as a hypothesis rather than a fact. Ask: What is the evidence? What else could explain this? Would I say this to a friend? Stepping back from a thought this way does not mean ignoring feelings. It means you get to choose what to do next.</p>

<h3>Knowing how you learn</h3>
<p>In 2013, a team led by John Dunlosky reviewed the research on ten common study techniques. Two earned the highest rating:</p>
<ul>
<li><strong>Practice testing:</strong> quizzing yourself, flashcards, practice problems, explaining without notes.</li>
<li><strong>Distributed practice:</strong> spreading study over several sessions instead of cramming.</li>
</ul>
<p>Highlighting, rereading and summarizing were rated low. The problem is that rereading makes material feel fluent, and fluency feels like knowing. In one well-known experiment by Henry Roediger and Jeffrey Karpicke, students who practiced recalling a passage remembered much more a week later than students who reread it, even though the rereaders felt more confident.</p>

<div class="fun-fact">
<h4>Myth Check: Learning Styles</h4>
<p>The idea that each person learns best in one style (visual, auditory, hands-on) is popular, but a 2008 review by Harold Pashler and colleagues found no good evidence that matching teaching to a preferred style improves learning. You can have preferences. The research says it is more useful to match the method to the content and to use proven strategies like self-testing.</p>
</div>

<div class="activity-box">
<h4>Try This: Predict, Then Test</h4>
<p>Before your next quiz or practice test, write down the score you expect. Afterward, compare. If your guess was much higher than your score, that gap is a signal to switch from rereading to self-testing.</p>
</div>

<div class="chapter-summary">
<h4>Key Takeaways</h4>
<ul>
<li>Metacognition is knowing and steering your own thinking.</li>
<li>Thoughts are not facts; you can examine them like hypotheses.</li>
<li>Self-testing and spacing beat rereading and highlighting.</li>
<li>Feeling familiar with material is not the same as knowing it.</li>
<li>Optional further reading: Make It Stick (Brown, Roediger and McDaniel), on the science of learning.</li>
</ul>
</div>

<div class="reflection-question">
<h4>Write It in Your Journal</h4>
<p>1. What thought about myself shows up most often? What is the evidence for and against it?</p>
<p>2. Which study habits do I rely on most, and which ones does the research support?</p>
<p>3. Where in my life does "feeling like I know it" sometimes fool me?</p>
</div>
</div>`,

        UNDERGRADUATE: `<div class="lesson-content">
<h2>Metacognition: Knowing and Steering Your Own Mind</h2>

<p>College learning is less supervised than high school. Nobody checks whether you did the reading, and the first real feedback may be a midterm. That puts more weight on a skill few people are taught directly: <strong>metacognition</strong>, the awareness and control of your own thinking for learning.</p>

<h3>Two components</h3>
<p>John Flavell's early work (1979) described metacognitive knowledge about three things: persons (what you know about yourself and people in general as thinkers), tasks (what a task demands), and strategies (which approaches work for which goals). Later researchers, including Gregory Schraw and Rayne Dennison, who built the Metacognitive Awareness Inventory in 1994, distinguished this <strong>knowledge of cognition</strong> from <strong>regulation of cognition</strong>: planning, monitoring and evaluating. This lesson focuses on knowledge; Lesson 2 focuses on regulation.</p>

<h3>Noticing thoughts as events</h3>
<p>Killingsworth and Gilbert's experience-sampling study (2010, Science) found that people's minds wandered during roughly 47 percent of sampled moments, and that people were generally less happy when their minds wandered. You cannot stop thoughts from arising, but you can notice them. Clinical approaches such as cognitive behavioral therapy and mindfulness-based programs train this skill of stepping back, sometimes called decentering: seeing "I am going to fail this exam" as a prediction your mind generated, not a report of reality. That shift creates room to test the prediction and choose a response.</p>
<p>If you notice persistent thoughts that feel heavy and hard to step back from, or they affect sleep, eating or daily life, your campus counseling center is a good place to talk.</p>

<h3>Knowing which strategies work</h3>
<p>Dunlosky, Rawson, Marsh, Nathan and Willingham (2013, Psychological Science in the Public Interest) evaluated ten learning techniques. Practice testing and distributed practice received high utility ratings. Elaborative interrogation (asking "why is this true?"), self-explanation and interleaved practice (mixing problem types) received moderate ratings. Summarization, highlighting, rereading, keyword mnemonics and imagery for text were rated low.</p>
<p>Why do students lean on low-utility methods? Because of how we judge our own learning. Asher Koriat's work suggests that judgments of learning rely on cues like how fluently material is processed. Rereading increases fluency, so it feels effective. Robert and Elizabeth Bjork call strategies that feel harder but produce durable learning <strong>desirable difficulties</strong>. In Nate Kornell and Robert Bjork's 2008 study, most participants who learned painters' styles believed that studying one artist at a time (massed) worked better, even though mixing artists (interleaving) produced better performance for most of them.</p>
<p>Stanton, Sebesta and Dunlosky (2021) summarize the practical upshot for college science courses: students tend to judge learning by familiarity instead of recall, which produces overconfidence, and self-testing with feedback improves both learning and the accuracy of self-assessment.</p>

<h3>Metacognition can be learned</h3>
<p>Metacognitive skills develop through childhood and adolescence and keep improving with practice and feedback. That matters because it means "I am just bad at studying" is usually a strategy problem, not a fixed trait. Courses that build in self-testing, reflection on exams and explicit talk about strategies tend to improve both learning and students' ability to judge what they know. You can build the same supports for yourself: a weekly self-quiz, a short reflection after every graded assignment, and a habit of explaining ideas aloud to a friend.</p>

<div class="fun-fact">
<h4>Myth Check: Learning Styles</h4>
<p>Pashler, McDaniel, Rohrer and Bjork (2008) set out what evidence would support the "meshing" hypothesis, that instruction matched to a learner's preferred style improves outcomes. They found almost no studies with the right design, and the ones that existed did not support it. Preferences are real; the payoff from matching them is not established.</p>
</div>

<div class="activity-box">
<h4>Exercise: Strategy Audit</h4>
<p>List every study method you used in the past two weeks and roughly how many minutes each took. Label each high, moderate or low utility based on the Dunlosky review. Move at least half of your low-utility time into practice testing or spaced sessions for the next two weeks, and note what changes.</p>
</div>

<div class="chapter-summary">
<h4>Key Takeaways</h4>
<ul>
<li>Metacognition includes knowledge of cognition and regulation of cognition.</li>
<li>Thoughts are events you can notice and test, not automatic truths.</li>
<li>Practice testing and spacing have the strongest support; rereading and highlighting the weakest.</li>
<li>Fluency misleads self-assessment; desirable difficulties feel worse and work better.</li>
</ul>
</div>

<div class="reflection-question">
<h4>Write It in Your Journal</h4>
<p>1. What does my strategy audit show about where my study time goes, and what will I change?</p>
<p>2. When did a study method feel effective but turn out not to be? What cue fooled me?</p>
<p>3. What recurring thought about my abilities would I like to treat as a hypothesis, and how could I test it?</p>
</div>
</div>`,

        GRADUATE: `<div class="lesson-content">
<h2>Metacognitive Knowledge: Thoughts, Strategies and the Illusions Between Them</h2>

<p>Expertise makes metacognition both easier and harder. You know more about your field, so you can spot gaps faster. But fluency in familiar material can also hide what you do not know, and graduate work rewards confident performance. This lesson examines metacognitive knowledge: how you represent your own mind, the strategies available to you, and the systematic ways those representations go wrong.</p>

<h3>Frameworks</h3>
<p>Flavell (1979) proposed metacognitive knowledge about person, task and strategy variables, along with metacognitive experiences (feelings of knowing or confusion during a task). Nelson and Narens (1990) offered an influential architecture: an object level (the thinking itself) and a meta level that models it, linked by monitoring (information flowing up) and control (adjustments flowing down). Schraw and Dennison's (1994) distinction between knowledge of cognition and regulation of cognition remains the standard split in educational research.</p>

<h3>Noticing thoughts: decentering</h3>
<p>Experience-sampling work by Killingsworth and Gilbert (2010) found mind-wandering in about 47 percent of sampled moments, associated with lower momentary happiness. Mind-wandering is not always costly; it supports planning and creativity in some contexts. The metacognitive skill is meta-awareness: noticing where attention has gone. Clinical traditions converge here. Cognitive therapy treats thoughts as testable hypotheses; mindfulness-based approaches cultivate decentering, relating to thoughts as passing mental events. Adrian Wells's metacognitive therapy targets beliefs about thinking itself ("worrying keeps me prepared," "I cannot control my worry"), which maintain rumination. Together they suggest that what you believe about your thoughts shapes how much they control you.</p>

<h3>Strategy knowledge and its limits</h3>
<p>Dunlosky and colleagues' (2013) review rated practice testing and distributed practice as high utility, interleaving, elaborative interrogation and self-explanation as moderate, and rereading, highlighting and summarization as low. Roediger and Karpicke (2006) showed the testing effect cleanly: after a one-week delay, repeated retrieval outperformed repeated study, while restudy produced higher predicted recall. The gap between what feels effective and what is effective is the central metacognitive problem in learning.</p>
<p>Koriat's (1997) cue-utilization framework explains it: judgments of learning are inferred from available cues, such as processing fluency and familiarity, rather than read directly from memory strength. Those cues are often valid but can be dissociated from learning, as when massed study or large fonts increase fluency without improving retention. Bjork and Bjork's work on desirable difficulties (spacing, interleaving, generation, testing) generalizes the point: conditions that slow acquisition often enhance long-term retention and transfer, and learners routinely misjudge them (Kornell and Bjork, 2008).</p>

<div class="fun-fact">
<h4>Myth Check: Learning Styles</h4>
<p>Pashler and colleagues (2008) specified the crossover interaction needed to support style-matched instruction and found that well-designed tests were rare and mostly negative. Later reviews reached similar conclusions. The persistence of the belief is itself a metacognitive lesson: an intuitive, flattering theory of one's own mind can survive with little evidence.</p>
</div>

<h3>Expert blind spots</h3>
<p>Experts often lose access to how they learned. The "curse of knowledge" (studied by Camerer, Loewenstein and Weber, and illustrated in Elizabeth Newton's tapping study, in which tappers greatly overestimated how often listeners would identify a tapped tune) makes it hard to imagine not knowing what you know. For anyone who teaches, mentors or writes for broader audiences, this is a predictable metacognitive bias worth correcting with real feedback from novices.</p>

<h3>Reading and feelings of knowing</h3>
<p>Graduate reading is where fluency illusions are most expensive. Skimming a paper in your area produces a strong feeling of knowing, because the terms and methods are familiar. A better test is generative: after reading, close the paper and write the question, the design, the main result and one limitation. Research on comprehension monitoring has long found that readers often fail to notice inconsistencies in texts and overestimate their understanding; generating summaries or keywords after a delay, rather than immediately, has been found to improve the accuracy of those judgments (Thiede, Dunlosky and colleagues). The delay matters because it forces retrieval from long-term memory rather than reading off what is still in working memory. The same logic applies to judging your own drafts: set them aside before you evaluate them.</p>

<div class="activity-box">
<h4>Exercise: Judgments of Learning</h4>
<p>Before your next study session, choose 20 items (concepts, definitions, methods). After studying, rate your confidence (0 to 100) that you will recall each in 48 hours. Test yourself at 48 hours. Plot confidence against accuracy and note which items you over- and under-estimated, and what cue drove each judgment.</p>
</div>

<div class="chapter-summary">
<h4>Key Takeaways</h4>
<ul>
<li>Metacognition links an object level and a meta level through monitoring and control.</li>
<li>Beliefs about thinking shape how much thoughts drive behavior.</li>
<li>Judgments of learning are inferred from cues like fluency, which can mislead.</li>
<li>Desirable difficulties improve retention but feel less effective.</li>
<li>Expertise can create blind spots about what novices need.</li>
</ul>
</div>

<div class="reflection-question">
<h4>Write It in Your Journal</h4>
<p>1. What do I believe about my own thinking (for example, that worry or cramming helps me), and what evidence supports it?</p>
<p>2. Where did my judgments of learning diverge most from my test results, and what cue misled me?</p>
<p>3. Where might the curse of knowledge be affecting how I teach, mentor or explain my work?</p>
</div>
</div>`,

        PHD: `<div class="lesson-content">
<h2>Metacognition as Construct: Definitions, Mechanisms and Measurement</h2>

<p>Metacognition is studied across developmental psychology, education, cognitive neuroscience and clinical science, and each field defines and measures it differently. For a researcher, this lesson has two aims: to review what is known about how people represent and monitor their own cognition, and to consider how that knowledge applies to your own learning and research practice.</p>

<h3>Conceptual foundations</h3>
<p>Flavell (1979) introduced metacognitive knowledge (person, task, strategy) and metacognitive experiences. Nelson and Narens (1990) framed metacognition as a meta level that monitors and controls an object level, a model that guided decades of memory research on judgments of learning, feelings of knowing and confidence. Educational research largely adopted Schraw and Dennison's (1994) split between knowledge and regulation of cognition, measured with self-report instruments such as the Metacognitive Awareness Inventory. Note the measurement tension: self-report questionnaires about metacognition often correlate weakly with performance-based measures of monitoring accuracy, so the two may capture different things.</p>

<h3>Inferential monitoring</h3>
<p>Koriat's (1997) cue-utilization account holds that metacognitive judgments are inferences from cues rather than direct readouts of memory strength. Intrinsic cues (item difficulty), extrinsic cues (study conditions) and mnemonic cues (fluency, accessibility) feed judgments, and their validity varies. This explains robust dissociations: restudy raises predicted recall while retrieval practice raises actual delayed recall (Roediger and Karpicke, 2006); massed and blocked study are judged superior to spaced and interleaved study despite worse outcomes (Kornell and Bjork, 2008). Dunlosky and colleagues' (2013) utility ratings, with practice testing and distributed practice at the top, can be read partly as a catalog of where student intuitions and outcomes come apart.</p>

<h3>Noticing thoughts: meta-awareness and metacognitive beliefs</h3>
<p>Schooler's work distinguishes experiential consciousness from meta-awareness, the intermittent explicit noticing of one's mental state; mind-wandering often proceeds without it. Killingsworth and Gilbert's (2010) experience sampling estimated mind-wandering in about 47 percent of sampled moments. In clinical science, Wells's metacognitive model proposes that positive and negative beliefs about thinking (for example, that worry is useful or uncontrollable) maintain perseverative thought, and metacognitive therapy targets those beliefs directly; trials are promising but the evidence base is smaller than for established cognitive behavioral therapy. Decentering, central to mindfulness-based cognitive therapy, is a related construct with its own measurement debates.</p>

<h3>The neuroscience of metacognitive accuracy</h3>
<p>Signal detection approaches separate metacognitive <strong>sensitivity</strong> (whether confidence discriminates correct from incorrect responses), <strong>bias</strong> (overall tendency to be confident) and <strong>efficiency</strong> (sensitivity relative to first-order performance). Maniscalco and Lau (2012) introduced meta-d', and Fleming and Lau (2014) reviewed why naive measures such as confidence-accuracy correlations confound these components. Fleming, Weil, Nagy, Dolan and Rees (2010, Science) linked individual differences in perceptual metacognitive accuracy to gray matter volume in anterior prefrontal cortex. Whether metacognitive ability is domain-general or domain-specific remains debated, with evidence of both shared and distinct components across perception and memory.</p>

<h3>Development and trainability</h3>
<p>Metacognitive accuracy develops over childhood and continues to change in adolescence; Weil and colleagues (2013) found that perceptual metacognitive ability improved across the adolescent years, consistent with the protracted development of prefrontal cortex. Whether it can be trained in adults is an active question. Carpenter and colleagues (2019) reported that adaptive feedback training improved perceptual metacognitive efficiency and showed some transfer to a memory task, but training studies are few, samples are modest and replication is needed. In educational settings, the stronger evidence concerns training strategy use and reflection embedded in subject teaching rather than domain-free metacognitive drills. For researchers, the practical point is that monitoring accuracy in a domain grows with structured feedback in that domain, which is an argument for building feedback into your own work rather than relying on accumulated experience alone.</p>

<div class="fun-fact">
<h4>Myth Check: Learning Styles</h4>
<p>Pashler, McDaniel, Rohrer and Bjork (2008) required a crossover interaction (style-matched instruction beats mismatched for each style group) and found few adequate tests, mostly negative. The belief persists widely among educators, which is a useful case study in how a theory of one's own cognition can resist disconfirmation.</p>
</div>

<h3>Implications for research practice</h3>
<ul>
<li><strong>Fluency in your own field misleads.</strong> Familiarity with a literature can produce feelings of understanding that do not survive explaining it to a skeptic. Generation (writing the argument from memory) is a stronger test than rereading.</li>
<li><strong>Calibrate on your own predictions.</strong> Before analyses, record predicted effect directions and confidence. Comparing these with results is a direct measure of your metacognitive sensitivity in your domain.</li>
<li><strong>Interrogate your theories of mind.</strong> Beliefs about your productivity ("I work best under pressure") are hypotheses that can be tested with logs.</li>
</ul>

<div class="chapter-summary">
<h4>Key Takeaways</h4>
<ul>
<li>Metacognition is a family of constructs measured in non-equivalent ways.</li>
<li>Monitoring is inferential and cue-based, which explains systematic illusions of learning.</li>
<li>Sensitivity, bias and efficiency should be measured separately.</li>
<li>Beliefs about thinking shape perseverative thought and are clinically targetable.</li>
</ul>
</div>

<div class="reflection-question">
<h4>Write It in Your Journal</h4>
<p>1. Which cues do I rely on to judge that I understand a paper or method, and how valid are they?</p>
<p>2. What belief about my own thinking or productivity have I never tested, and how could I test it this month?</p>
<p>3. If I recorded predictions before my next analysis, what would I expect my calibration to look like, and why?</p>
</div>
</div>`
      }
    },
    {
      id: 'metacognition-lesson-2',
      title: 'Plan, Monitor, Evaluate: Confidence, Accuracy and Changing Your Mind',
      order: 2,
      duration: 20,
      content: {
        ELEMENTARY: `<div class="lesson-content">
<h2>Plan, Check, Look Back</h2>

<p>A boy is making a sandwich. First he thinks, "What do I need? Bread, peanut butter, a knife." That is a <strong>plan</strong>. While he spreads, he looks: "Oops, too much on one side." That is a <strong>check</strong>. When he is done, he asks, "How did it go? Next time I will spread it slower." That is <strong>looking back</strong>.</p>

<p>You can do the same three steps with homework, a puzzle or a drawing.</p>

<div class="image-placeholder" data-caption="Three steps: plan, check, look back">
[Image: Three simple pictures in a row: a child making a list, a child checking their work, and a child smiling and thinking about what they learned]
</div>

<h3>1. Plan</h3>
<p>Ask: What am I trying to do? What do I need? What will I do first?</p>

<h3>2. Check</h3>
<p>Ask while you work: Is this making sense? Do I need help?</p>

<h3>3. Look back</h3>
<p>Ask when you finish: What helped? What got in the way? What will I try next time?</p>

<h3>Feeling sure and being right</h3>
<p>Sometimes we feel very sure, but we are not right. That happens to everyone, even grown-ups and scientists. A good question to ask is, "How do I know?" If you find out you were wrong, that is great news. It means you just learned something new.</p>

<div class="fun-fact">
<h4>Did You Know?</h4>
<p>Scientists found that when people feel very sure about an answer and find out it was wrong, they often remember the right answer extra well afterward.</p>
</div>

<div class="key-concept">
<h4>Remember</h4>
<p>Plan, check and look back. And when you feel sure, ask, "How do I know?"</p>
</div>

<div class="reflection-question">
<h4>In My Journal</h4>
<p>1. What is something I will do tomorrow? What is my plan for it?</p>
<p>2. When was a time I felt sure about something and then learned something new?</p>
<p>3. What helped me learn this week, and what got in the way?</p>
</div>
</div>`,

        MIDDLE_SCHOOL: `<div class="lesson-content">
<h2>Plan, Monitor, Evaluate</h2>

<p>Think about a video game with a tricky level. You do not just run in. You look at the map (plan). As you play, you notice when something is not working (monitor). After you finish, or after you have to restart, you think about what to do differently (evaluate). Good learners use these same three steps for schoolwork, sports and almost anything else.</p>

<h3>Step 1: Plan</h3>
<ul>
<li>What is the goal? What does "done well" look like?</li>
<li>What do I already know about this?</li>
<li>Which strategy will I use, and how long will it take?</li>
</ul>

<h3>Step 2: Monitor</h3>
<ul>
<li>Do I understand what I just read, or did my eyes just move across the words?</li>
<li>Is my strategy working, or should I switch?</li>
<li>Am I stuck? Who or what could help?</li>
</ul>

<h3>Step 3: Evaluate</h3>
<ul>
<li>How did it go compared with my goal?</li>
<li>What helped, and what got in the way?</li>
<li>What will I keep doing, and what will I change next time?</li>
</ul>

<h3>Confidence and accuracy</h3>
<p>Confidence is how sure you feel. Accuracy is how often you are actually right. They do not always match. You can feel very sure about a quiz answer and be wrong, or feel unsure and be right. Being well matched, so your confidence fits how much you really know, is called being <strong>calibrated</strong>. People get better at it with practice and feedback.</p>
<p>One interesting finding: when people feel very confident about a wrong answer and then see the right one, they tend to remember the correction especially well. So a surprising mistake can be one of the best moments for learning.</p>

<h3>Changing your mind</h3>
<p>Good thinkers update their beliefs when they get new evidence. That is not being wishy-washy. It is like updating a map when a road closes. Try saying, "I used to think that, but now I think this, because..."</p>

<div class="activity-box">
<h4>Try This: Confidence Check</h4>
<p>On your next set of practice questions, write how sure you are next to each answer (a little sure, pretty sure, very sure). After checking, see whether your "very sure" answers were really right more often.</p>
</div>

<div class="key-concept">
<h4>Key Idea</h4>
<p>Plan, monitor and evaluate. Check whether your confidence matches your accuracy, and update your thinking when you learn something new.</p>
</div>

<div class="reflection-question">
<h4>Write It in Your Journal</h4>
<p>1. What is one assignment or goal coming up? Write my plan: goal, strategy and first step.</p>
<p>2. When was a time I felt sure and turned out to be wrong? What did I learn from it?</p>
<p>3. What is one thing I used to think and now think differently about? What changed my mind?</p>
</div>
</div>`,

        HIGH_SCHOOL: `<div class="lesson-content">
<h2>Steering Your Thinking: Plan, Monitor, Evaluate</h2>

<p>Knowing that self-testing works is only half of metacognition. The other half is <strong>regulation</strong>: actually steering your thinking while you work. University teaching centers often describe this as a three-step cycle.</p>

<h3>Plan</h3>
<p>Before you start, size up the task. What is the goal? What does a strong result look like? What strategy fits? How much time will it take? (Most people underestimate; psychologists call this the planning fallacy.) A two-minute plan often saves an hour of wandering.</p>

<h3>Monitor</h3>
<p>While you work, check in. Can I explain this paragraph in my own words? Is my method getting me closer? Am I stuck in the same spot? Monitoring is what lets you switch strategies before it is too late, such as moving from rereading to practice problems, or asking a teacher for help on Tuesday instead of Thursday night.</p>

<h3>Evaluate</h3>
<p>Afterward, compare the result with your goal. Many college instructors use "exam wrappers," short reflection sheets handed out with returned tests. They ask: How did I prepare? What kinds of mistakes did I make? What will I do differently next time? You can make your own.</p>

<h3>Confidence versus accuracy</h3>
<p>Confidence is a feeling. Accuracy is a fact. The match between them is called <strong>calibration</strong>. A well-calibrated person who says "I am 80 percent sure" is right about 80 percent of the time in those situations.</p>
<p>You may have heard of the Dunning-Kruger effect, the idea that people who know the least are the most confident. In a 1999 study, Justin Kruger and David Dunning found that students who scored lowest on tests of logic and grammar greatly overestimated how well they did. Later researchers have argued that part of this pattern is a statistical effect that appears even in random data, so the popular version ("the ignorant are always the most confident") goes further than the evidence. The safer lesson applies to everyone: we are all poor judges of our skill in areas where we lack feedback.</p>
<p>There is good news about being wrong. Research by Brady Butterfield and Janet Metcalfe found a "hypercorrection effect": errors people were highly confident about were more likely to be corrected after feedback than low-confidence errors. A surprising mistake grabs attention.</p>

<h3>Rethinking and updating beliefs</h3>
<p>Changing your mind when evidence changes is a skill. Psychologist Philip Tetlock and colleagues studied thousands of people making forecasts about world events. The most accurate forecasters tended to update their estimates often, in small steps, as new information arrived, and they treated their beliefs as hypotheses to test rather than positions to defend.</p>

<div class="fun-fact">
<h4>Myth Check: The Backfire Effect</h4>
<p>You may have heard that correcting someone's false belief makes them believe it more. Large studies, including one by Thomas Wood and Ethan Porter that tested dozens of issues, found that this rarely happens. Corrections usually move people toward accuracy, at least a little. So sharing good evidence, kindly, is worth it.</p>
</div>

<div class="chapter-summary">
<h4>Key Takeaways</h4>
<ul>
<li>Plan, monitor and evaluate every important task.</li>
<li>Confidence and accuracy are different; calibration is how well they match.</li>
<li>Confident mistakes are great learning moments.</li>
<li>Strong thinkers update beliefs in small steps as evidence comes in.</li>
<li>Optional further reading: Think Again (Grant), on rethinking.</li>
</ul>
</div>

<div class="reflection-question">
<h4>Write It in Your Journal</h4>
<p>1. For my next big assignment or test: what is my plan, how will I monitor, and how will I evaluate?</p>
<p>2. Where am I more confident than accurate, or less confident than I should be?</p>
<p>3. What belief have I changed in the last year, and what evidence changed it?</p>
</div>
</div>`,

        UNDERGRADUATE: `<div class="lesson-content">
<h2>Self-Regulated Learning, Calibration and Belief Updating</h2>

<p>Metacognitive knowledge tells you what works. Metacognitive regulation is the discipline of using it in real time. This lesson covers the plan-monitor-evaluate cycle, the science of calibration, and how to update beliefs well.</p>

<h3>The regulation cycle</h3>
<p>Barry Zimmerman's model of self-regulated learning describes three cyclical phases: <strong>forethought</strong> (goal setting, strategic planning, motivation), <strong>performance</strong> (self-monitoring, strategy use, attention control) and <strong>self-reflection</strong> (self-evaluation, causal attribution, adaptation). Teaching centers often simplify this to plan, monitor and evaluate.</p>
<ul>
<li><strong>Plan:</strong> define the goal, the criteria for success, the strategy, and a time estimate. Expect to underestimate (Buehler, Griffin and Ross documented the planning fallacy in students predicting thesis completion), so add a buffer.</li>
<li><strong>Monitor:</strong> use objective checks rather than feelings. Close the book and explain the concept. Work a problem without the example in view. If you cannot, the material is not yet learned, however familiar it feels.</li>
<li><strong>Evaluate:</strong> after each exam or project, complete an exam wrapper: how you prepared, what errors you made (conceptual, careless, time), and what you will change. Pair this with a strategy change, not just a resolution.</li>
</ul>

<h3>Calibration: confidence versus accuracy</h3>
<p>Calibration is the correspondence between subjective confidence and objective accuracy. Overconfidence is common in difficult tasks; underconfidence sometimes appears on easy ones (the "hard-easy effect"). Calibration matters because it drives regulation: if you think you know something, you stop studying it.</p>
<p>Kruger and Dunning (1999) found that the lowest-scoring quartile on tests of humor, grammar and logic estimated their performance around the 60th percentile while scoring around the 12th. The finding was influential, but later analyses (for example, by Nuhfer and colleagues and by Gignac and Zajenkowski) showed that much of the classic graph can arise from regression to the mean and a general better-than-average tendency, even with random data. The pattern is real in places but smaller and more nuanced than the meme. The practical lesson is universal: without feedback, nearly everyone misjudges their skill.</p>
<p>Confidence is not useless. In eyewitness research, Wixted and Wells (2017) concluded that a witness's initial confidence, under fair testing conditions, does carry information about accuracy, while confidence expressed later, after feedback and retelling, is inflated. Confidence is most informative when it is measured early and honestly.</p>
<p>Errors are opportunities. Butterfield and Metcalfe (2001) found the hypercorrection effect: high-confidence errors were more likely to be corrected after feedback than low-confidence ones, possibly because the surprise captures attention.</p>

<h3>Rethinking and updating beliefs</h3>
<p>Good belief updating has a simple logic: start with an estimate, weigh new evidence by how much more likely it is if you are right than if you are wrong, and adjust. Tetlock and Mellers's Good Judgment Project found that the best forecasters updated frequently and incrementally, thought in probabilities, and scored high on <strong>actively open-minded thinking</strong>, Jonathan Baron's term for seeking out evidence against your current view and giving it fair weight. Short training in probabilistic reasoning also improved accuracy.</p>
<p>Two obstacles to watch for: confirmation bias (searching for and favoring evidence that supports what you already believe; Raymond Nickerson's 1998 review documents its many forms) and identity attachment, when a belief feels like part of who you are. One useful habit is to state in advance what evidence would change your mind.</p>

<div class="fun-fact">
<h4>Myth Check: The Backfire Effect</h4>
<p>An early study suggested corrections can backfire and strengthen false beliefs. Wood and Porter (2019) tested corrections on 52 issues with more than 10,000 participants and found backfire was rare; corrections generally increased accuracy. Effects can be small and fade, but correction is not futile.</p>
</div>

<h3>Putting it together: a weekly loop</h3>
<p>Once a week, spend fifteen minutes on three questions: What did I plan to learn or finish? What did my self-tests and results actually show? What will I change next week? Keep the answers in your journal so you can look back over a term and see your calibration and your strategies improve. This is the same reflect-and-adjust rhythm you may use for life goals, applied to how you think and learn.</p>

<div class="activity-box">
<h4>Exercise: Calibration Log</h4>
<p>For two weeks, attach a confidence percentage to every practice-question answer and to five predictions about your week (grades, deadlines, events). Group answers by confidence level and compute your hit rate in each group. Are you right about 70 percent of the time when you say 70 percent?</p>
</div>

<div class="chapter-summary">
<h4>Key Takeaways</h4>
<ul>
<li>Self-regulated learning cycles through forethought, performance and reflection.</li>
<li>Monitor with objective checks, not feelings of familiarity.</li>
<li>Calibration drives regulation; the popular Dunning-Kruger story overstates the data.</li>
<li>Update beliefs incrementally and seek disconfirming evidence.</li>
</ul>
</div>

<div class="reflection-question">
<h4>Write It in Your Journal</h4>
<p>1. Using an exam wrapper, how did I prepare for my last test, what errors did I make, and what strategy will I change?</p>
<p>2. What did my calibration log show? Where am I overconfident, and where am I underconfident?</p>
<p>3. What is a belief I hold strongly, and what evidence would change my mind?</p>
</div>
</div>`,

        GRADUATE: `<div class="lesson-content">
<h2>Regulation, Calibration and Disciplined Belief Revision</h2>

<p>Regulation is where metacognition pays off. Monitoring only matters if it changes control decisions: what to study next, when to stop, when to ask for help, when to abandon an approach. This lesson covers self-regulated learning models, the measurement and correction of calibration, and the research on updating beliefs well.</p>

<h3>Models of regulation</h3>
<p>Zimmerman's cyclical model (forethought, performance, self-reflection) and Winne and Hadwin's COPES model (conditions, operations, products, evaluations, standards) both treat self-regulation as feedback control. In Nelson and Narens's terms, monitoring informs control: learners allocate study time according to judgments of learning, which is why miscalibrated judgments lead to poor allocation (Metcalfe and Kornell's region of proximal learning model describes how people tend to prioritize items they judge almost learned). Regulation fails in two characteristic ways: inaccurate monitoring, and accurate monitoring that is not acted on.</p>
<p>Practical regulation for graduate work:</p>
<ul>
<li><strong>Plan</strong> with explicit success criteria and buffers. The planning fallacy (Buehler, Griffin and Ross, 1994) is robust, and reference-class forecasting (base your estimate on how long similar past projects took) corrects it better than detailed scenario planning.</li>
<li><strong>Monitor</strong> with generation tests: write the argument, derive the result, or explain the method to a non-specialist without notes.</li>
<li><strong>Evaluate</strong> with structured post-mortems after milestones, separating decision quality from outcome quality.</li>
</ul>

<h3>Calibration</h3>
<p>Calibration research (Lichtenstein, Fischhoff and Phillips, among others) shows overconfidence on hard items and the hard-easy effect. Proper scoring rules such as the Brier score reward accuracy and calibration together. Kruger and Dunning's (1999) unskilled-and-unaware finding has been reanalyzed extensively; regression artifacts and the better-than-average effect reproduce much of the canonical pattern (Nuhfer and colleagues, 2016; Gignac and Zajenkowski, 2020), though some studies using different methods still find modestly worse metacognitive accuracy among low performers. Treat it as a contested, domain-dependent effect.</p>
<p>Confidence can be diagnostic. Wixted and Wells (2017) argued that initial eyewitness confidence, collected under unbiased procedures, is strongly related to accuracy, while later confidence is contaminated by feedback. The general principle: confidence is most informative when elicited early and independently of outcome information. Butterfield and Metcalfe's (2001) hypercorrection effect shows that high-confidence errors are more readily corrected after feedback, which argues for low-stakes testing with immediate feedback.</p>

<h3>Belief updating</h3>
<p>Normatively, belief revision should be proportional to the diagnosticity of evidence (the likelihood ratio). Descriptively, people deviate in both directions: conservatism in some tasks (Ward Edwards's early work) and overreaction to vivid evidence in others. Confirmation bias operates in search, interpretation and memory (Nickerson, 1998).</p>
<p>The Good Judgment Project (Tetlock, Mellers and colleagues) found that top forecasters updated often in small increments, used fine-grained probabilities, and scored higher on actively open-minded thinking (Baron), and that brief training in probabilistic reasoning and teaming improved accuracy (Mellers and colleagues, 2014). Intellectual humility, the recognition that one's beliefs may be wrong, is associated in recent work (for example, Leary and colleagues, 2017) with more careful evaluation of evidence quality.</p>

<div class="fun-fact">
<h4>Myth Check: Backfire Effects</h4>
<p>Wood and Porter (2019) found backfire in very few of 52 issues tested with over 10,000 participants; subsequent reviews describe backfire as rare. Corrections typically shift beliefs toward accuracy, even when they shift attitudes and votes less. Belief and identity can come apart.</p>
</div>

<h3>Regulation under load</h3>
<p>Monitoring and control both draw on attention, and they are often the first things to slip under deadline pressure, poor sleep or stress. That is a design problem, not a character problem. Build regulation into structures that do not depend on remembering in the moment: a fixed weekly review, a checklist at the end of each writing session (What did I finish? What is unclear? What is the next concrete step?), and agreed check-ins with an advisor or peer. Externalizing monitoring in this way also helps you notice the second failure mode, accurate monitoring that is never acted on, because the written record makes the gap visible. When a review shows the same obstacle three times, treat that as evidence that the plan, not your effort, needs to change.</p>

<div class="activity-box">
<h4>Exercise: Pre-Mortem and Prediction Register</h4>
<p>For your current major project, run a pre-mortem (imagine it went badly a year from now and list why), then log five probabilistic predictions about milestones with dates. Score them with a simple Brier score when they resolve, and record what you updated and why.</p>
</div>

<div class="chapter-summary">
<h4>Key Takeaways</h4>
<ul>
<li>Regulation depends on accurate monitoring and on acting on it.</li>
<li>Use reference classes, generation tests and post-mortems.</li>
<li>Measure calibration with proper scoring rules; treat Dunning-Kruger cautiously.</li>
<li>Update proportionally to evidence; practice actively open-minded thinking.</li>
</ul>
</div>

<div class="reflection-question">
<h4>Write It in Your Journal</h4>
<p>1. Where does my monitoring tell me something that I then fail to act on, and what would close that gap?</p>
<p>2. What did my pre-mortem reveal, and how confident am I in each milestone?</p>
<p>3. What is a professional belief I hold with high confidence, and what evidence would lower it?</p>
</div>
</div>`,

        PHD: `<div class="lesson-content">
<h2>Control, Calibration and Belief Revision: Evidence and Open Problems</h2>

<p>This lesson treats metacognitive regulation as a control problem, reviews the measurement of confidence and calibration, and examines the empirical literature on belief updating, with attention to replication and methodological debates that bear on how researchers should regulate their own inquiry.</p>

<h3>Monitoring-control relations</h3>
<p>In the Nelson-Narens framework, monitoring outputs feed control decisions. Study-time allocation research tests this link: the discrepancy-reduction view predicts allocation to the least-learned items, while Metcalfe and Kornell's region of proximal learning model predicts allocation to items judged close to mastery, with a shift toward harder items as learning progresses. Evidence supports context-dependent allocation shaped by time pressure and goals (Son and Metcalfe; Dunlosky and Thiede). Two failure points follow: biased monitoring (cue-driven illusions) and monitoring-control dissociation, where accurate judgments do not change behavior. Self-regulated learning models (Zimmerman; Winne and Hadwin) embed these processes in motivational and contextual cycles; interventions that train planning, monitoring and evaluation show positive average effects on achievement in school-based meta-analyses (Dignath and Büttner, 2008), with heterogeneity by age and implementation.</p>

<h3>Measuring calibration and sensitivity</h3>
<p>Calibration curves and Brier scores (with Murphy's decomposition into reliability, resolution and uncertainty) remain standard in judgment research. Meta-d' (Maniscalco and Lau, 2012) and related type 2 signal detection measures separate sensitivity from bias. The hard-easy effect is partly attributable to item selection and regression (Juslin and colleagues), a reminder that classic overconfidence findings can be shaped by design.</p>
<p>The Dunning-Kruger effect illustrates the point. Kruger and Dunning (1999) reported large overestimation among bottom-quartile performers. Krueger and Mueller (2002) and later Nuhfer and colleagues (2016) and Gignac and Zajenkowski (2020) showed that regression and the better-than-average effect reproduce much of the quartile plot even with simulated data; analyses using methods robust to these artifacts find smaller and less consistent effects. Recent work debates whether residual metacognitive deficits among low performers are substantive. The case is a useful model of how an intuitive effect can outgrow its evidence.</p>
<p>Confidence-accuracy relations depend on conditions. Wixted and Wells (2017) concluded that initial eyewitness confidence under pristine procedures is highly diagnostic, while post-identification feedback inflates later confidence. The hypercorrection effect (Butterfield and Metcalfe, 2001) shows high-confidence errors are preferentially corrected, with proposed explanations involving surprise-driven attention and prior domain knowledge.</p>

<h3>Belief updating</h3>
<p>Normative Bayesian updating provides a benchmark against which conservatism (Edwards) and base-rate neglect (Kahneman and Tversky) were documented; ecological critiques (Gigerenzer and Hoffrage) showed that natural-frequency formats substantially improve Bayesian reasoning. Confirmation bias (Nickerson, 1998) and motivated reasoning (Kunda, 1990) describe asymmetric evidence processing, though debates continue about how much apparent bias is rational given differing priors and source trust.</p>
<p>Forecasting tournaments offer rare large-scale accuracy data. Mellers and colleagues (2014, 2015) found that training in probabilistic reasoning, teaming and tracking top performers improved accuracy, and that superforecasters were distinguished by frequent, granular updating and higher actively open-minded thinking. On misinformation, Wood and Porter (2019) and subsequent reviews found backfire effects to be rare, with corrections producing modest, sometimes decaying, shifts toward accuracy.</p>

<div class="fun-fact">
<h4>Open Questions</h4>
<p>Is metacognitive ability domain-general? How much training transfers across tasks? How should rational updating be modeled when people reasonably disagree about source reliability? Most studies use short tasks and limited samples, so lab estimates of calibration may not generalize to expert judgment in the field.</p>
</div>

<h3>Regulating inquiry at the group level</h3>
<p>Individual metacognition has limits that institutions can compensate for. Pre-registration makes predictions and analysis plans public before results are known, which constrains hindsight bias and undisclosed flexibility in analysis. Adversarial collaboration, in which researchers who disagree design a study together and agree in advance what results would count against each view (described by Mellers, Hertwig and Kahneman, 2001), turns belief updating into a shared procedure. Red-team reviews and registered reports serve similar purposes. These practices treat good updating less as a personal virtue and more as a property of well-designed systems, which is consistent with the finding that forecasting accuracy improved with teaming and structured feedback rather than with individual brilliance alone.</p>

<h3>Implications for your own research</h3>
<ul>
<li><strong>Pre-register predictions and confidence</strong> to make your own calibration measurable and to limit hindsight bias.</li>
<li><strong>Separate monitoring from control</strong>: schedule decision points at which your evaluations must change your plan.</li>
<li><strong>Seek adversarial review</strong> deliberately; actively open-minded thinking is a practice, not a trait you simply have.</li>
<li><strong>Optional further reading:</strong> Superforecasting (Tetlock and Gardner) and Thinking, Fast and Slow (Kahneman).</li>
</ul>

<div class="chapter-summary">
<h4>Key Takeaways</h4>
<ul>
<li>Regulation fails through biased monitoring or monitoring that does not drive control.</li>
<li>Calibration and sensitivity require proper measures; artifacts can mimic effects.</li>
<li>Dunning-Kruger is smaller and more contested than its popular form.</li>
<li>Good updaters revise often, in small steps, and seek disconfirmation.</li>
</ul>
</div>

<div class="reflection-question">
<h4>Write It in Your Journal</h4>
<p>1. In my current research, where does my monitoring fail to change my plan, and what decision point would fix that?</p>
<p>2. What prediction will I register now, with a confidence level, before my next result?</p>
<p>3. What is the strongest argument against my main hypothesis, and how fairly have I weighed it?</p>
</div>
</div>`
      }
    }
  ],
  activities: [],
  game: {
    id: 'metacognition-game',
    type: 'matching',
    title: 'Thinking About Thinking Match',
    description: 'Match each thinking skill or idea to what it means or an example of it.',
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
    id: 'metacognition-quiz',
    passingScore: 75,
    questions: [
      {
        id: 'meta-q1',
        question: {
          ELEMENTARY: "What does metacognition mean?",
          MIDDLE_SCHOOL: "What is metacognition?",
          HIGH_SCHOOL: "Which pair describes the two main parts of metacognition?",
          UNDERGRADUATE: "How did Schraw and Dennison (1994) divide metacognition?",
          GRADUATE: "In the Nelson and Narens framework, how are the object level and meta level connected?",
          PHD: "What do metacognitive sensitivity, bias and efficiency each describe?"
        },
        options: {
          ELEMENTARY: ["Thinking about your own thinking", "Thinking about cats", "Thinking very fast", "Not thinking at all"],
          MIDDLE_SCHOOL: ["Memorizing facts quickly", "Thinking about your own thinking and checking what you know", "Studying only the night before", "Thinking only about the future"],
          HIGH_SCHOOL: ["Fast thinking and slow thinking", "Left brain and right brain", "Knowing about your thinking, and steering it", "Memory and attention"],
          UNDERGRADUATE: ["Intelligence and effort", "Fluency and familiarity", "Visual and auditory learning", "Knowledge of cognition and regulation of cognition"],
          GRADUATE: ["By emotion and motivation", "By monitoring (information up) and control (adjustments down)", "By working memory alone", "They are not connected"],
          PHD: ["Three names for the same thing", "Reaction time, accuracy and effort", "Whether confidence discriminates right from wrong, overall confidence level, and sensitivity relative to task performance", "Brain regions involved in memory"]
        },
        correctIndex: 0,
        explanation: {
          ELEMENTARY: "Metacognition means watching your own thinking, like a coach watching a game.",
          MIDDLE_SCHOOL: "Metacognition is thinking about your own thinking, including checking whether you really know something.",
          HIGH_SCHOOL: "Researchers split it into metacognitive knowledge (knowing about your thinking) and regulation (planning, monitoring, evaluating).",
          UNDERGRADUATE: "Schraw and Dennison separated knowledge of cognition from regulation of cognition.",
          GRADUATE: "Monitoring sends information from the object level up to the meta level, and control sends adjustments back down.",
          PHD: "Sensitivity is discrimination, bias is overall confidence, and efficiency is sensitivity relative to first-order performance."
        }
      },
      {
        id: 'meta-q2',
        question: {
          ELEMENTARY: "Which is a great way to help something stick in your memory?",
          MIDDLE_SCHOOL: "Which study habit does research support most?",
          HIGH_SCHOOL: "Which two techniques did Dunlosky and colleagues (2013) rate highest?",
          UNDERGRADUATE: "Why do students often prefer rereading even though it is less effective?",
          GRADUATE: "What did Roediger and Karpicke (2006) find?",
          PHD: "How does Koriat's cue-utilization account explain illusions of learning?"
        },
        options: {
          ELEMENTARY: ["Look at it once and walk away", "Close the book, try to remember, then check", "Only read it again and again", "Color it in with a marker"],
          MIDDLE_SCHOOL: ["Highlighting every line", "Quizzing yourself and spacing study over days", "Rereading the chapter three times the night before", "Studying in your favorite learning style"],
          HIGH_SCHOOL: ["Highlighting and rereading", "Practice testing and distributed practice", "Summarizing and keyword mnemonics", "Listening to music and highlighting"],
          UNDERGRADUATE: ["It is actually the best method", "It increases fluency, which feels like learning", "Professors require it", "It works best for visual learners"],
          GRADUATE: ["Restudy beat retrieval on a one-week test", "Retrieval practice beat restudy at one week, though restudy raised predicted recall", "There was no difference between methods", "Both methods produced identical confidence"],
          PHD: ["Judgments are direct readouts of memory strength", "Judgments are inferred from cues such as fluency, which can be dissociated from learning", "Monitoring is always accurate in adults", "Only intrinsic item difficulty affects judgments"]
        },
        correctIndex: 1,
        explanation: {
          ELEMENTARY: "Trying to remember, then checking, makes memories stronger than just reading again.",
          MIDDLE_SCHOOL: "Self-testing and spacing are among the best-supported study habits.",
          HIGH_SCHOOL: "Practice testing and distributed practice earned the highest rating; highlighting and rereading were rated low.",
          UNDERGRADUATE: "Rereading makes material feel familiar and fluent, which people mistake for knowing it.",
          GRADUATE: "Repeated retrieval produced better delayed recall, even though restudy made people predict they would do better.",
          PHD: "Koriat argued judgments are inferences from cues like fluency, so conditions that boost fluency without boosting learning create illusions."
        }
      },
      {
        id: 'meta-q3',
        question: {
          ELEMENTARY: "What are the three steps for doing a task well?",
          MIDDLE_SCHOOL: "What does it mean to be calibrated?",
          HIGH_SCHOOL: "What is the hypercorrection effect?",
          UNDERGRADUATE: "What is a fair summary of later research on the Dunning-Kruger effect?",
          GRADUATE: "What did Wixted and Wells (2017) conclude about eyewitness confidence?",
          PHD: "What did reanalyses by Nuhfer and colleagues and by Gignac and Zajenkowski show about the classic Dunning-Kruger plot?"
        },
        options: {
          ELEMENTARY: ["Rush, skip, stop", "Guess, hope, forget", "Plan, check, look back", "Wait, wait, wait"],
          MIDDLE_SCHOOL: ["Always feeling very sure", "Never feeling sure", "Your confidence matches how much you really know", "Getting every answer right"],
          HIGH_SCHOOL: ["Correcting other people too much", "Confident mistakes are less likely to be fixed", "Errors made with high confidence are more likely to be corrected after feedback", "Feeling sure always means you are right"],
          UNDERGRADUATE: ["It was proven false in every study", "It shows that ignorant people are always the most confident", "Much of the classic pattern can come from statistical artifacts, so the real effect is smaller and more nuanced", "It only applies to experts"],
          GRADUATE: ["Confidence is never related to accuracy", "Later confidence is the most reliable", "Initial confidence under fair procedures is diagnostic; later confidence is inflated", "Confidence matters only in children"],
          PHD: ["The plot cannot be reproduced at all", "It applies only to humor tests", "Regression to the mean and the better-than-average effect reproduce much of it, even with simulated data", "It proves low performers have no metacognition"]
        },
        correctIndex: 2,
        explanation: {
          ELEMENTARY: "Plan before you start, check while you work, and look back when you finish.",
          MIDDLE_SCHOOL: "Being calibrated means your confidence fits how often you are actually right.",
          HIGH_SCHOOL: "Butterfield and Metcalfe found high-confidence errors are more likely to be fixed after feedback, perhaps because the surprise grabs attention.",
          UNDERGRADUATE: "Reanalyses show regression and the better-than-average effect explain much of the classic pattern; the popular meme overstates it.",
          GRADUATE: "Initial confidence collected under unbiased procedures carries real information about accuracy; later confidence is contaminated by feedback.",
          PHD: "These analyses show artifacts can produce much of the quartile plot, so remaining effects are smaller and debated."
        }
      },
      {
        id: 'meta-q4',
        question: {
          ELEMENTARY: "You felt sure about an answer, but it was wrong. What is a helpful way to think about it?",
          MIDDLE_SCHOOL: "What do good thinkers do when they get new evidence?",
          HIGH_SCHOOL: "What did Tetlock and colleagues find about the most accurate forecasters?",
          UNDERGRADUATE: "What is actively open-minded thinking?",
          GRADUATE: "What did Wood and Porter (2019) find about the backfire effect?",
          PHD: "Which factors did Mellers and colleagues associate with better forecasting accuracy?"
        },
        options: {
          ELEMENTARY: ["I should never answer again", "Being wrong is bad", "Nobody is ever wrong", "Great, now I learned something new"],
          MIDDLE_SCHOOL: ["Ignore it if it disagrees with them", "Never change their minds", "Change their minds about everything instantly", "Update their beliefs, like updating a map when a road closes"],
          HIGH_SCHOOL: ["They never changed their minds", "They relied on gut feelings only", "They made one big prediction and stuck with it", "They updated their estimates often, in small steps"],
          UNDERGRADUATE: ["Agreeing with everyone", "Having no opinions", "Only reading sources you agree with", "Seeking evidence against your view and weighing it fairly"],
          GRADUATE: ["Corrections usually strengthen false beliefs", "Corrections have no effect", "Backfire happened on most issues", "Backfire was rare, and corrections generally increased accuracy"],
          PHD: ["Higher confidence and fewer updates", "Avoiding teams", "Relying on single expert opinions", "Probabilistic reasoning training, teaming, and frequent granular updating with actively open-minded thinking"]
        },
        correctIndex: 3,
        explanation: {
          ELEMENTARY: "Finding out you were wrong means you just learned something. That is a good thing.",
          MIDDLE_SCHOOL: "Good thinkers update their beliefs when new evidence comes in.",
          HIGH_SCHOOL: "The best forecasters updated often and in small steps as new information arrived.",
          UNDERGRADUATE: "Jonathan Baron's term describes seeking out evidence against your current view and giving it fair weight.",
          GRADUATE: "Across 52 issues and more than 10,000 participants, backfire was rare; corrections usually moved people toward accuracy.",
          PHD: "Training, teaming and frequent, granular updating, along with actively open-minded thinking, distinguished accurate forecasters."
        }
      }
    ]
  },
  externalResources: [
    { title: 'Columbia University Center for Teaching and Learning: Metacognition', url: 'https://ctl.columbia.edu/resources-and-technology/resources/metacognition', type: 'article' },
    { title: 'University of Waterloo Centre for Teaching Excellence: Teaching Metacognitive Skills', url: 'https://uwaterloo.ca/centre-for-teaching-excellence/catalogs/tip-sheets/teaching-metacognitive-skills', type: 'tool' },
    { title: 'Association for Psychological Science: Which Study Strategies Make the Grade?', url: 'https://www.psychologicalscience.org/news/releases/which-study-strategies-make-the-grade.html', type: 'article' },
    { title: 'Stanton, Sebesta and Dunlosky (2021): Fostering Metacognition to Support Student Learning and Performance (CBE Life Sciences Education, via NIH PubMed Central)', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8734377', type: 'research' }
  ]
}
