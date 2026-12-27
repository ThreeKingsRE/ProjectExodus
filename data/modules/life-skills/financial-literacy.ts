// Life Skills: Financial Literacy: How Money Works
import type { Module } from '@/types/modules'

export const financialLiteracy: Module = {
  id: 'life-skills-financial-literacy',
  slug: 'financial-literacy',
  title: 'Financial Literacy: How Money Works',
  description: {
    ELEMENTARY: 'Learn how people earn money, how to choose between needs and wants, and how saving and sharing help you and others.',
    MIDDLE_SCHOOL: 'Learn how earning, budgeting and saving work, how interest can grow or cost money, and how to spot money tricks.',
    HIGH_SCHOOL: 'Read a paycheck, build a budget and emergency fund, understand interest and credit scores, and protect yourself from scams.',
    UNDERGRADUATE: 'Master cash flow, budgeting, compounding, credit and debt, scams and net worth, with the behavioral research behind money habits.',
    GRADUATE: 'Apply household finance and behavioral economics research to budgeting, saving, credit, fraud and personal balance sheets.',
    PHD: 'Examine the evidence on financial literacy, behavioral interventions and consumer credit markets, and the limits of education alone.'
  },
  topic: 'life-skills',
  category: 'MONEY AND LIFE',
  classroom: 'practical-skills',
  icon: 'Coins',
  color: 'terra',
  duration: { ELEMENTARY: 25, MIDDLE_SCHOOL: 35, HIGH_SCHOOL: 45, UNDERGRADUATE: 60, GRADUATE: 75, PHD: 90 },
  isMasterclass: false,
  lessons: [
    {
      id: 'financial-literacy-lesson-1',
      title: 'Earning, Spending Choices, Budgets and Saving',
      order: 1,
      duration: 20,
      content: {
        ELEMENTARY: `<div class="lesson-content">
<h2>Where Money Comes From and Where It Goes</h2>

<p>A girl and her grandpa set up a lemonade stand. They buy lemons, sugar and cups. People stop by and pay for a cup. At the end of the day, they count the coins in the jar. They earned that money by doing work and making something people wanted.</p>

<h3>Earning</h3>
<p>Most grown-ups earn money by working at a job. Kids can sometimes earn a little too, by doing extra chores or selling something they made. Earning takes time and effort, so money is worth taking care of.</p>

<h3>Needs and wants</h3>
<p>A <strong>need</strong> is something you must have to be safe and healthy, like food, water, a home and clothes for the weather. A <strong>want</strong> is something nice to have, like a toy, a treat or a new game. Wants are not bad. It just helps to take care of needs first.</p>

<div class="image-placeholder" data-caption="Three jars labeled Spend, Save and Share">
[Image: Three clear jars on a shelf labeled Spend, Save and Share, each with a few coins inside]
</div>

<h3>Spend, Save, Share</h3>
<p>One way to plan is with three jars:</p>
<ul>
<li><strong>Spend:</strong> money for things you choose now.</li>
<li><strong>Save:</strong> money you keep for something bigger later.</li>
<li><strong>Share:</strong> money or time you give to help others.</li>
</ul>
<p>If you save $2 every week, after 10 weeks you will have $20. Small steps add up.</p>

<div class="key-concept">
<h4>Remember</h4>
<p>People earn money by working. Taking care of needs, saving a little and sharing a little are smart choices.</p>
</div>

<div class="reflection-question">
<h4>In My Journal</h4>
<p>1. What is one need and one want I have right now?</p>
<p>2. What would I like to save up for, and how many weeks might it take?</p>
<p>3. Who is someone I could share with or help this week?</p>
</div>
</div>`,

        MIDDLE_SCHOOL: `<div class="lesson-content">
<h2>Earning, Choosing and Planning Your Money</h2>

<p>A boy gets $20 for his birthday and earns another $15 walking a neighbor's dog. He is excited to spend it all on a video game. Then he remembers his bike tire is flat and his friend's birthday is next week. Suddenly $35 has a lot of jobs to do. Planning helps him choose.</p>

<h3>How people earn money</h3>
<p>Most adults earn <strong>income</strong> from a job, either an hourly wage (money per hour worked) or a salary (a set amount per year). Some people run their own business. When you get a job, the amount you earn before anything is taken out is called <strong>gross pay</strong>. The amount you actually take home is <strong>net pay</strong>. Part of the difference goes to taxes that pay for things like roads, schools and Social Security.</p>

<h3>Needs and wants</h3>
<p><strong>Needs</strong> keep you safe and healthy: food, housing, basic clothing, transportation to school or work. <strong>Wants</strong> make life more fun: snacks, games, the newest shoes. Some things can be both: you need shoes, but you might want a fancy pair. Asking "Is this a need or a want?" before buying helps you spend on purpose.</p>

<h3>A simple budget</h3>
<p>A <strong>budget</strong> is a plan for your money before you spend it. Write down what comes in, then decide where each dollar goes. The boy's plan could look like this:</p>
<ul>
<li>Fix the bike tire: $8</li>
<li>Friend's birthday gift: $10</li>
<li>Save toward the game: $12</li>
<li>Spend on a snack now: $5</li>
</ul>
<p>He still gets the game, just a few weeks later.</p>

<h3>Saving for surprises</h3>
<p>Adults keep an <strong>emergency fund</strong>: money set aside for things they did not plan for, like a car repair or a doctor bill. The Consumer Financial Protection Bureau (CFPB), a government agency that helps people with money, says even a small amount of savings gives some security. You can practice by keeping a small "surprise" fund too.</p>

<div class="activity-box">
<h4>Try This: One-Week Money Log</h4>
<p>For one week, write down any money you get and anything you spend. At the end, circle the needs and underline the wants. What do you notice?</p>
</div>

<div class="key-concept">
<h4>Key Idea</h4>
<p>Know what comes in, decide where it goes, and save some first. A plan turns money into choices instead of surprises.</p>
</div>

<div class="reflection-question">
<h4>Write It in Your Journal</h4>
<p>1. What is one money goal I have, and how much do I need for it?</p>
<p>2. If I had $30, how would I split it between needs, wants, saving and sharing?</p>
<p>3. When have I bought something and later wished I had waited? What helped or got in the way?</p>
</div>
</div>`,

        HIGH_SCHOOL: `<div class="lesson-content">
<h2>Paychecks, Budgets and Building a Cushion</h2>

<p>Your first job brings a new kind of freedom and a new set of questions. Why is the paycheck smaller than you expected? How much should you save? What happens when your phone breaks the same week rent or a car payment is due? This lesson covers the basics that make those moments easier.</p>

<h3>Reading a paycheck</h3>
<p>Say you earn $15 an hour and work 20 hours in a week. Your <strong>gross pay</strong> is $300. Before it reaches you, several amounts are usually withheld:</p>
<ul>
<li><strong>Social Security and Medicare</strong> (often called FICA): for most employees, 6.2% and 1.45% of wages. On $300, that is $18.60 and $4.35.</li>
<li><strong>Federal income tax</strong>, based on your earnings and the W-4 form you fill out when hired. Many students with low earnings have little withheld.</li>
<li><strong>State and local taxes</strong>, which vary by where you live and work.</li>
<li>Sometimes benefits, such as health insurance or retirement contributions, at jobs that offer them.</li>
</ul>
<p>What remains is your <strong>net pay</strong>, or take-home pay. Budget from net pay, not gross. Rules for taxes differ by situation, so check your pay stub and ask your employer or a trusted adult if something looks wrong.</p>

<h3>Needs, wants and the gray zone</h3>
<p>Needs are essentials; wants are extras. Many purchases sit in between: you need a phone for work and school, but the latest model is a want. A useful habit is a <strong>waiting rule</strong>: for any unplanned want over a set amount, wait 24 or 48 hours before buying. Many urges fade, and the ones that stay are probably worth it.</p>

<h3>Building a budget</h3>
<p>A budget is a plan for every dollar of take-home pay. One simple starting point:</p>
<ol>
<li>List your monthly net income.</li>
<li>List fixed costs (phone bill, transportation, subscriptions).</li>
<li>Set an amount for flexible costs (food out, entertainment, clothes).</li>
<li>Pay yourself first: move savings out right after payday.</li>
<li>Track for a month, then adjust.</li>
</ol>
<p>Some people use rules of thumb such as splitting income among needs, wants and savings. These can help you start, but your real numbers matter more than any formula.</p>

<h3>The emergency fund</h3>
<p>The CFPB describes an emergency fund as cash set aside for unplanned expenses or financial emergencies, such as car repairs, medical bills or lost income. Without one, a small shock can turn into credit card debt. The CFPB suggests basing your goal on the surprise costs you have actually faced, and notes that even a small amount helps. Its tips include setting a specific goal, saving automatically, saving part of any windfall (like a gift or tax refund) and celebrating milestones. A bank or credit union account is generally one of the safest places to keep it.</p>

<div class="fun-fact">
<h4>Did You Know?</h4>
<p>Deposits at banks insured by the FDIC are protected up to $250,000 per depositor, per insured bank, for each account ownership category. That is why a federally insured bank or credit union is a safer place for savings than a shoebox.</p>
</div>

<div class="activity-box">
<h4>Try This: Build a Starter Budget</h4>
<p>Use your real or expected monthly income. Fill in fixed costs, flexible costs and a savings line. If the numbers do not balance, what is one change you could make?</p>
</div>

<div class="key-concept">
<h4>Key Concept</h4>
<p>Budget from take-home pay, save first, and build an emergency cushion. These three habits make every other money goal easier.</p>
</div>

<div class="reflection-question">
<h4>Write It in Your Journal</h4>
<p>1. What is my take-home income each month (or what do I expect it to be), and where does most of it go?</p>
<p>2. What is my first emergency fund goal, based on a surprise cost I or my family have faced?</p>
<p>3. What is one want I keep buying on impulse, and what waiting rule could I try?</p>
</div>
</div>`,

        UNDERGRADUATE: `<div class="lesson-content">
<h2>Cash Flow, Budgeting Systems and Saving Behavior</h2>

<p>Personal finance is less about math than about systems. The arithmetic of a budget is simple; living by it is hard because income is uneven, expenses are lumpy and human attention is limited. This lesson covers income, budgeting, saving and emergency funds, along with research on why people struggle with them and what helps.</p>

<h3>Income and the paycheck</h3>
<p>Gross pay is what you earn before deductions; net pay is what arrives in your account. Typical withholdings include Social Security (6.2% of wages up to an annual cap) and Medicare (1.45%), federal income tax based on your W-4, state and local taxes where they apply, and any pre-tax benefits. Freelance and gig income usually has no withholding, so you are responsible for setting money aside for taxes. Rules vary, so use official guidance or a qualified professional for your own situation; this lesson is general education, not tax advice.</p>

<h3>Needs, wants and opportunity cost</h3>
<p>Every dollar spent on one thing is a dollar not available for anything else. Economists call the best alternative you give up the <strong>opportunity cost</strong>. Framing a purchase as "this coffee habit equals a month of my emergency fund goal" makes opportunity cost visible. The point is not to eliminate wants but to choose them deliberately.</p>

<h3>Budgeting systems</h3>
<ul>
<li><strong>Zero-based budgeting:</strong> assign every dollar of net income a job (spending, saving, debt payment) until nothing is unassigned.</li>
<li><strong>Percentage rules:</strong> allocate fixed shares to needs, wants and saving. Simple, but may not fit high-cost areas or low incomes.</li>
<li><strong>Envelope or category systems:</strong> separate accounts or digital "envelopes" for categories, which make limits concrete.</li>
<li><strong>Pay-yourself-first:</strong> automate savings on payday, then spend what remains freely.</li>
</ul>
<p>The best system is the one you will keep using. Review monthly and plan for irregular expenses (car registration, textbooks, gifts) by dividing their annual cost by 12 and saving that amount each month.</p>

<h3>Emergency savings</h3>
<p>The CFPB recommends an emergency fund for unplanned expenses and lost income, and suggests sizing it from your own history of surprise costs rather than a single universal number. Many financial educators suggest working toward several months of essential expenses over time, but a first goal of a few hundred dollars already protects against many small shocks. The Federal Reserve's annual Survey of Household Economics and Decisionmaking regularly asks adults how they would cover an unexpected $400 expense, and a substantial share report that they could not cover it with cash or its equivalent. That finding shows how common financial fragility is, and why the first small cushion matters.</p>

<h3>Why saving is hard, and what helps</h3>
<p>Behavioral economics offers several explanations:</p>
<ul>
<li><strong>Present bias:</strong> people weigh immediate rewards more heavily than future ones, a pattern modeled by economist David Laibson and others.</li>
<li><strong>Inertia:</strong> people tend to stay with defaults. Brigitte Madrian and Dennis Shea (2001) found that automatic enrollment sharply raised retirement plan participation among new employees.</li>
<li><strong>Precommitment:</strong> Richard Thaler and Shlomo Benartzi's "Save More Tomorrow" design (2004) let workers commit in advance to saving part of future raises, which substantially increased saving rates.</li>
</ul>
<p>The practical lesson: design your environment so the good choice is automatic. Schedule a transfer to savings on payday, keep savings in a separate account, and decide in advance what counts as an emergency.</p>

<h3>Banking basics</h3>
<p>Most budgeting systems rest on two accounts: a checking account for everyday spending and bills, and a separate savings account for goals and emergencies. Deposits at insured banks are covered by the FDIC, and at federally insured credit unions by the NCUA, generally up to $250,000 per depositor per institution for each ownership category. When you automate transfers, the CFPB advises watching your balance so that a transfer does not trigger an overdraft fee. Compare accounts on monthly fees, minimum balance requirements, overdraft policies and the interest rate on savings. Those features, more than branding, determine what an account costs you.</p>

<div class="key-concept">
<h4>Key Concept: Systems Over Willpower</h4>
<p>Automation, defaults and precommitment work with human nature rather than against it. A budget that runs itself is more reliable than one that depends on daily discipline.</p>
</div>

<div class="activity-box">
<h4>Try This: Irregular Expense Map</h4>
<p>List every expense you expect in the next 12 months that does not come monthly. Add them up, divide by 12, and compare that number with what you currently set aside.</p>
</div>

<div class="reflection-question">
<h4>Write It in Your Journal</h4>
<p>1. Which budgeting system fits my income and personality best, and why?</p>
<p>2. What is my emergency fund target, how did I size it, and what automatic step will I set up this week?</p>
<p>3. Where does present bias show up in my spending, and what default could I change?</p>
</div>
</div>`,

        GRADUATE: `<div class="lesson-content">
<h2>Household Finance: Income, Budgeting and the Behavioral Economics of Saving</h2>

<p>Household finance studies how people actually manage money, often in contrast with how standard models predict they should. This lesson treats budgeting and saving as design problems, drawing on evidence about income volatility, financial fragility, defaults and mental accounting. It is general education, not individual tax, legal or investment advice.</p>

<h3>Income and its volatility</h3>
<p>Many households face unstable income: hourly schedules that change week to week, seasonal work, gig platforms and commissions. Volatility makes fixed monthly budgets fragile and raises the value of liquid savings. Payroll basics still apply: gross pay minus withholdings for Social Security (6.2% up to the wage base), Medicare (1.45%), federal, state and local income taxes and pre-tax benefits equals net pay. Self-employment shifts the burden of setting aside taxes onto the earner.</p>

<h3>Financial fragility</h3>
<p>The Federal Reserve's Survey of Household Economics and Decisionmaking (SHED) has asked since 2013 how adults would handle an unexpected $400 expense. A persistent share report they could not cover it with cash or its equivalent, relying instead on credit, borrowing from family, selling something or being unable to pay. The CFPB's work on emergency savings emphasizes that even small liquid reserves reduce reliance on high-cost credit and help households absorb shocks.</p>

<h3>Mental accounting and budgets</h3>
<p>Richard Thaler's concept of <strong>mental accounting</strong> describes how people sort money into categories and treat it differently depending on its label, even though money is fungible. Standard theory treats this as an error, but labeled accounts can also serve as commitment devices. Budgeting systems like envelopes and zero-based plans work partly by harnessing mental accounting deliberately.</p>

<h3>Present bias and commitment</h3>
<p>Quasi-hyperbolic discounting models (Laibson, 1997) capture the tendency to prefer immediate rewards and to plan to save "starting next month." The behavioral evidence supports several tools:</p>
<ul>
<li><strong>Defaults:</strong> Madrian and Shea (2001) showed automatic enrollment greatly increased 401(k) participation, though many employees stayed at the default contribution rate.</li>
<li><strong>Precommitment to future increases:</strong> Thaler and Benartzi's Save More Tomorrow (2004) raised average saving rates by tying increases to future raises, sidestepping loss aversion.</li>
<li><strong>Commitment accounts:</strong> field experiments in several countries have found that some people voluntarily choose accounts that restrict withdrawals, consistent with awareness of their own present bias.</li>
</ul>

<h3>Scarcity and cognition</h3>
<p>Anandi Mani, Sendhil Mullainathan, Eldar Shafir and Jiaying Zhao (2013, <em>Science</em>) reported that financial worries reduced performance on cognitive tasks, suggesting that scarcity consumes mental bandwidth. Later replication attempts have produced mixed results, so the size of the effect is debated. The broader point remains useful for design: financial systems that require constant attention will tend to break down exactly when people are under the most strain.</p>

<h3>Goals, values and giving</h3>
<p>A budget is also a statement of values. Research on goal setting suggests that specific, written goals with deadlines are more likely to be acted on than vague intentions, and labeled savings accounts tie money to those goals. Giving belongs in the plan too. Elizabeth Dunn, Lara Aknin and Michael Norton (2008, <em>Science</em>) found that people who were asked to spend money on others reported greater happiness than those asked to spend on themselves, and later cross-cultural work led by Aknin found similar patterns, though effect sizes in later studies are often smaller than in the original. A budget that includes a sharing line, even a small one, can support both well-being and community.</p>

<div class="key-concept">
<h4>Key Concept: Design for Bad Weeks</h4>
<p>A good household finance system works on your worst week, not your best. Automate essentials and savings, keep a liquid buffer, and reduce the number of decisions that must be made under stress.</p>
</div>

<h3>Measuring financial well-being</h3>
<p>The CFPB developed a Financial Well-Being Scale that measures how people feel about their control over finances, their capacity to absorb shocks, their progress toward goals and their freedom to make choices. It reframes the goal of financial education from knowledge alone to security and freedom, which is a helpful lens for personal goal-setting too.</p>

<div class="fun-fact">
<h4>Optional Further Reading</h4>
<p>Popular books on money mindset are widely read. If you explore them, compare their claims with the research here and with official consumer guidance, since some popular frameworks use terms differently from economists and accountants.</p>
</div>

<div class="reflection-question">
<h4>Write It in Your Journal</h4>
<p>1. How volatile is my income, and how should that change the size of my emergency buffer?</p>
<p>2. Which mental accounts do I already keep, and which could I create deliberately as commitment devices?</p>
<p>3. If I rated myself on the four parts of financial well-being (control, shock capacity, goals, freedom of choice), which needs the most attention, and what is one step to improve it?</p>
</div>
</div>`,

        PHD: `<div class="lesson-content">
<h2>Financial Capability: Evidence on Knowledge, Behavior and Choice Architecture</h2>

<p>Financial literacy is widely promoted as a solution to poor household financial outcomes. The research picture is more complicated. This lesson reviews measurement of financial literacy, the evidence on education and on behavioral interventions, and debates over the relative roles of individual capability and the structure of financial markets. It is general education and does not offer tax, legal or investment advice.</p>

<h3>Measuring financial literacy</h3>
<p>Annamaria Lusardi and Olivia Mitchell developed three widely used questions on compound interest, inflation and risk diversification. In their 2014 <em>Journal of Economic Literature</em> review, they documented low performance across many countries, with large gaps by age, gender, education and income, and strong correlations between literacy and outcomes such as retirement planning, wealth and use of high-cost credit. Correlation is not causation: literacy may proxy for numeracy, cognitive ability, patience or family background, and reverse causation is plausible (people who have money may learn about it).</p>

<h3>Exponential growth bias</h3>
<p>Victor Stango and Jonathan Zinman (2009, <em>Journal of Finance</em>) showed that many people underestimate how quickly balances grow under compounding, and that this bias predicts borrowing more and saving less. It is a specific, measurable cognitive error that connects directly to both savings and debt decisions covered in the next lesson.</p>

<h3>Does financial education work?</h3>
<p>Daniel Fernandes, John Lynch and Richard Netemeyer (2014, <em>Management Science</em>) meta-analyzed financial education studies and found that interventions explained a very small share of variance in financial behaviors, with effects decaying over time. They argued for "just-in-time" education delivered close to a decision. A later meta-analysis of randomized trials by Tim Kaiser, Annamaria Lusardi, Lukas Menkhoff and Carly Urban (2022, <em>Journal of Financial Economics</em>) found positive average effects on both knowledge and behavior, of a size comparable to education interventions in other domains. The difference partly reflects study selection: the later analysis focused on experiments, which are fewer but less confounded. A reasonable synthesis is that well-designed education helps modestly, works best when timely and practical, and is not sufficient by itself.</p>

<h3>Choice architecture</h3>
<p>Behavioral interventions often produce larger behavior changes than education. Automatic enrollment (Madrian and Shea, 2001) and Save More Tomorrow (Thaler and Benartzi, 2004) changed saving dramatically with no change in knowledge. But defaults carry tradeoffs: participants may anchor on default rates or allocations that are not ideal for them. The design question shifts from "What do people know?" to "Which environments make good outcomes easy and costly mistakes hard?"</p>

<h3>Scarcity, stress and bandwidth</h3>
<p>Mani and colleagues (2013) argued that financial scarcity taxes cognitive bandwidth. Subsequent replications have been mixed, and the effect size remains contested. The hypothesis nonetheless highlights a methodological concern for the literature: outcomes attributed to low literacy may partly reflect constraints and stress rather than knowledge deficits.</p>

<h3>Evidence from school mandates</h3>
<p>State requirements for personal finance education in high school offer natural experiments. Meta Brown, John Grigsby, Wilbert van der Klaauw, Jaya Wen and Basit Zafar (2016, <em>Review of Financial Studies</em>) used credit bureau data and found that rigorously implemented mandates were associated with better debt outcomes among young adults, including improved repayment behavior. Related work by Carly Urban and coauthors reported improved credit outcomes after mandates in several states. These studies suggest that how education is implemented (dedicated courses, trained teachers, timing) matters a great deal, and they help explain why pooled meta-analyses can show small average effects that hide meaningful effects for well-designed programs.</p>

<div class="key-concept">
<h4>Key Concept: Capability Has Two Sides</h4>
<p>Financial capability depends on what a person knows and can do, and on the options and incentives the environment provides. Education, product design, defaults, disclosure and regulation all influence outcomes. Research and policy that address only one side tend to disappoint.</p>
</div>

<h3>Measuring outcomes that matter</h3>
<p>The CFPB Financial Well-Being Scale, developed with psychometric methods, measures subjective security and freedom of choice rather than knowledge. Using well-being alongside behavioral and administrative outcomes (account balances, credit records) gives a fuller picture than test scores alone. Survey data such as the Federal Reserve's SHED provide population baselines for fragility.</p>

<h3>Open questions</h3>
<ul>
<li>Which components of financial education drive behavior change, and how long do effects last?</li>
<li>How do interventions perform for people with volatile income or very limited resources?</li>
<li>When do defaults help on average but harm subgroups, and how should designers weigh that?</li>
<li>How should outcomes be measured so that studies capture well-being, not only short-term behaviors?</li>
</ul>

<div class="reflection-question">
<h4>Write It in Your Journal</h4>
<p>1. Summarize how I reconcile Fernandes et al. (2014) with Kaiser et al. (2022) in one paragraph.</p>
<p>2. Design a study of a "just-in-time" financial intervention: population, timing, outcome measures and comparison group.</p>
<p>3. In my own financial life, which outcomes have changed more because of systems and defaults than because of knowledge?</p>
</div>
</div>`
      }
    },
    {
      id: 'financial-literacy-lesson-2',
      title: 'Interest, Credit, Scams and What You Own',
      order: 2,
      duration: 25,
      content: {
        ELEMENTARY: `<div class="lesson-content">
<h2>Money That Grows, Money You Owe, and Staying Safe</h2>

<p>A boy puts his saved money in a bank account. After a while, he sees a little more money there than he put in. The bank paid him a small amount for keeping his money there. That extra money is called <strong>interest</strong>.</p>

<h3>Interest can help you</h3>
<p>When you save money in a bank, the bank may pay you interest. The longer you save, the more it can grow. It is like planting a seed and watching it grow a little each season.</p>

<h3>Interest can cost you</h3>
<p>When people <strong>borrow</strong> money, they usually have to pay it back plus extra. That extra is interest too, but this time you pay it. So borrowing can make things cost more than their price tag.</p>

<h3>Things you own and things you owe</h3>
<p>Things you <strong>own</strong> are yours, like your bike or the money in your save jar. Money you <strong>owe</strong> is money you have to give back to someone, like if a friend lends you a dollar.</p>

<h3>Watch out for money tricks</h3>
<p>Some people try to trick others to get their money. Be careful if someone:</p>
<ul>
<li>says you won a prize but you have to pay first,</li>
<li>asks for a password or a secret number,</li>
<li>tells you to hurry and not tell anyone.</li>
</ul>
<p>If that happens, stop and tell a grown-up you trust. You are never in trouble for asking.</p>

<div class="key-concept">
<h4>Remember</h4>
<p>Saving can help your money grow. Borrowing costs extra. Keep passwords secret and ask a trusted grown-up when something feels off.</p>
</div>

<div class="reflection-question">
<h4>In My Journal</h4>
<p>1. What is one thing I own that I take good care of?</p>
<p>2. Who are the grown-ups I can tell if a message or a person asks me for money or a password?</p>
<p>3. What is my money goal, and what could I do this month to get closer to it?</p>
</div>
</div>`,

        MIDDLE_SCHOOL: `<div class="lesson-content">
<h2>Interest, Borrowing and Staying Scam-Smart</h2>

<p>Two cousins each get $100. One puts it in a savings account that pays interest. The other lends it to a friend who promises to pay back $100 "sometime." A few years later, the first cousin has a little more than $100. The second is still waiting. Money decisions have results that grow over time.</p>

<h3>Interest working for you</h3>
<p><strong>Interest</strong> is the price of using money. When you save in a bank, the bank pays you interest. With <strong>compound interest</strong>, you earn interest on your interest too. For example, $1,000 earning 5% a year, left alone, grows to about $1,629 in 10 years and about $2,653 in 20 years. Time is the secret ingredient.</p>

<h3>Interest working against you</h3>
<p>When you borrow, you pay interest. Credit cards let people buy now and pay later, but if the full bill is not paid each month, interest is added to what is owed. Federal Reserve data show that in recent years credit card interest rates have averaged around 20% a year or more. Borrowing at those rates can make a $100 purchase cost much more.</p>

<h3>Credit scores in plain words</h3>
<p>When adults borrow, lenders check a <strong>credit score</strong>, a number that estimates how likely someone is to pay back on time. Paying bills on time is the biggest thing that helps. You do not have a credit score yet, but the habits you build now (paying back what you borrow, keeping promises about money) are practice.</p>

<h3>What you own and what you owe</h3>
<p>An <strong>asset</strong> is something you own that has value, like savings or a bike you could sell. A <strong>liability</strong> is something you owe, like money borrowed from a friend. Growing your assets and keeping your liabilities small is a healthy money goal.</p>

<h3>Spotting scams</h3>
<p>The Federal Trade Commission says scams often:</p>
<ul>
<li>pretend to be from a company, the government or someone you know,</li>
<li>say there is a problem or a prize,</li>
<li>push you to act right now,</li>
<li>ask you to pay in a strange way, like gift cards.</li>
</ul>
<p>Never share passwords or codes. Stop and talk with a trusted adult first.</p>

<div class="activity-box">
<h4>Try This: Scam or Safe?</h4>
<p>Read these and decide: (1) A text says you won a free phone; just pay $5 shipping with a gift card. (2) Your school sends a permission slip home with you. (3) A game chat friend asks for your account password to "give you free coins." Which ones show scam signs?</p>
</div>

<div class="key-concept">
<h4>Key Idea</h4>
<p>Interest helps savers and costs borrowers. Paying on time builds trust. Pressure, prizes and secret codes are scam warning signs.</p>
</div>

<div class="reflection-question">
<h4>Write It in Your Journal</h4>
<p>1. If I saved a little every month starting now, what might I want that money for in five years?</p>
<p>2. What assets do I have right now, even small ones, and do I owe anyone anything?</p>
<p>3. What would I do if a message asked me for a password or a gift card, and who would I tell?</p>
</div>
</div>`,

        HIGH_SCHOOL: `<div class="lesson-content">
<h2>Interest, Credit and Protecting What You Build</h2>

<p>Interest is the most powerful idea in personal finance. The same math that grows your savings can grow a debt faster than you expect. Understanding it, along with how credit scores and scams work, will shape your financial life for decades.</p>

<h3>Compound interest working for you</h3>
<p>Compound interest means you earn interest on your original money and on the interest it has already earned. $1,000 at 5% a year grows to about $1,629 after 10 years, $2,653 after 20 and $4,322 after 30. Regular deposits add even more: saving $50 a month for 10 years at 4%, compounded monthly, totals about $7,360 from $6,000 in deposits. A handy shortcut, the <strong>Rule of 72</strong>, estimates doubling time: divide 72 by the interest rate. At 6%, money doubles in about 12 years.</p>

<h3>Compound interest working against you</h3>
<p>Credit cards charge interest on unpaid balances. Federal Reserve data have recently shown average rates above 20% on credit card accounts that are charged interest. If you owe $1,000 at 22% and pay $30 a month, it takes about 52 months to pay off, and you pay roughly $560 in interest. Paying the full statement balance each month avoids interest entirely on most cards. Payday loans and similar short-term loans can cost even more.</p>

<h3>Credit scores</h3>
<p>The CFPB explains that lenders use credit scores to estimate how likely you are to repay. Many scores range from 300 to 850, and a higher score can mean easier approval and lower interest rates. Scores draw on your credit reports from Equifax, Experian and TransUnion. Factors include:</p>
<ul>
<li>how often you have paid late (paying on time has the greatest impact),</li>
<li>how close your balances are to your credit limits (the CFPB notes advice to keep use at no more than 30% of your limit),</li>
<li>how long you have had accounts,</li>
<li>how many accounts you have and how often you apply for new credit.</li>
</ul>
<p>You can get free credit reports from each of the three companies at annualcreditreport.com, the official site. Checking your own report does not hurt your score.</p>

<h3>Assets and liabilities</h3>
<p>An <strong>asset</strong> is something you own that has value: cash, savings, a car, tools for a trade. A <strong>liability</strong> is something you owe: a car loan, a credit card balance, a student loan. <strong>Net worth</strong> is assets minus liabilities. Some popular money books use a narrower definition (an asset puts money in your pocket; a liability takes money out). That lens is useful for thinking about cash flow, but the standard definition is the one banks and accountants use.</p>

<h3>Scams</h3>
<p>The Federal Trade Commission identifies four common signs: scammers pretend to be from an organization you know, say there is a problem or a prize, pressure you to act immediately and insist on a specific payment method such as gift cards, wire transfers, payment apps or cryptocurrency. Real organizations do not ask for your Social Security or bank numbers in an unexpected call, text or email. Do not click links in surprise messages; contact the company using a number or website you look up yourself. Talk to someone you trust before acting. Scams can be reported to the FTC at ReportFraud.ftc.gov.</p>

<div class="key-concept">
<h4>Key Concept</h4>
<p>Time and interest grow savings and debts alike. Pay on time, keep balances low, check your credit report, and slow down whenever someone rushes you about money.</p>
</div>

<div class="reflection-question">
<h4>Write It in Your Journal</h4>
<p>1. Using the Rule of 72, how long would it take money to double at 4%? At 24%? What does that tell me about saving versus carrying a credit card balance?</p>
<p>2. List my assets and liabilities today, even small ones. What is my net worth, and what would I like it to be in a year?</p>
<p>3. What three money goals do I want to set for the next year, and what is the first step for each?</p>
</div>
</div>`,

        UNDERGRADUATE: `<div class="lesson-content">
<h2>Compounding, Credit, Fraud and the Personal Balance Sheet</h2>

<p>College is often when people first take on significant debt and first manage credit on their own. Decisions made now about credit cards, loans and financial safety can follow you for years. This lesson builds practical fluency with compounding, credit, scams and net worth. It is general education, not investment, tax or legal advice.</p>

<h3>The math of compounding</h3>
<p>Future value with annual compounding is principal times (1 + r) raised to the number of years. $1,000 at 5% becomes about $1,629 in 10 years and $2,653 in 20. More frequent compounding increases growth slightly. The Rule of 72 approximates doubling time (72 divided by the rate). The SEC's Investor.gov offers a free compound interest calculator for exploring how deposits, rates and time interact.</p>
<p>Research by Victor Stango and Jonathan Zinman (2009) found that many people underestimate compounding, a pattern called <strong>exponential growth bias</strong>, and that people with stronger bias tend to borrow more and save less. Simply running the numbers corrects much of it.</p>

<h3>Debt and the cost of credit</h3>
<p>The Federal Reserve's consumer credit data have recently shown average rates above 20% on credit card accounts that are charged interest. On a $1,000 balance at 22%, a fixed $30 monthly payment takes about 52 months and costs roughly $560 in interest. Paying only the minimum, which often shrinks as the balance falls, takes longer still. Research by Benjamin Keys and Jialan Wang (2019) found that many cardholders pay exactly or close to the minimum, suggesting the minimum payment acts as an anchor.</p>
<p>Not all debt is the same. Interest rate, whether the rate is fixed or variable, fees, repayment flexibility and what the debt pays for all matter. High-cost short-term products deserve particular caution: CFPB research has found that most payday loans are rolled over or followed by another loan within a short period, so borrowers often pay repeated fees.</p>

<h3>Credit reports and scores</h3>
<p>According to the CFPB, scores estimate the likelihood of repayment; many range from 300 to 850, and people have several scores because lenders and formulas differ. The most important factor is paying on time. Others include credit utilization (keeping balances well below limits, often advised at no more than 30%), length of credit history, the number of accounts and recent applications. Closing old cards can raise utilization. You can get free reports from each nationwide credit reporting company at annualcreditreport.com, and you can dispute errors with both the reporting company and the company that supplied the information.</p>

<h3>Fraud and scams</h3>
<p>The FTC identifies four warning signs: impersonation of a known organization, a claimed problem or prize, pressure to act immediately and insistence on hard-to-reverse payment methods (gift cards, wire transfers, payment apps, cryptocurrency, or depositing a check and sending money back). Common scams aimed at students include fake job offers that send a check and ask you to return part, fake scholarship or loan forgiveness services that charge fees, rental listings for places the "landlord" does not own and romance or investment schemes that build trust before asking for money. Verify independently, never share one-time codes, and report scams to the FTC.</p>

<h3>The personal balance sheet</h3>
<p>Assets (what you own that has value) minus liabilities (what you owe) equals net worth. Many students have negative net worth because of student loans, which is common and not a judgment of character. Tracking net worth quarterly shows direction, which matters more than the starting number. Pair it with a cash flow statement (income minus expenses) to see whether you are moving in the right direction.</p>

<h3>Student loans in brief</h3>
<p>Federal student loans have fixed interest rates set each year by law. For undergraduates, subsidized loans do not accrue interest while you are enrolled at least half-time, while unsubsidized loans accrue interest from the time the money is paid out. Interest that builds up during school can be added to the balance later, so paying even small amounts of interest while in school can lower the total cost. Private loans work differently and may have variable rates. Read the terms of any loan, and use official federal student aid resources for details about your own loans.</p>

<div class="key-concept">
<h4>Key Concept: Rates, Time and Behavior</h4>
<p>Compounding rewards patience on the saving side and punishes delay on the borrowing side. The most effective personal finance moves are often simple: pay balances in full, automate payments, and run the numbers before committing.</p>
</div>

<div class="reflection-question">
<h4>Write It in Your Journal</h4>
<p>1. Calculate how long one of my current or expected debts would take to repay at its rate and my planned payment. What change would cut that time in half?</p>
<p>2. Draft my personal balance sheet. What is one asset I want to build and one liability I want to reduce this year?</p>
<p>3. Which scam type am I most likely to encounter, and what is my personal rule for verifying before I act?</p>
</div>
</div>`,

        GRADUATE: `<div class="lesson-content">
<h2>Consumer Credit, Compounding and Fraud: Evidence for Better Decisions</h2>

<p>Consumer credit markets are where small cognitive biases and product design choices produce large financial consequences. This lesson connects the mechanics of compounding and credit scoring with research on borrowing behavior, regulation and fraud, and closes with the personal balance sheet as a planning tool. It is general education, not investment, tax or legal advice.</p>

<h3>Compounding and its misperception</h3>
<p>Future value grows exponentially with time and rate. Stango and Zinman (2009, <em>Journal of Finance</em>) documented exponential growth bias, the tendency to linearize exponential growth, and showed it predicts higher borrowing, lower saving and choosing loans with shorter maturities and higher payments. Interventions that display total cost over time, or that calculate payoff horizons, directly target this bias.</p>

<h3>Credit card markets</h3>
<p>The Federal Reserve's G.19 consumer credit release has recently reported average credit card rates above 20%, a little higher for accounts assessed interest. Revolving balances at these rates compound quickly. Behavioral findings:</p>
<ul>
<li><strong>Minimum payment anchoring:</strong> Keys and Wang (2019, <em>Journal of Financial Economics</em>) found that a substantial share of cardholders pay at or near the minimum, and that changes in minimum payment formulas shift repayment behavior.</li>
<li><strong>Regulation and fees:</strong> Sumit Agarwal, Souphala Chomsisengphet, Neale Mahoney and Johannes Stroebel (2015, <em>Quarterly Journal of Economics</em>) studied the 2009 CARD Act and estimated that its fee limits substantially reduced borrowing costs, without evidence of offsetting increases in interest charges or reductions in credit access.</li>
<li><strong>Disclosure:</strong> the CARD Act also required statements to show how long minimum payments would take to repay a balance. Evidence suggests such disclosures have modest effects, consistent with the broader finding that information alone changes behavior less than defaults and structure.</li>
</ul>

<h3>High-cost credit</h3>
<p>CFPB research on payday lending found that most loans are part of sequences in which borrowers roll over or reborrow soon after repaying, so fees accumulate well beyond the cost of a single loan. Understanding product structure (how often borrowers return, not just the fee per loan) is essential to evaluating cost.</p>

<h3>Credit scoring</h3>
<p>Scores predict default risk using data reported to Equifax, Experian and TransUnion. The CFPB lists payment history, utilization, length of history, number of accounts and recent applications among the main factors. People without enough history are "credit invisible" or unscorable, which can raise borrowing costs and complicate renting or utility setup. Errors in reports are common enough that the CFPB advises reviewing reports regularly and disputing inaccuracies with both the reporting company and the furnisher.</p>

<h3>Fraud as a behavioral problem</h3>
<p>The FTC's four signs (impersonation, a problem or prize, urgency, insistence on specific payment methods) map onto known psychological levers: authority, emotion, time pressure and irreversibility. Defenses mirror them: independent verification through a channel you choose, a personal rule to pause before any urgent payment, never sharing one-time codes or credentials, and talking it through with someone you trust. Fraud is underreported partly because of shame; reporting to the FTC helps others and is not an admission of foolishness.</p>

<h3>The household balance sheet</h3>
<p>Assets minus liabilities gives net worth; cash flow (income minus spending) shows its direction. A practical balance sheet distinguishes liquid assets (available for emergencies) from illiquid ones, and high-cost from low-cost liabilities. Prioritization frameworks commonly start with a small liquid buffer, then reduce high-cost debt, then build longer-term goals, though the right order depends on circumstances.</p>

<h3>Installment debt and money goals</h3>
<p>Auto loans, student loans and personal loans are installment debts with fixed schedules. Their cost depends on rate, term and fees, and longer terms lower the monthly payment while raising total interest, a tradeoff that exponential growth bias makes easy to misjudge. When comparing offers, compare total cost over the life of the loan, not only the payment. For goal-setting, translate aspirations into balance-sheet targets: a liquid buffer of a given size, a high-cost balance reduced to zero by a date, a savings rate reached by a given month. Targets like these can be tracked and revised, which turns a vague hope into a plan.</p>

<div class="key-concept">
<h4>Key Concept: Structure Beats Information</h4>
<p>Across credit markets, product design, defaults and regulation tend to move outcomes more than disclosures do. Personally, the equivalent is structural: autopay at least the statement balance where possible, set alerts, and make the costly action the one that requires extra effort.</p>
</div>

<div class="reflection-question">
<h4>Write It in Your Journal</h4>
<p>1. Where might exponential growth bias or minimum-payment anchoring be shaping my own decisions?</p>
<p>2. Build my balance sheet separating liquid from illiquid assets and high-cost from low-cost debts. What order of priorities follows?</p>
<p>3. What personal anti-fraud rules will I commit to, and who is my "talk it through" person?</p>
</div>
</div>`,

        PHD: `<div class="lesson-content">
<h2>Credit, Compounding and Fraud: Markets, Behavior and Policy</h2>

<p>The economics of consumer credit and fraud sits at the intersection of behavioral economics, industrial organization and regulation. This lesson surveys the research frontier: how biases interact with product design, what regulation has achieved, how credit scoring shapes access and how fraud exploits predictable features of cognition. It closes with the balance sheet as a framework for both research and personal goal-setting. It is general education, not investment, tax or legal advice.</p>

<h3>Behavioral industrial organization</h3>
<p>When consumers misperceive costs, firms may compete on salient features (rewards, low introductory rates) and recover margins through less salient ones (fees, penalty rates, deferred interest). Theoretical work in this tradition, often called shrouded attributes, predicts that competition alone need not eliminate such pricing. Exponential growth bias (Stango and Zinman, 2009) and minimum payment anchoring (Keys and Wang, 2019) are empirical examples of biases that could sustain these equilibria.</p>

<h3>What regulation has done</h3>
<p>Agarwal, Chomsisengphet, Mahoney and Stroebel (2015) used a difference-in-differences design comparing consumer and small-business cards to evaluate the 2009 CARD Act. They estimated substantial reductions in fees, particularly for borrowers with low credit scores, with no detectable offsetting rise in interest charges or decline in credit volume. Their results suggest that fee limits targeting shrouded charges can lower costs without large access tradeoffs, though generalization to other products requires care. Evaluations of the Act's minimum-payment disclosure point to small behavioral effects, reinforcing the broader pattern that disclosure is a weak lever compared with product rules and defaults.</p>

<h3>High-cost short-term credit</h3>
<p>CFPB analyses of payday loan data found that most loans occur in long sequences of reborrowing. This repeat-use pattern is central to debates about whether such products meet short-term liquidity needs or create cycles of fee payments. Empirical studies using state-level variation in access report mixed effects on household outcomes, and the policy literature remains contested.</p>

<h3>Credit scoring and access</h3>
<p>Credit scores aggregate reported payment history, utilization, account age and inquiries into risk predictions. CFPB research has documented a substantial population with no credit record or too little history to score, concentrated in lower-income and some minority communities. Alternative data (rent and utility payments, cash-flow underwriting) may expand access but raise questions about accuracy, privacy and disparate impact. Errors in credit reports and the burden of disputing them are further sources of inequity.</p>

<h3>Fraud</h3>
<p>The FTC's four signs of a scam (impersonation, a problem or prize, urgency, insistence on specific payment methods) correspond to manipulation of authority, affect, time pressure and payment irreversibility. Research questions include who is targeted and why, how payment rails shape loss recovery, how much fraud goes unreported and which warnings work. Interventions under study include friction at the point of payment, confirmation-of-payee checks and trusted-contact designations.</p>

<h3>Measuring fraud</h3>
<p>Much of what is known about fraud prevalence comes from complaint data, such as reports to the FTC's Consumer Sentinel Network, and from victimization surveys. Complaint data show which scam types and payment methods are reported most, but they undercount fraud because many victims never report, and reporting rates may differ by age, scam type and loss size. Combining administrative data from payment providers with survey measures, and testing warnings and payment friction in randomized designs, are promising ways to improve both measurement and prevention.</p>

<div class="key-concept">
<h4>Key Concept: Capability Within Markets</h4>
<p>Individual financial outcomes are joint products of capability, constraints and market design. A personal strategy can be sound and still be undermined by shrouded pricing or fraud, which is why research and policy matter alongside individual skill.</p>
</div>

<h3>The balance sheet as a research and planning frame</h3>
<p>Household finance research increasingly uses full balance sheets (liquid and illiquid assets, secured and unsecured debt, costs of each) rather than single outcomes. A puzzle in this literature is co-holding: many households hold low-yield liquid savings while carrying high-rate card debt. Explanations include liquidity needs that cards cannot meet, mental accounting and self-control strategies. For personal planning, the same frame clarifies tradeoffs: the value of liquidity, the cost of each liability and the direction of net worth over time.</p>

<h3>Open questions</h3>
<ul>
<li>How do biases and firm strategies interact in new products such as buy-now-pay-later and earned wage access?</li>
<li>What combination of rules, defaults and warnings minimizes fraud losses without blocking legitimate payments?</li>
<li>How can scoring expand access fairly while protecting privacy?</li>
</ul>

<div class="reflection-question">
<h4>Write It in Your Journal</h4>
<p>1. Choose one consumer financial product and outline how shrouded attributes might affect its pricing. What data would test that?</p>
<p>2. Do I co-hold savings and higher-cost debt? What explanation from the literature fits my reasons, and do I want to change it?</p>
<p>3. What are my financial goals for the next five years, framed as balance-sheet outcomes, and how will I measure progress?</p>
</div>
</div>`
      }
    }
  ],
  activities: [],
  game: {
    id: 'financial-literacy-game',
    type: 'matching',
    title: 'Money Words Match',
    description: 'Match each money term to its meaning or a real-life example.',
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
    id: 'financial-literacy-quiz',
    passingScore: 75,
    questions: [
      {
        id: 'fin-q1',
        question: {
          ELEMENTARY: 'Which of these is a need?',
          MIDDLE_SCHOOL: 'What is a budget?',
          HIGH_SCHOOL: 'Why should you build a budget from net pay instead of gross pay?',
          UNDERGRADUATE: 'What does the CFPB suggest about sizing an emergency fund?',
          GRADUATE: 'What did Madrian and Shea (2001) find about automatic enrollment?',
          PHD: 'How can the findings of Fernandes et al. (2014) and Kaiser et al. (2022) be reconciled?'
        },
        options: {
          ELEMENTARY: ['A new toy', 'Healthy food', 'A video game', 'A candy bar'],
          MIDDLE_SCHOOL: ['A list of things you want to buy someday', 'A plan for your money before you spend it', 'A type of bank account', 'Money you owe'],
          HIGH_SCHOOL: ['Gross pay is always smaller', 'Net pay is what you actually take home after withholdings', 'Net pay includes your taxes', 'There is no difference'],
          UNDERGRADUATE: ['Always save exactly one year of income', 'Base it on the surprise costs you have faced, and know even a small amount helps', 'Do not save until all debt is gone', 'Keep it in a credit card'],
          GRADUATE: ['It had no effect on participation', 'It sharply raised participation, though many stayed at the default rate', 'It lowered participation', 'It only affected high earners'],
          PHD: ['They cannot be reconciled', 'Experimental studies show modest positive effects, while broader samples show small, decaying effects; timely, practical education helps but is not sufficient', 'Both found education has large lasting effects', 'Both found education is harmful']
        },
        correctIndex: 1,
        explanation: {
          ELEMENTARY: 'Food keeps you healthy, so it is a need. Toys and treats are wants.',
          MIDDLE_SCHOOL: 'A budget is a plan that tells your money where to go before you spend it.',
          HIGH_SCHOOL: 'Net pay is the money that actually reaches you, so it is what you can plan with.',
          UNDERGRADUATE: 'The CFPB suggests sizing your goal from your own past surprise costs and says any amount provides some security.',
          GRADUATE: 'Automatic enrollment greatly increased participation, but many employees anchored on the default contribution rate.',
          PHD: 'Study selection and design explain much of the gap; education helps modestly and works best close to the decision.'
        }
      },
      {
        id: 'fin-q2',
        question: {
          ELEMENTARY: 'What is interest when you save money in a bank?',
          MIDDLE_SCHOOL: 'What is compound interest?',
          HIGH_SCHOOL: 'Using the Rule of 72, about how long does money take to double at 6%?',
          UNDERGRADUATE: 'What is exponential growth bias?',
          GRADUATE: 'What did Stango and Zinman (2009) find about exponential growth bias?',
          PHD: 'How might exponential growth bias sustain shrouded pricing in credit markets?'
        },
        options: {
          ELEMENTARY: ['A fee you pay to the bank', 'A kind of coin', 'Extra money the bank pays you for saving', 'A bank password'],
          MIDDLE_SCHOOL: ['Interest you pay only once', 'A kind of tax', 'Earning interest on your money and on the interest it already earned', 'Money you owe a friend'],
          HIGH_SCHOOL: ['6 years', '72 years', 'About 12 years', 'About 30 years'],
          UNDERGRADUATE: ['Overestimating how fast debts grow', 'A bank fee for compounding', 'Underestimating how quickly balances grow under compounding', 'A rule for credit scores'],
          GRADUATE: ['It has no link to behavior', 'It predicts more saving', 'It predicts borrowing more and saving less', 'It only affects experts'],
          PHD: ['It makes consumers fully informed', 'It eliminates fees', 'Consumers who underestimate compounding undervalue long-run costs, letting firms compete on salient features and recover margins elsewhere', 'It has no market effects']
        },
        correctIndex: 2,
        explanation: {
          ELEMENTARY: 'The bank pays you a little extra for keeping your money there. That is interest.',
          MIDDLE_SCHOOL: 'With compound interest, your interest earns interest too, so savings grow faster over time.',
          HIGH_SCHOOL: '72 divided by 6 is 12, so money doubles in about 12 years.',
          UNDERGRADUATE: 'People tend to think of growth as a straight line, so they underestimate compounding.',
          GRADUATE: 'People with stronger bias tended to borrow more and save less.',
          PHD: 'If consumers misjudge cumulative costs, firms can keep less visible charges high even under competition.'
        }
      },
      {
        id: 'fin-q3',
        question: {
          ELEMENTARY: 'Someone online says you won a prize but you must pay first. What should you do?',
          MIDDLE_SCHOOL: 'Which is a warning sign of a scam?',
          HIGH_SCHOOL: 'Which is one of the FTC\'s four signs of a scam?',
          UNDERGRADUATE: 'A job offer mails you a check and asks you to send part of it back. What is most likely happening?',
          GRADUATE: 'Which psychological lever does an urgent demand to pay by gift card exploit?',
          PHD: 'Why does payment irreversibility matter in fraud research?'
        },
        options: {
          ELEMENTARY: ['Stop and tell a grown-up you trust', 'Pay quickly before the prize is gone', 'Share your password', 'Keep it a secret'],
          MIDDLE_SCHOOL: ['Someone pushes you to act right now and pay with gift cards', 'Your teacher sends home a field trip form', 'A store gives you a receipt', 'Your bank statement arrives in the mail'],
          HIGH_SCHOOL: ['Pressure to act immediately', 'A company that gives you time to decide', 'A bill you expected', 'A receipt for a purchase'],
          UNDERGRADUATE: ['A fake check scam', 'A normal hiring practice', 'A tax refund', 'A credit score check'],
          GRADUATE: ['Time pressure combined with a hard-to-reverse payment method', 'Long-term planning', 'Diversification', 'Mental accounting only'],
          PHD: ['Hard-to-reverse payment rails limit loss recovery, which scammers exploit and policy can target with friction or checks', 'Irreversible payments prevent fraud', 'It is unrelated to losses', 'All payments are equally reversible']
        },
        correctIndex: 0,
        explanation: {
          ELEMENTARY: 'Real prizes do not ask you to pay first. Telling a trusted grown-up is always the right move.',
          MIDDLE_SCHOOL: 'Pressure and unusual payment methods like gift cards are classic scam signs.',
          HIGH_SCHOOL: 'The FTC says scammers pressure you to act right away. Real businesses give you time.',
          UNDERGRADUATE: 'The FTC warns about fake checks you are told to deposit and then send money back from.',
          GRADUATE: 'Urgency limits reflection, and gift cards are hard to trace or recover.',
          PHD: 'Irreversibility shapes both scammer strategy and the design of protective interventions.'
        }
      },
      {
        id: 'fin-q4',
        question: {
          ELEMENTARY: 'Which of these is something you own, not something you owe?',
          MIDDLE_SCHOOL: 'What is an asset?',
          HIGH_SCHOOL: 'What has the greatest impact on a credit score, according to the CFPB?',
          UNDERGRADUATE: 'Why can closing an old credit card lower a credit score?',
          GRADUATE: 'What did Agarwal et al. (2015) find about the CARD Act?',
          PHD: 'What is the co-holding puzzle in household finance?'
        },
        options: {
          ELEMENTARY: ['A dollar you borrowed from a friend', 'A library book you must return', 'Money you need to pay back', 'The money in your save jar'],
          MIDDLE_SCHOOL: ['Money you owe', 'A bill', 'A loan', 'Something you own that has value'],
          HIGH_SCHOOL: ['Your income', 'Your age', 'The number of stores you shop at', 'Paying on time'],
          UNDERGRADUATE: ['Closing cards always helps', 'It deletes your payment history', 'It lowers your income', 'It reduces available credit, which can raise your utilization'],
          GRADUATE: ['It raised interest rates enough to offset fee savings', 'It had no effect on fees', 'It cut credit access sharply', 'Fee limits substantially lowered borrowing costs without detectable offsetting increases in interest or loss of access'],
          PHD: ['Households hold only debt', 'Households hold only savings', 'Credit scores and savings are unrelated', 'Many households hold low-yield liquid savings while carrying high-rate card debt']
        },
        correctIndex: 3,
        explanation: {
          ELEMENTARY: 'Your saved money belongs to you. Borrowed things have to be given back.',
          MIDDLE_SCHOOL: 'An asset is something you own that has value, like savings.',
          HIGH_SCHOOL: 'The CFPB says paying on time has the greatest impact on your score.',
          UNDERGRADUATE: 'With less total credit available, the same balances use a larger share of your limit.',
          GRADUATE: 'The study found large fee reductions without evidence of offsetting price increases or reduced credit volume.',
          PHD: 'Co-holding seems costly but may reflect liquidity needs, mental accounting or self-control strategies.'
        }
      }
    ]
  },
  externalResources: [
    { title: 'CFPB: An Essential Guide to Building an Emergency Fund', url: 'https://www.consumerfinance.gov/start-small-save-up/start-saving/an-essential-guide-to-building-an-emergency-fund/', type: 'article' },
    { title: 'CFPB: Understand Your Credit Score', url: 'https://www.consumerfinance.gov/consumer-tools/credit-reports-and-scores/understand-your-credit-score/', type: 'article' },
    { title: 'FTC: How To Avoid a Scam', url: 'https://consumer.ftc.gov/articles/how-avoid-scam', type: 'article' },
    { title: 'FDIC: Learn Money Smart (games, podcasts and family guides)', url: 'https://www.fdic.gov/resources/consumers/money-smart/learn-money-smart/index.html', type: 'tool' },
    { title: 'Investor.gov (SEC): Compound Interest Calculator', url: 'https://www.investor.gov/financial-tools-calculators/calculators/compound-interest-calculator', type: 'tool' }
  ]
}
