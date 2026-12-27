// Life Skills: Geography and Power: Why the World Works the Way It Does
import type { Module } from '@/types/modules'

export const geographyAndPower: Module = {
  id: 'life-skills-geography-and-power',
  slug: 'geography-and-power',
  title: 'Geography and Power: Why the World Works the Way It Does',
  description: {
    ELEMENTARY: 'Find out why towns grow near rivers, how maps help us understand people, and how neighbors share water.',
    MIDDLE_SCHOOL: 'See how rivers, mountains, coasts and climate shape where people live, how they trade and how they decide things together.',
    HIGH_SCHOOL: 'Learn how land, water and resources shape cities, trade routes and borders, and use that lens to read the news calmly.',
    UNDERGRADUATE: 'Study how physical geography shapes settlement, trade, borders and cooperation, and how institutions let people manage shared resources.',
    GRADUATE: 'Examine geography as one force among many, from river civilizations to transboundary water law and commons governance, with a balanced reading of the evidence.',
    PHD: 'Weigh the scholarly debate on geography, institutions and development, and the research on shared-water cooperation and collective choice.'
  },
  topic: 'life-skills',
  category: 'WORLD AWARENESS',
  classroom: 'fundamentals',
  icon: 'Globe',
  color: 'terra',
  duration: { ELEMENTARY: 25, MIDDLE_SCHOOL: 35, HIGH_SCHOOL: 45, UNDERGRADUATE: 60, GRADUATE: 75, PHD: 90 },
  isMasterclass: false,
  lessons: [
    {
      id: 'geography-and-power-lesson-1',
      title: 'Rivers, Mountains and Coasts: How the Land Shapes Where People Live and Trade',
      order: 1,
      duration: 20,
      content: {
        ELEMENTARY: `<div class="lesson-content">
<h2>Why Towns Grow Near Rivers</h2>

<p>Imagine you are walking with your family a very long time ago. You need a place to live. Would you stop on a dry hill far from water, or next to a river?</p>

<p>Most people picked the river. Long ago, many of the first big towns grew up beside rivers. People lived near the Nile River in Egypt, the Tigris and Euphrates Rivers in Iraq, the Indus River in Pakistan and India, and the Yellow River in China.</p>

<div class="image-placeholder" data-caption="A small town beside a river with farms, boats and houses">
[Image: A gentle drawing of an old town beside a river, with fields of crops, a fishing boat and people carrying water]
</div>

<h3>What does a river give people?</h3>
<ul>
<li><strong>Water to drink</strong> for people and animals.</li>
<li><strong>Water for farms.</strong> Plants grow well in wet, rich soil near rivers.</li>
<li><strong>Fish to eat.</strong></li>
<li><strong>A road made of water.</strong> Boats can carry people and goods far away.</li>
</ul>

<h3>Mountains and coasts matter too</h3>
<p>Mountains are hard to cross, so people look for low paths between them. Coasts with calm water make good places for ships to stop. Towns often grow where ships and roads meet.</p>

<h3>Maps help us understand people</h3>
<p>A map is a picture of a place from above. When you look at a map, you can ask: Where is the water? Where are the mountains? Where are the towns? Often the towns sit right where the land and water help people the most.</p>

<div class="fun-fact">
<h4>Did You Know?</h4>
<p>Every year, the Nile River used to flood and leave behind dark, rich mud. Farmers in ancient Egypt planted their crops in that mud.</p>
</div>

<div class="key-concept">
<h4>Remember</h4>
<p>People live where the land and water help them. Maps help us see why.</p>
</div>

<div class="reflection-question">
<h4>In My Journal</h4>
<p>1. Is there a river, lake or ocean near where I live? Draw a small map of my town with the water on it.</p>
<p>2. If I started a new town, where would I put it, and why?</p>
<p>3. What is one thing I use every day that might have traveled on a boat or a truck to reach me?</p>
</div>
</div>`,

        MIDDLE_SCHOOL: `<div class="lesson-content">
<h2>The Land Has a Say</h2>

<p>Picture two friends opening the same map app. One zooms in on a city and sees streets. The other zooms out and sees something bigger: the city sits where two rivers meet, with hills on one side and the sea not far away. The second friend is starting to think like a geographer. Geography asks not only "where is it?" but "why is it there?"</p>

<h3>Rivers: the first cradles of cities</h3>
<p>Many of the world's earliest cities grew in river valleys: Mesopotamia between the Tigris and Euphrates, Egypt along the Nile, the Indus Valley, and the Yellow River valley in China. Rivers brought water and fertile soil. When farmers could grow more food than their families needed, some people could do other jobs, like making pottery, keeping records or building. Controlling floods and digging canals took teamwork, so people had to organize. Some of the earliest writing in Mesopotamia was used to keep track of grain and goods.</p>

<div class="image-placeholder" data-caption="Four river valleys where early cities grew">
[Image: A simple world map highlighting the Nile, Tigris and Euphrates, Indus and Yellow River valleys]
</div>

<h3>Mountains: walls and doorways</h3>
<p>Mountains can protect people, but they also make travel slow. That makes low passes through mountains very important. For example, the Khyber Pass between today's Afghanistan and Pakistan has been used for thousands of years by traders, travelers and armies moving between Central Asia and South Asia.</p>

<h3>Coasts and ports: where the world meets</h3>
<p>A good harbor has calm, deep water where ships can stop safely. Cities often grow at the mouths of rivers or on bays, where goods from the sea can move inland. Narrow sea passages, called straits, matter a lot too. The city once called Constantinople, now Istanbul, sits on the Bosporus, a strait that connects the Black Sea to the Mediterranean, which helped it become a great trading city.</p>

<h3>Climate and resources</h3>
<p>Climate decides what can grow. Resources like salt, metal, wood and good soil decide what people can make or trade. Across the Sahara Desert, traders used camels and stopped at oases to carry salt from the north and gold from West Africa, and cities like Timbuktu grew along those routes.</p>

<div class="fun-fact">
<h4>Did You Know?</h4>
<p>The "Silk Road" was not one road. It was a web of routes across Asia and into Europe and Africa, connecting oasis towns, mountain passes and ports.</p>
</div>

<div class="key-concept">
<h4>Key Idea</h4>
<p>Geography does not decide everything, but it sets the stage. People make choices on that stage.</p>
</div>

<div class="reflection-question">
<h4>Write It in Your Journal</h4>
<p>1. Why do I think my town or city is where it is? What water, hills, roads or resources are nearby?</p>
<p>2. Which do I find more interesting: rivers, mountains or coasts? What questions do I have about them?</p>
<p>3. What is one thing I learned today that changes how I look at a map?</p>
</div>
</div>`,

        HIGH_SCHOOL: `<div class="lesson-content">
<h2>Why the Map Looks the Way It Does</h2>

<p>Look at almost any map of where people live and a pattern jumps out: people cluster along rivers and coasts, thin out in deserts and high mountains, and gather in places where routes cross. These patterns are not random. Physical geography, meaning landforms, water, climate and natural resources, shapes the costs and benefits of living in a place. Human choices then build on top of it.</p>

<h3>River valleys and the first cities</h3>
<p>The earliest large, complex societies in Afroeurasia grew in river valleys: Mesopotamia (Tigris and Euphrates), Egypt (Nile), the Indus Valley and, a little later, the Yellow River valley in China. The pattern is similar in each: reliable water and fertile silt allowed farmers to grow a surplus. A surplus let some people specialize as priests, scribes, builders and traders. Managing irrigation and floods required coordination, which encouraged early forms of government and record keeping. In Mesopotamia, some of the earliest writing tracked grain, livestock and debts.</p>

<h3>Water as power: the fall line</h3>
<p>Geography keeps shaping cities long after ancient times. On the east coast of the United States, rivers drop from hard upland rock to the soft coastal plain along a line of rapids and waterfalls called the fall line. Ships sailing upriver from the ocean could go no farther, and the falling water could power mills. Cities such as Richmond, Baltimore and Trenton grew along this line for those reasons.</p>

<h3>Routes, passes and chokepoints</h3>
<p>Trade follows the easiest path. That gives special importance to mountain passes, like the Khyber Pass between Central and South Asia or the Brenner Pass through the Alps, and to straits, the narrow sea lanes between larger bodies of water. The Bosporus helped make Constantinople a major power for centuries. The Strait of Malacca between today's Malaysia and Indonesia has long carried trade between the Indian Ocean and the South China Sea. Whoever could protect or tax a chokepoint often gained wealth and influence.</p>

<h3>Climate, resources and borders</h3>
<p>Climate limits what can be grown and how people build. Resources, such as salt and gold across the Sahara, spices in the Indian Ocean world or coal in industrial Britain, have pulled trade routes and investment toward certain places.</p>
<p>Borders often follow natural features. The Pyrenees mark much of the border between France and Spain, and the Rio Grande forms part of the border between the United States and Mexico. Other borders are straight lines agreed on paper, like much of the boundary between the United States and Canada along the 49th parallel. Some borders were drawn by distant powers with little regard for the people living there, as when European governments divided much of Africa among themselves at the Berlin Conference of 1884 to 1885. Borders that cut across rivers, peoples or trade routes can create lasting tensions, but they can also become places of cooperation.</p>

<div class="image-placeholder" data-caption="Natural and drawn borders compared">
[Image: Two simple map panels, one with a border following a mountain ridge and river, one with a straight surveyed line]
</div>

<h3>A word on maps themselves</h3>
<p>Every flat map distorts the round Earth. The common Mercator projection keeps directions accurate for navigation but stretches areas near the poles, so Greenland looks about as big as Africa even though Africa is roughly 14 times larger. Knowing how a map was made helps you read it fairly.</p>

<div class="key-concept">
<h4>Key Concept: Geography Sets the Stage</h4>
<p>Geography shapes opportunities and pressures. It does not decide what people will do. Historians and geographers rejected the old idea that climate or terrain determines a people's character; similar landscapes have produced very different societies because people made different choices.</p>
</div>

<p><em>Optional further reading for the curious: Prisoners of Geography by Tim Marshall, a popular book on this theme.</em></p>

<div class="reflection-question">
<h4>Write It in Your Journal</h4>
<p>1. Pick a city I know or want to visit. What features of its geography (water, terrain, routes, resources) might explain why it grew there?</p>
<p>2. Where do I see geography shaping my own daily life: my commute, my food, the weather, what my area is known for?</p>
<p>3. What is one assumption about a place I had before this lesson that I now want to check?</p>
</div>
</div>`,

        UNDERGRADUATE: `<div class="lesson-content">
<h2>Physical Geography as Opportunity and Constraint</h2>

<p>Geographers often describe the environment as offering a set of opportunities and constraints. Water, terrain, climate and resources change the costs of farming, moving goods, defending territory and building. Human societies respond to those costs through technology, institutions and culture. This lesson traces that relationship from the first cities to modern borders, and it ends with a caution about overreach.</p>

<h3>Rivers, surplus and coordination</h3>
<p>The early complex societies of the Tigris and Euphrates, Nile, Indus and Yellow River valleys shared core features: irrigated agriculture, food surplus, specialized labor, monumental building, record keeping and hierarchical governance. Rivers supplied water and renewed soil fertility through silt. But rivers were also unpredictable. The Nile flooded on a relatively regular annual cycle that Egyptians monitored closely, while the Tigris and Euphrates could flood violently and change course. Irrigation canals had to be dug, cleaned and shared, which created both a need for coordination and an early source of dispute. Mesopotamian records describe conflict between the neighboring city-states of Lagash and Umma over land and irrigation water more than four thousand years ago.</p>

<h3>Settlement logic: sites and situations</h3>
<p>Geographers distinguish a city's <strong>site</strong> (its physical location: a defensible hill, a harbor, a river crossing) from its <strong>situation</strong> (its position relative to other places, routes and resources). Many great cities combine both: a confluence of rivers, a natural harbor, or a break-of-bulk point where goods must shift from one mode of transport to another. The U.S. fall line is a classic case: rapids ended upriver navigation and supplied water power, so cities like Richmond, Baltimore and Trenton grew there.</p>

<h3>Trade routes and chokepoints</h3>
<p>Long-distance trade networks, such as the overland Silk Roads, the trans-Saharan routes and the monsoon-driven sea lanes of the Indian Ocean, followed geography closely. Camels and oases made Saharan crossings possible; seasonal monsoon winds set the sailing calendar across the Indian Ocean; mountain passes funneled caravans. Chokepoints, whether passes like the Khyber or straits like the Bosporus and Malacca, concentrated traffic, which concentrated opportunity for taxation, protection and control.</p>

<h3>Borders: natural, geometric and imposed</h3>
<p>Borders can follow physical features (mountain ridges, rivers), geometric lines (parallels of latitude) or historical settlements between powers. Each type has trade-offs. Rivers make visible borders, but rivers move, and a river is usually the center of a shared basin rather than a true divide: people on both banks depend on the same water. Geometric lines are simple to survey but may split communities. Borders drawn by outside powers, as at the Berlin Conference of 1884 to 1885, frequently ignored existing political, ethnic and economic patterns, and scholars continue to study their long-term effects.</p>

<h3>Resources and the "resource curse" debate</h3>
<p>Abundant natural resources might seem like pure advantage. Yet economists in the 1990s observed that some resource-rich countries grew more slowly than resource-poor ones, an idea called the resource curse. Later research has argued that the outcome depends heavily on institutions, such as how revenue is managed and how accountable decision makers are. It is best taught as an open debate, not a law.</p>

<div class="fun-fact">
<h4>Map Literacy</h4>
<p>All flat maps distort something: area, shape, distance or direction. On the Mercator projection, Greenland appears roughly the size of Africa, though Africa is about 14 times larger. Equal-area projections fix this but bend shapes.</p>
</div>

<h3>Applying the Lens: A Short Case Walk-Through</h3>
<p>Take a river-mouth port city of your choice. Its <strong>site</strong> may be a sheltered harbor; its <strong>situation</strong> may be that it sits where a navigable river reaches the sea, so it collects goods from an entire basin. Ask how changes in technology altered its advantages: deeper-draft ships, railways, containerization and air freight each reshuffled which ports grew. Then ask which institutions mattered: port authorities, trade agreements, investment decisions. You will usually find that geography explains why the city started and why some options were cheaper, while human choices explain much of what happened next.</p>

<div class="key-concept">
<h4>Key Concept: Against Determinism</h4>
<p>Early twentieth-century "environmental determinism" claimed that climate shaped the abilities of whole peoples, and it was used to justify colonial ranking of societies. Geographers rejected it. A more defensible view is <strong>possibilism</strong>: the environment sets possibilities and costs, and people choose among them.</p>
</div>

<p><em>Optional further reading: Prisoners of Geography (Tim Marshall), a popular overview; read it alongside academic geography.</em></p>

<div class="reflection-question">
<h4>Write It in Your Journal</h4>
<p>1. Choose one city and analyze its site and its situation. Which mattered more for its growth, and has that changed over time?</p>
<p>2. Think of a resource my region is known for. Who benefits from it, and what decisions shaped that?</p>
<p>3. Where might I be tempted to explain people's behavior purely by their environment, and what would a possibilist ask instead?</p>
</div>
</div>`,

        GRADUATE: `<div class="lesson-content">
<h2>Geography, Settlement and Exchange: Mechanisms and Limits</h2>

<p>Physical geography matters to human outcomes mostly through mechanisms that are measurable: the cost of moving goods, the productivity of land, disease environments, the defensibility of terrain and the distribution of extractable resources. The analytic task is to specify those mechanisms rather than appeal to geography as destiny. This lesson reviews the classic cases and the methodological cautions that come with them.</p>

<h3>Hydraulic societies and the coordination problem</h3>
<p>The first complex societies of Afroeurasia, in the Tigris and Euphrates, Nile and Indus basins and later the Yellow River, emerged where irrigation could turn floodplain soils into reliable surplus. Karl Wittfogel's mid-twentieth-century "hydraulic hypothesis" argued that large irrigation works required centralized, despotic states. Archaeologists have since shown that much early irrigation was small-scale and locally managed, and that in some regions state formation preceded large canal systems. The broader point survives in a weaker form: shared water creates coordination problems, and societies developed institutions, from temple administration to written accounting, to solve them. Records of the long dispute between Lagash and Umma over fields and canals show that the same resources that enabled cooperation also generated conflict.</p>

<h3>Transport costs and urban location</h3>
<p>Before railways, moving goods by water was far cheaper than by land, which is why cities cluster at harbors, navigable rivers and break-of-bulk points. Economic historians have used the U.S. fall line as a natural experiment: portage sites where navigation ended became cities, and many remained large long after portage lost its economic purpose (Bleakley and Lin, 2012, Quarterly Journal of Economics). That persistence illustrates path dependence: a geographic advantage can launch a city, and accumulated infrastructure and networks can keep it growing after the original advantage fades.</p>

<h3>Corridors, chokepoints and networks</h3>
<p>Premodern exchange networks, including the overland Silk Roads, trans-Saharan caravan routes and Indian Ocean monsoon trade, were shaped by oases, passes, prevailing winds and pack-animal technology. Network position mattered as much as local endowment. Chokepoints such as the Bosporus, the Strait of Malacca and major Alpine and Hindu Kush passes concentrated flows, so polities that controlled them could tax, protect or block trade. Geography gave these places leverage; politics determined how it was used.</p>

<h3>Borders and their consequences</h3>
<p>Boundary types (physiographic, geometric, antecedent, superimposed) carry different implications. Rivers make legible lines but typically sit at the heart of a single hydrological basin, so a river border divides a shared system. Superimposed borders drawn by external powers, as in the late nineteenth-century partition of Africa, often split ethnic groups across states; empirical work has linked such partitioning to later patterns of conflict and inequality (for example, Michalopoulos and Papaioannou, 2016, American Economic Review), though causal estimates remain debated.</p>

<h3>Resources, institutions and outcomes</h3>
<p>The resource curse literature (Auty, 1993; Sachs and Warner, 1995) documented a negative association between natural resource dependence and growth. Subsequent work has questioned the measurement and emphasized conditional effects: outcomes depend on the quality of institutions, the type of resource and the timing of discovery relative to institution building. A careful reader treats "resources cause X" claims as hypotheses that require specified mechanisms.</p>

<div class="fun-fact">
<h4>Projection Matters</h4>
<p>The Mercator projection preserves angles for navigation but inflates high-latitude area; Africa is roughly 14 times larger than Greenland though they look similar. Choosing a projection is an analytic decision, especially for thematic maps that compare quantities by area.</p>
</div>

<h3>Method: Building a Geographic Explanation</h3>
<p>A sound geographic explanation has four parts. First, a <strong>mechanism</strong>: a specific channel such as transport cost, agricultural productivity, disease burden, defensibility or resource rents. Second, a <strong>scope condition</strong>: the technologies and institutions under which the mechanism operates; the fall line mattered for water power and navigation in a pre-rail economy, not in a modern one. Third, a <strong>comparison</strong>: similar places that lacked the feature, or periods before and after the feature's value changed. Fourth, an account of <strong>persistence or decay</strong>: whether the effect outlived its original cause through agglomeration, infrastructure or institutions.</p>
<p>Common errors include reasoning from a single famous case, ignoring places with the same feature that did not prosper (survivorship), and treating present-day correlations between geography and outcomes as if they revealed the historical mechanism. Natural experiments, such as portage sites or arbitrary border placements, help with identification but bring their own assumptions about as-if random assignment.</p>
<p>These tools are deliberately nonpartisan. They help explain constraints and incentives without assigning moral credit or blame to any country, people or leader.</p>

<div class="key-concept">
<h4>Key Concept: Mechanism Over Destiny</h4>
<p>Environmental determinism was discredited partly because it was used to rank peoples. The productive alternative is to name the mechanism (transport cost, land productivity, disease, defensibility, resource rents) and to ask how institutions mediate it.</p>
</div>

<div class="reflection-question">
<h4>Write It in Your Journal</h4>
<p>1. Choose a place I study or work in. Which geographic mechanism best explains its early growth, and what explains its persistence today?</p>
<p>2. Where in my own field do I see "geography" or "resources" used as an explanation without a named mechanism? How would I sharpen it?</p>
<p>3. What would count as evidence against my favorite geographic explanation?</p>
</div>
</div>`,

        PHD: `<div class="lesson-content">
<h2>Geography and Development: The State of the Debate</h2>

<p>Whether physical geography explains long-run differences in prosperity and political organization is one of the most contested questions in the social sciences. This lesson maps the main positions, the identification strategies used to adjudicate among them, and the conceptual traps that recur. The goal is not to choose a winner but to reason clearly about mechanisms, persistence and causality.</p>

<h3>From determinism to possibilism to mechanisms</h3>
<p>Early twentieth-century environmental determinism attributed the character and capacity of peoples to climate. It lacked rigorous evidence and served to rationalize colonial hierarchies, and the discipline rejected it. The French school associated with Paul Vidal de la Blache offered possibilism: environments constrain and enable, cultures choose. Contemporary scholarship tends to work at the level of specified channels: transport costs, agricultural productivity, disease ecology, terrain ruggedness and resource rents.</p>

<h3>Geography versus institutions</h3>
<p>One influential line, associated with Jeffrey Sachs and colleagues, argued for direct geographic effects through disease burden, agricultural productivity and access to the sea. A competing line emphasized institutions. Acemoglu, Johnson and Robinson's "reversal of fortune" paper (2002, Quarterly Journal of Economics) argued that among former colonies, regions that were relatively prosperous around 1500 became relatively poorer, which they read as evidence that colonial institutions, not fixed geography, drove divergence. Rodrik, Subramanian and Trebbi (2004, Journal of Economic Growth) concluded that institutional quality dominated geography and trade once institutions were instrumented. Critics have raised concerns about instruments, data on historical mortality and the difficulty of separating geography's influence on institutions from its direct effects. A widely shared current view is that geography often works partly through institutions, so "geography or institutions" is a false binary.</p>

<h3>Ruggedness and conditional effects</h3>
<p>Nunn and Puga (2012, Review of Economics and Statistics) found that terrain ruggedness is negatively associated with income globally but positively within Africa, where rugged terrain appears to have protected populations from the slave trades. The finding is a useful reminder that the sign of a geographic effect can depend on historical context.</p>

<h3>Persistence and path dependence</h3>
<p>Bleakley and Lin (2012, Quarterly Journal of Economics) used historical portage sites along the U.S. fall line to show that cities founded for a now-obsolete geographic reason often persisted, consistent with agglomeration economies and sunk infrastructure. Persistence studies more broadly have drawn methodological critique, including concerns about spatial autocorrelation inflating significance in some regressions. Strong claims of deep historical persistence should be read with that caution.</p>

<h3>Borders, partition and conflict</h3>
<p>Work on the partition of Africa (for example, Michalopoulos and Papaioannou, 2016, American Economic Review) has related ethnic partitioning by colonial borders to later conflict and deprivation. These designs exploit the arguable arbitrariness of border placement at the Berlin Conference era, but the degree of arbitrariness is itself debated.</p>

<h3>Hydraulic hypotheses revisited</h3>
<p>Wittfogel's thesis that large-scale irrigation produced centralized despotism has been largely set aside by archaeologists, who document small-scale, community-managed irrigation and cases where state formation preceded large works. The more defensible residue is that shared water creates collective action problems, which connects directly to the governance research in the next lesson.</p>

<h3>Research Design Notes</h3>
<p>Several design families recur. <strong>Historical natural experiments</strong> exploit geographic features whose economic relevance changed sharply, such as portage sites after railways, or ports after changes in ship technology, to separate initial advantage from persistence. <strong>Spatial regression discontinuity</strong> compares units on either side of a border or ecological boundary, assuming continuity in unobservables at the boundary; the validity of that assumption is often the crux of debate. <strong>Instrumental variables</strong> drawn from geography (for example, terrain or climate suitability) must satisfy exclusion restrictions that are hard to defend when geography plausibly affects outcomes through many channels at once.</p>
<p>Across these designs, three cautions apply. Spatial autocorrelation can make weak relationships look precise unless standard errors are corrected. Measurement of historical outcomes often relies on reconstructed data with substantial error. And external validity is limited: an effect identified in one region and era may not transfer. Strong scholarship states its estimand clearly and reports how sensitive results are to these choices.</p>

<div class="key-concept">
<h4>Key Concept: Specify, Identify, Qualify</h4>
<p>Specify the channel, identify the effect with a credible design, and qualify the claim by context. Geography rarely acts alone, and its effects are often conditional on technology and institutions.</p>
</div>

<div class="fun-fact">
<h4>Open Questions</h4>
<p>How should we separate geography's direct effects from its effects through institutions? How robust are deep-persistence findings to spatial econometric corrections? How will changing climates alter the geographic constraints these studies take as fixed?</p>
</div>

<div class="reflection-question">
<h4>Write It in Your Journal</h4>
<p>1. Which position in the geography and institutions debate do I find most persuasive, and what single study would most change my mind?</p>
<p>2. In my own research area, where might a geographic variable be standing in for an unmeasured institutional or historical one?</p>
<p>3. What design would I use to test a geographic mechanism I care about, and what are its weakest assumptions?</p>
</div>
</div>`
      }
    },
    {
      id: 'geography-and-power-lesson-2',
      title: 'Sharing the River: How People Decide Together, and How to Read the News with a Map in Mind',
      order: 2,
      duration: 20,
      content: {
        ELEMENTARY: `<div class="lesson-content">
<h2>Sharing the River</h2>

<p>Imagine a long river. A farm at the top of the river uses water for its plants. A town in the middle uses water to drink. A fishing village at the bottom needs the river to stay clean and full. They all share one river. What should they do?</p>

<div class="image-placeholder" data-caption="One river shared by a farm, a town and a fishing village">
[Image: A winding river flowing from hills past a farm, then a town, then a fishing village by the sea]
</div>

<h3>Water flows downhill</h3>
<p>What happens at the top of a river changes what happens at the bottom. If the farm takes too much water, the town gets less. If the town makes the water dirty, the fish get sick. Everyone along the river is connected.</p>

<h3>Deciding together</h3>
<p>When people share something, they can talk and make fair rules together. They can ask:</p>
<ul>
<li>How much water does each group need?</li>
<li>How do we keep the water clean?</li>
<li>Who checks that the rules are working?</li>
<li>What do we do if we disagree?</li>
</ul>
<p>Some countries share big rivers, and many of them have signed agreements to share the water. Talking and planning together has helped neighbors share rivers for many years.</p>

<h3>Maps help us understand the news</h3>
<p>When you hear about a place in the news, you can find it on a map. Is it near a river? Mountains? The sea? Looking at the map helps you understand what the people there might need.</p>

<div class="fun-fact">
<h4>Did You Know?</h4>
<p>In the city of Valencia in Spain, farmers have met as a "Water Court" for hundreds of years to settle questions about sharing water for their fields.</p>
</div>

<div class="key-concept">
<h4>Remember</h4>
<p>When we share something, we can make fair rules together and listen to each other.</p>
</div>

<div class="reflection-question">
<h4>In My Journal</h4>
<p>1. What is something I share with others, like a toy, a room or a playground? What rules help us share it?</p>
<p>2. If I lived at the bottom of the river, what would I want the people at the top to know?</p>
<p>3. What is one place I heard about this week? Can I find it on a map, and what is near it?</p>
</div>
</div>`,

        MIDDLE_SCHOOL: `<div class="lesson-content">
<h2>One River, Many Neighbors</h2>

<p>Picture a group project where everyone uses the same box of supplies. If one person takes all the markers, the others are stuck. If nobody puts the lids back, the markers dry out. Shared things need shared rules. Rivers work the same way, just on a much bigger scale.</p>

<h3>Upstream and downstream</h3>
<p>A river and all the land that drains into it is called a watershed, or drainage basin. Rain that falls anywhere in it flows toward the same river. That means people upstream affect people downstream. A dam upstream can change how much water flows down. Pollution upstream can travel to everyone below.</p>

<p>Many rivers cross borders. According to UN-Water, there are 286 river and lake basins shared by two or more countries, and 153 countries have land in at least one of them. Those shared waters carry about 60 percent of the world's fresh water that flows in rivers.</p>

<h3>Do shared rivers cause fights?</h3>
<p>You might expect lots of conflict, and sometimes there is tension. But researchers who studied many years of history found that countries sharing rivers cooperated much more often than they fought over water. Many signed treaties. For example:</p>
<ul>
<li>India and Pakistan signed the Indus Waters Treaty in 1960 to divide the rivers of the Indus system.</li>
<li>The United States and Canada signed the Columbia River Treaty in 1964 to manage flooding and power from dams.</li>
<li>Four countries along the Mekong River formed the Mekong River Commission in 1995 to plan together.</li>
</ul>
<p>Agreements are not perfect, and they can come under strain, but they give neighbors a way to keep talking.</p>

<h3>How groups make good shared rules</h3>
<p>A scientist named Elinor Ostrom studied communities that share things like water, forests and fishing areas. She found that many communities manage them well when the people who use them help make the rules, the rules fit the local place, people check on each other fairly, and there is a simple way to settle disagreements.</p>

<h3>Reading the news with a map</h3>
<p>When you hear about a place in the news, try these questions:</p>
<ol>
<li>Where is it on a map?</li>
<li>What rivers, mountains, coasts or resources are nearby?</li>
<li>What do people there share with their neighbors?</li>
<li>Am I hearing facts, or someone's opinion? Can I check another trusted source?</li>
</ol>

<div class="key-concept">
<h4>Key Idea</h4>
<p>Geography helps explain what people need and share. It does not tell us who is right. For that, we listen to many sides and look at the facts.</p>
</div>

<div class="reflection-question">
<h4>Write It in Your Journal</h4>
<p>1. What is my watershed? Where does the rain that falls on my school end up?</p>
<p>2. Think of a time I shared something with a group. What rules helped, and what got in the way?</p>
<p>3. Pick one place in the news this week. What did the map tell me that the story did not?</p>
</div>
</div>`,

        HIGH_SCHOOL: `<div class="lesson-content">
<h2>Shared Resources and Shared Decisions</h2>

<p>Some of the most important decisions people make together are about things nobody can own alone: a river, a fishery, a forest, the air. Geography makes these shared systems unavoidable, because water flows downhill and across borders whether or not anyone agrees. This lesson looks at how communities and countries manage shared resources, and how you can use a geographic lens to read the news with more understanding and less heat.</p>

<h3>Watersheds connect people</h3>
<p>A watershed, also called a drainage basin or catchment, is all the land that drains to a common outlet. Ridges separate one watershed from another. Within a watershed, land use upstream (farms, roads, cities, dams) affects the quantity and quality of water downstream. Paved surfaces, for instance, send rain quickly into streams and can increase flooding.</p>

<p>Across the world, UN-Water counts 286 transboundary river and lake basins and 592 transboundary aquifer systems, with 153 countries sharing at least one. These shared waters make up about 60 percent of global freshwater flow. Yet only a minority of these countries have working arrangements covering most of their shared waters.</p>

<h3>The tragedy of the commons, and its answer</h3>
<p>In 1968, ecologist Garrett Hardin described the "tragedy of the commons": if everyone can use a shared resource freely, each person has a reason to take more, and the resource can be ruined. Hardin suggested the main solutions were government control or private ownership.</p>
<p>Political scientist Elinor Ostrom, who won the Nobel Memorial Prize in Economic Sciences in 2009, showed a third path. She studied irrigation systems, fisheries and forests around the world and found many communities that had governed shared resources successfully for generations. Successful systems tended to have clear boundaries, rules suited to local conditions, users who help make the rules, monitoring, gradually increasing penalties, cheap ways to resolve conflicts, and recognition from higher authorities. The Water Tribunal of Valencia, Spain, where irrigators have met for centuries to settle disputes, is one well-known example.</p>

<h3>Water and cooperation between countries</h3>
<p>Researchers at Oregon State University studied roughly half a century of interactions between countries sharing rivers and found that cooperative events were far more common than conflictive ones. Examples of lasting agreements include the Indus Waters Treaty (1960) between India and Pakistan, brokered with the World Bank, which has lasted through serious tensions and has also faced strain; the Columbia River Treaty (1964) between the United States and Canada; and the International Commission for the Protection of the Rhine, which helped clean up a heavily polluted river.</p>

<h3>Reading the news with a geographic lens</h3>
<p>Geography can help you understand <em>why</em> a story matters to the people in it, without telling you what to think. Try this checklist:</p>
<ol>
<li><strong>Locate it.</strong> Find the place on a map, and zoom out.</li>
<li><strong>Look at the land.</strong> Rivers, mountains, coasts, climate, resources, routes.</li>
<li><strong>Ask what is shared.</strong> Water, borders, trade routes, energy, migration paths.</li>
<li><strong>Ask how decisions are made.</strong> Who has a say? What agreements or institutions exist?</li>
<li><strong>Separate fact from opinion.</strong> Compare several reputable sources, including ones from different places.</li>
<li><strong>Stay humble.</strong> Geography explains pressures. People still make choices, and reasonable people disagree.</li>
</ol>

<div class="key-concept">
<h4>Key Concept: Commons Can Be Governed</h4>
<p>Shared resources are not doomed. With fair, local, enforced rules, people can manage them well over long periods.</p>
</div>

<div class="reflection-question">
<h4>Write It in Your Journal</h4>
<p>1. What shared resource matters in my community (a park, a river, a road, a water supply)? Who makes the rules for it, and do I have a voice?</p>
<p>2. Which of Ostrom's features do I see in a group I belong to, like a team, club or family? Which one is missing?</p>
<p>3. Choose a news story and run the six-step checklist. What did I understand better, and what am I still unsure about?</p>
</div>
</div>`,

        UNDERGRADUATE: `<div class="lesson-content">
<h2>Collective Choice Over Shared Systems</h2>

<p>Physical geography creates interdependence. A river basin links upstream and downstream users; an aquifer links neighbors who never see each other; a strait links distant economies. This lesson examines how people make collective decisions about such shared systems, drawing on commons research and international water cooperation, and ends with a disciplined method for reading news about places.</p>

<h3>The hydrology of interdependence</h3>
<p>A watershed is the land area draining to a common outlet, bounded by drainage divides. Larger basins nest smaller ones. Land use anywhere in the basin, such as impervious surfaces, irrigation withdrawals or reservoirs, alters downstream flow and quality. This asymmetry (upstream actors affect downstream actors, but rarely the reverse) is the structural root of many water disputes.</p>
<p>UN-Water reports 286 transboundary river and lake basins and 592 transboundary aquifers, with 153 countries holding territory in at least one, accounting for about 60 percent of global freshwater flow. Only 43 of those countries have operational arrangements covering 90 percent or more of their shared waters.</p>

<h3>From Hardin to Ostrom</h3>
<p>Garrett Hardin's 1968 essay in Science argued that open-access resources tend toward overuse and proposed state control or privatization. Elinor Ostrom's Governing the Commons (1990) assembled field cases, from Swiss alpine meadows and Japanese village forests to Spanish huerta irrigation and Philippine irrigation societies, showing durable self-governance. She distilled eight design principles: clearly defined boundaries; rules matched to local conditions; collective-choice arrangements allowing users to modify rules; monitoring accountable to users; graduated sanctions; accessible conflict-resolution mechanisms; minimal recognition of the right to organize; and, for larger systems, nested enterprises. Later comparative studies have found broad support for these principles, with refinements.</p>
<p>Ostrom's key move was to distinguish <em>open access</em> (no rules) from <em>common property</em> (a defined group with rules). Hardin's tragedy describes the former.</p>

<h3>International water cooperation</h3>
<p>The "water wars" narrative is common in popular media, but the empirical record is more cooperative. Aaron Wolf and colleagues at Oregon State University compiled decades of international interactions over shared rivers and found cooperative events substantially outnumbered conflictive ones, and that violent conflict over water between states has been rare. Risk rises when institutional capacity fails to keep pace with rapid physical change, such as a new dam built without an agreement.</p>
<p>Institutional examples illustrate different designs:</p>
<ul>
<li><strong>Indus Waters Treaty (1960):</strong> allocates rivers rather than sharing each one, with the World Bank as a signatory to some provisions; it endured for decades through serious tensions and has also faced strain.</li>
<li><strong>Columbia River Treaty (1964):</strong> a benefit-sharing arrangement in which upstream storage in Canada provides flood control and power benefits downstream in the United States.</li>
<li><strong>Mekong River Commission (1995):</strong> a consultative body among Cambodia, Laos, Thailand and Vietnam, with notification and prior consultation procedures.</li>
<li><strong>Rhine Commission:</strong> cooperation that helped restore water quality after decades of industrial pollution.</li>
</ul>
<p>The 1997 UN Watercourses Convention codified principles such as equitable and reasonable utilization and the obligation not to cause significant harm, though not all basin states have joined it.</p>

<h3>A method for reading the news</h3>
<ol>
<li><strong>Scale:</strong> locate the event, then zoom out to the basin, region and network it sits in.</li>
<li><strong>Endowments:</strong> list the relevant physical features and resources.</li>
<li><strong>Interdependencies:</strong> who is upstream, downstream, adjacent or route-dependent?</li>
<li><strong>Institutions:</strong> what agreements, courts, commissions or customs govern the issue?</li>
<li><strong>Evidence:</strong> distinguish reported facts, claims by parties and commentary; triangulate across reputable outlets from different countries.</li>
<li><strong>Restraint:</strong> geography explains incentives and constraints, not who is right. Hold judgments provisionally.</li>
</ol>

<h3>Practice: Your Own Watershed</h3>
<p>Find your local watershed using a public map from a national or regional water agency. Trace where rain from your street travels, which communities are upstream and downstream of you, and which agencies or councils make decisions about the water. Ask whether those decision makers match Ostrom's principles: Do users have a voice? Is monitoring transparent? Is there a low-cost way to raise a concern? This exercise turns an abstract theory into civic knowledge you can act on, for example by attending a public meeting or reading a water-quality report.</p>

<div class="key-concept">
<h4>Key Concept: Open Access Is Not Common Property</h4>
<p>Overuse is likely when no one can exclude anyone and no rules apply. Groups with clear membership and rules they help write can govern shared resources sustainably.</p>
</div>

<div class="reflection-question">
<h4>Write It in Your Journal</h4>
<p>1. Map a shared resource in my life using Ostrom's eight principles. Which are present, which are absent, and what would I change?</p>
<p>2. Where have I assumed conflict was inevitable when cooperation might be more common? What evidence would test that?</p>
<p>3. Apply the six-step method to one international story this week. Which step changed my understanding the most?</p>
</div>
</div>`,

        GRADUATE: `<div class="lesson-content">
<h2>Institutions for Shared Systems: Commons, Basins and Collective Choice</h2>

<p>Geographic interdependence generates collective action problems. The question is not whether shared resources create tension, but which institutional arrangements allow groups to manage them sustainably and fairly. This lesson reviews the commons literature, the empirical study of international water cooperation and the legal principles governing shared watercourses, then turns to a method for analyzing news about places without partisan framing.</p>

<h3>Commons theory after Ostrom</h3>
<p>Ostrom's design principles (1990) emerged from comparative case analysis and were later tested more systematically. Cox, Arnold and Villamayor Tomas (2010, Ecology and Society) reviewed 91 studies and found the principles broadly supported, while recommending refinements, such as separating user boundaries from resource boundaries and distinguishing monitoring of users from monitoring of the resource. Ostrom's later social-ecological systems framework (2009, Science) sought a common diagnostic vocabulary across resource types. The institutional analysis and development framework emphasizes nested levels of rules: operational, collective-choice and constitutional.</p>
<p>Key analytical distinctions: resource systems versus resource units; subtractability and excludability (yielding the four-way classification of private, club, common-pool and public goods); and open access versus common property regimes.</p>

<h3>The empirical record on transboundary water</h3>
<p>The Basins at Risk research led by Aaron Wolf at Oregon State University coded several decades of international water events and found cooperative interactions considerably outnumbered conflictive ones, and that formal war between states over water has been rare in the modern record. Conflict risk was associated less with scarcity as such than with rapid physical or political change outpacing institutional capacity, for example unilateral infrastructure on rivers lacking treaties. Later quantitative work has examined how treaty design features, such as allocation flexibility, conflict-resolution mechanisms and enforcement, relate to resilience under climatic variability.</p>
<p>UN-Water reports 286 transboundary river and lake basins and 592 transboundary aquifers, spanning 153 countries and about 60 percent of global freshwater flow; only 43 countries have operational arrangements covering at least 90 percent of their transboundary waters, and progress has been slow.</p>

<h3>Legal principles</h3>
<p>Customary international water law, partly codified in the 1997 UN Watercourses Convention, centers on equitable and reasonable utilization, the obligation not to cause significant harm, and duties of notification and consultation. The tension between equitable utilization (often favored by upstream states) and no significant harm (often favored by downstream states) recurs in negotiations. Treaty architectures vary: allocation of whole rivers (Indus Waters Treaty, 1960), downstream compensation for upstream storage benefits (Columbia River Treaty, 1964) and consultative river basin organizations (Mekong River Commission, 1995). Each has strengths and observed limits, and the Indus treaty in particular has come under strain.</p>

<h3>Local collective choice</h3>
<p>Long-lived irrigation institutions, such as the Valencia Water Tribunal and Philippine zanjera societies, illustrate low-cost, legitimate dispute resolution and rule-making by users. They also show that legitimacy often depends on participation and transparency rather than coercive capacity alone.</p>

<h3>Reading news analytically</h3>
<p>A nonpartisan geographic reading asks about scale, endowments, interdependence, institutions and evidence. Useful habits include checking the base map and projection of any map graphic; distinguishing stocks from flows (reservoir levels versus annual runoff); identifying which party controls which infrastructure; and noting whose sources a report relies on. The aim is to understand incentives and constraints, not to assign blame.</p>

<h3>Applying the Frameworks: A Diagnostic Sequence</h3>
<p>When analyzing a shared-resource dispute, local or international, a disciplined sequence helps keep analysis nonpartisan:</p>
<ol>
<li><strong>Characterize the resource system:</strong> stocks and flows, variability, upstream and downstream structure, groundwater connections.</li>
<li><strong>Map the actors and rules:</strong> who uses the resource, under which operational and collective-choice rules, and which constitutional arrangements define who may change those rules.</li>
<li><strong>Identify the change:</strong> new infrastructure, demand growth, climatic shifts or political transitions that alter the status quo.</li>
<li><strong>Assess institutional capacity:</strong> data sharing, joint bodies, dispute-resolution channels, flexibility clauses.</li>
<li><strong>Consider distribution:</strong> who bears costs and who gains benefits under current and proposed arrangements, including communities without formal voice.</li>
</ol>
<p>This sequence describes incentives and options without presuming which party is right, and it surfaces where better information or institutions could expand mutually acceptable outcomes.</p>

<div class="key-concept">
<h4>Key Concept: Institutional Capacity Versus Rate of Change</h4>
<p>Shared-resource tension is often driven by change outpacing institutions, not scarcity alone. Durable arrangements build in flexibility, information sharing and dispute resolution.</p>
</div>

<div class="reflection-question">
<h4>Write It in Your Journal</h4>
<p>1. Apply the private, club, common-pool and public good classification to three resources in my work or community. Does the classification change what governance I would recommend?</p>
<p>2. Where in my field does a "scarcity causes conflict" story need the institutional capacity qualifier?</p>
<p>3. Which habit of analytical news reading will I practice this month, and how will I note whether it changes my conclusions?</p>
</div>
</div>`,

        PHD: `<div class="lesson-content">
<h2>Collective Action Over Shared Geography: Theory, Evidence and Open Problems</h2>

<p>This lesson examines collective choice over geographically shared systems from three angles: the theory of common-pool resource governance, the empirical study of transboundary water cooperation and the epistemics of interpreting geographically situated events. It emphasizes identification problems and contested findings.</p>

<h3>Common-pool resource theory</h3>
<p>Hardin's 1968 model conflated open access with common property. Ostrom's work, building on game-theoretic and field evidence, reframed the problem as one of institutional supply: under what conditions do users craft and maintain rules? Her design principles were induced from successful and failed cases, which raises selection concerns. Cox, Arnold and Villamayor Tomas (2010) found broad empirical support across 91 studies but noted inconsistent operationalization. Laboratory and field experiments on communication and sanctioning in common-pool games (Ostrom, Walker and Gardner, 1992, American Political Science Review) showed that face-to-face communication and the option to sanction substantially improved outcomes relative to theoretical predictions of overuse. Open questions include scaling: how principles derived from small, homogeneous user groups translate to large, heterogeneous, multi-level systems such as international basins or the atmosphere. Ostrom's polycentric governance argument proposes overlapping centers of decision making as one answer.</p>

<h3>Transboundary water: cooperation, conflict and measurement</h3>
<p>Event-data studies associated with Wolf and colleagues found cooperative events predominant, and interstate war over water rare, with conflict risk associated with rapid change relative to institutional capacity. Methodological debates concern event coding (media-derived datasets overrepresent salient conflict), the treatment of latent or structural conflict that does not produce events, and endogeneity: basins with treaties differ systematically from those without. Research on treaty design examines whether flexibility mechanisms (variable allocations, drought clauses), joint commissions and dispute-resolution provisions predict treaty resilience under hydrological variability. Hydro-hegemony scholarship (Zeitoun and Warner, 2006, Water Policy) adds that apparent cooperation can coexist with asymmetric power, so the absence of open conflict is not the same as equity.</p>
<p>Institutional baselines: UN-Water reports 286 transboundary river and lake basins and 592 transboundary aquifers across 153 countries, carrying about 60 percent of global freshwater flow, with operational arrangements covering 90 percent or more of shared waters in only 43 countries.</p>

<h3>Normative frameworks</h3>
<p>Customary law and the 1997 UN Watercourses Convention balance equitable and reasonable utilization against the no significant harm rule, with procedural duties of notification and consultation. Scholars debate whether the procedural turn has improved outcomes or mainly shifted contestation into technical and legal arenas. Benefit-sharing approaches, exemplified by the Columbia River Treaty, reframe allocation as joint optimization of basin-wide benefits, but distributing those benefits and accounting for ecological and Indigenous interests remains contested in renegotiations.</p>

<h3>Epistemics of reading geographically situated news</h3>
<p>For a scholar, news is data with known biases: event selection, source dependence, framing and cartographic choices such as projection, classification breaks and base-map extent. A rigorous reader triangulates across outlets with different national vantage points, distinguishes primary documents (treaties, commission reports, hydrological data) from commentary and treats explanatory claims about "geography causing" events as hypotheses requiring mechanisms. Holding partisan judgment in abeyance is not neutrality about facts; it is a commitment to establishing them before evaluating claims.</p>

<h3>Toward Better Evidence</h3>
<p>Several research directions could strengthen the field. Combining remote-sensing hydrological data with event data would allow tests of whether physical shocks, such as droughts or new reservoirs, predict changes in cooperation independent of media attention. Systematic coding of treaty texts, including flexibility mechanisms, data-sharing provisions and dispute-resolution procedures, permits comparative analysis of design features and their resilience. Qualitative process tracing of negotiations can reveal mechanisms that quantitative studies only infer. Finally, incorporating the perspectives of groups historically excluded from basin governance, including Indigenous nations and downstream rural communities, addresses both normative gaps and measurement bias, since these groups' grievances may never appear in interstate event data.</p>
<p>The common thread is that collective choice over shared geography is an empirical question about institutions, information and power, not a foregone conclusion of either harmony or conflict.</p>

<div class="key-concept">
<h4>Key Concept: Absence of Conflict Is Not Proof of Equity</h4>
<p>Cooperation statistics should be read alongside power asymmetries, measurement bias and the counterfactual of what fair arrangements would look like.</p>
</div>

<div class="fun-fact">
<h4>Open Questions</h4>
<p>How do design principles scale to polycentric, multi-level systems? How can event data capture structural conflict that produces no reported events? How should treaties written for historical hydrology adapt to nonstationary climate regimes?</p>
</div>

<div class="reflection-question">
<h4>Write It in Your Journal</h4>
<p>1. Where would selection bias most threaten inferences in my own research on shared resources or collective choice, and how could I address it?</p>
<p>2. Which normative principle, equitable utilization or no significant harm, do I instinctively favor, and what does that reveal about my vantage point?</p>
<p>3. Design a small study that could distinguish genuine cooperation from asymmetric acquiescence in a shared system I know.</p>
</div>
</div>`
      }
    }
  ],
  activities: [],
  game: {
    id: 'geography-and-power-game',
    type: 'matching',
    title: 'Land and Life Match',
    description: 'Match each geographic feature or idea to how it shapes where people live, trade and decide together.',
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
    id: 'geography-and-power-quiz',
    passingScore: 75,
    questions: [
      {
        id: 'gap-q1',
        question: {
          ELEMENTARY: 'Why did many of the first big towns grow next to rivers?',
          MIDDLE_SCHOOL: 'Why did early cities often grow in river valleys?',
          HIGH_SCHOOL: 'What link between rivers and early cities does the lesson describe?',
          UNDERGRADUATE: 'Which set of features did early river-valley societies commonly share?',
          GRADUATE: 'What is the current view of Wittfogel\u2019s hydraulic hypothesis?',
          PHD: 'What did Acemoglu, Johnson and Robinson\u2019s "reversal of fortune" finding suggest?'
        },
        options: {
          ELEMENTARY: ['Rivers are loud', 'Rivers give water, food and a way to travel', 'Rivers keep people away', 'Rivers are always cold'],
          MIDDLE_SCHOOL: ['Rivers stopped all floods', 'Water and rich soil let farmers grow extra food, so others could do other jobs', 'Rivers made travel impossible', 'Nobody needed to work together near rivers'],
          HIGH_SCHOOL: ['Rivers prevented trade', 'Reliable water and silt created surplus, specialization and a need for coordination', 'Rivers caused every early war', 'River cities never kept records'],
          UNDERGRADUATE: ['Nomadic herding and no writing', 'Irrigated farming, surplus, specialized labor, record keeping and hierarchy', 'Industrial factories and railways', 'Equal-area maps and treaties'],
          GRADUATE: ['Fully confirmed by archaeology', 'Largely set aside; much irrigation was small-scale and states sometimes came first', 'Proven that irrigation always produces democracy', 'Never tested'],
          PHD: ['Geography fixes prosperity permanently', 'Among former colonies, once-prosperous regions became relatively poorer, pointing to institutions', 'Climate alone explains income', 'Colonial institutions had no effects']
        },
        correctIndex: 1,
        explanation: {
          ELEMENTARY: 'Rivers gave people water to drink, water for farms, fish to eat and a way to travel by boat.',
          MIDDLE_SCHOOL: 'Extra food from fertile river land meant some people could become builders, record keepers and traders.',
          HIGH_SCHOOL: 'Surplus allowed specialization, and managing floods and canals required people to coordinate.',
          UNDERGRADUATE: 'The Tigris-Euphrates, Nile, Indus and Yellow River societies shared these core features.',
          GRADUATE: 'Archaeology shows much early irrigation was local, so the strong despotism claim has weakened, though coordination problems remain real.',
          PHD: 'The authors read the reversal as evidence that institutions, not fixed geography, drove divergence; critics debate the instruments and data.'
        }
      },
      {
        id: 'gap-q2',
        question: {
          ELEMENTARY: 'What happens at the top of a river can change...',
          MIDDLE_SCHOOL: 'What is a watershed?',
          HIGH_SCHOOL: 'According to UN-Water, about what share of the world\u2019s freshwater flow comes from basins shared between countries?',
          UNDERGRADUATE: 'Why does the upstream and downstream structure of a basin matter for disputes?',
          GRADUATE: 'What did the Basins at Risk research associate most with conflict risk over shared rivers?',
          PHD: 'Which is a key methodological concern with event-data studies of water cooperation?'
        },
        options: {
          ELEMENTARY: ['Only the top of the river', 'Nothing at all', 'The people and fish farther down the river', 'The color of the sky'],
          MIDDLE_SCHOOL: ['A type of boat', 'A shed that holds water', 'All the land that drains into the same river or outlet', 'A kind of dam'],
          HIGH_SCHOOL: ['About 10 percent', 'About 25 percent', 'About 60 percent', 'All of it'],
          UNDERGRADUATE: ['Downstream users control upstream flows', 'Basins have no boundaries', 'Upstream land use affects downstream users, but rarely the reverse', 'Rivers flow in both directions equally'],
          GRADUATE: ['Rainfall levels alone', 'The number of countries in a basin', 'Rapid change outpacing institutional capacity', 'The length of the river'],
          PHD: ['Event datasets include too many cooperative events', 'Treaties are randomly assigned', 'Media-derived data overrepresent salient conflict and miss structural conflict', 'Water is never measured']
        },
        correctIndex: 2,
        explanation: {
          ELEMENTARY: 'Water flows downhill, so what happens upstream reaches everyone downstream.',
          MIDDLE_SCHOOL: 'A watershed is all the land where rain flows toward the same river or outlet.',
          HIGH_SCHOOL: 'UN-Water reports that transboundary waters account for about 60 percent of global freshwater flow.',
          UNDERGRADUATE: 'This asymmetry is a structural root of many water disputes.',
          GRADUATE: 'Risk rose when physical or political change outpaced the institutions able to manage it.',
          PHD: 'Coding from news reports favors visible conflict, and endogeneity and latent conflict complicate inference.'
        }
      },
      {
        id: 'gap-q3',
        question: {
          ELEMENTARY: 'What can people do when they share a river?',
          MIDDLE_SCHOOL: 'What did researchers find about countries that share rivers?',
          HIGH_SCHOOL: 'What did Elinor Ostrom show about shared resources?',
          UNDERGRADUATE: 'What distinction was central to Ostrom\u2019s response to Hardin?',
          GRADUATE: 'What did Cox, Arnold and Villamayor Tomas (2010) conclude about Ostrom\u2019s design principles?',
          PHD: 'What did common-pool resource experiments find about communication and sanctioning?'
        },
        options: {
          ELEMENTARY: ['Hide the water', 'Talk and make fair rules together', 'Stop using water forever', 'Let one person decide everything'],
          MIDDLE_SCHOOL: ['They always went to war', 'They cooperated much more often than they fought over water', 'They never talked', 'They all stopped using the rivers'],
          HIGH_SCHOOL: ['Shared resources are always ruined', 'Many communities govern shared resources well with local rules they help make', 'Only private ownership works', 'Rules never matter'],
          UNDERGRADUATE: ['Private versus public', 'Open access versus common property', 'Upstream versus downstream', 'Rivers versus lakes'],
          GRADUATE: ['They were rejected', 'They were broadly supported, with refinements recommended', 'They apply only to forests', 'They were never tested'],
          PHD: ['They made no difference', 'They substantially improved outcomes compared with predictions of overuse', 'They worsened overuse', 'Only sanctions mattered; communication hurt']
        },
        correctIndex: 1,
        explanation: {
          ELEMENTARY: 'Talking, listening and making fair rules helps everyone along the river.',
          MIDDLE_SCHOOL: 'Studies of many years of history found cooperation far more common than conflict over shared rivers.',
          HIGH_SCHOOL: 'Ostrom found durable self-governance when users help make rules suited to their place, with fair monitoring and conflict resolution.',
          UNDERGRADUATE: 'Hardin\u2019s tragedy describes open access with no rules, not a defined group with rules it helped make.',
          GRADUATE: 'Their review of 91 studies broadly supported the principles and suggested clarifying some of them.',
          PHD: 'Face-to-face communication and sanctioning options improved cooperation in experiments by Ostrom, Walker and Gardner.'
        }
      },
      {
        id: 'gap-q4',
        question: {
          ELEMENTARY: 'You hear about a new place in the news. What is a good first step?',
          MIDDLE_SCHOOL: 'Which question helps you read a news story with a map in mind?',
          HIGH_SCHOOL: 'What does a geographic lens help you understand about a news story?',
          UNDERGRADUATE: 'Why does the lesson reject environmental determinism?',
          GRADUATE: 'Why does the lesson say a "geography causes X" claim needs a named mechanism?',
          PHD: 'What does the lesson mean by "absence of conflict is not proof of equity"?'
        },
        options: {
          ELEMENTARY: ['Decide who is bad', 'Find the place on a map', 'Stop listening', 'Guess what happened'],
          MIDDLE_SCHOOL: ['Which side is right?', 'What rivers, mountains, coasts or resources are near it?', 'Who is the most famous person there?', 'Is the place far from me?'],
          HIGH_SCHOOL: ['Exactly who is right', 'The pressures and needs people face, not who is right', 'Nothing useful', 'The future, with certainty'],
          UNDERGRADUATE: ['It was too complicated', 'It lacked evidence and was used to rank peoples; environments set possibilities, people choose', 'Geography has no effect at all', 'It was never popular'],
          GRADUATE: ['Mechanisms are optional', 'Without one, the claim cannot be tested or separated from institutional effects', 'Geography is always the cause', 'Only maps count as evidence'],
          PHD: ['Peaceful basins are always fair', 'Apparent cooperation can coexist with power asymmetry, so outcomes need separate evaluation', 'Conflict data are perfect', 'Treaties guarantee justice']
        },
        correctIndex: 1,
        explanation: {
          ELEMENTARY: 'A map shows what is near the place, like water and mountains, which helps you understand it.',
          MIDDLE_SCHOOL: 'Looking at the land and resources helps you understand what people there need and share.',
          HIGH_SCHOOL: 'Geography explains pressures and incentives. It does not tell you who is right; for that you need facts and many viewpoints.',
          UNDERGRADUATE: 'Possibilism replaced determinism: the environment shapes costs and options, and people make choices.',
          GRADUATE: 'Naming a channel, such as transport costs or disease, makes a claim testable and reveals how institutions mediate it.',
          PHD: 'Hydro-hegemony research shows that quiet arrangements can still reflect unequal power, so equity must be assessed directly.'
        }
      }
    ]
  },
  externalResources: [
    { title: 'U.S. Geological Survey Water Science School: Watersheds and Drainage Basins', url: 'https://www.usgs.gov/water-science-school/science/watersheds-and-drainage-basins', type: 'article' },
    { title: 'UN-Water: Transboundary Waters (facts on shared rivers, lakes and aquifers)', url: 'https://www.unwater.org/water-facts/transboundary-waters', type: 'research' },
    { title: 'World History For Us All (UCLA): River Valleys and the Development of Complex Societies, 4000 to 1500 BCE', url: 'https://whfua.history.ucla.edu/units/three/landscape/Era03_landscape3.php', type: 'tool' }
  ]
}
