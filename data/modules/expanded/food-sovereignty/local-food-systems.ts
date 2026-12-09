import type { ModuleExpansion } from '../types'

const expansion: ModuleExpansion = {
  topicId: 'food-sovereignty',
  moduleKey: 'local-food-systems',
  lessons: [
    {
      id: 'fs-local-1',
      title: 'Food From Close By',
      content: {
        ELEMENTARY: `
<h2>Food From Close By</h2>
<p>Have you ever eaten a strawberry that was picked that very morning? It tastes sweet and juicy! Food that is grown near where you live is called <em>local food</em>. Let's find out why local food is good for people, farmers and the planet.</p>

<h3>Where Does Food Come From?</h3>
<p>Some food travels a very long way before it reaches your plate. A banana might ride on a big ship, then a truck, then sit in a store. Local food takes a short trip. It might come from a farm just outside your town, or even from a garden down the street.</p>
<ul>
<li><strong>Farm:</strong> a place where people grow fruits and vegetables or raise animals for food</li>
<li><strong>Farmer:</strong> a person who works hard to grow the food that we eat every day</li>
<li><strong>Local food:</strong> food that is grown or made close to the place where people eat it</li>
<li><strong>Harvest:</strong> the time when ripe fruits and vegetables are picked from the plants</li>
<li><strong>Season:</strong> a part of the year, like summer or winter, when certain foods are ready to pick</li>
</ul>

<h3>Why Local Food Is Great</h3>
<ol>
<li><strong>It is fresh.</strong> It was picked recently, so it often tastes better.</li>
<li><strong>It helps farmers.</strong> When your family buys from a nearby farm, the money helps that farmer and their neighbors.</li>
<li><strong>You can meet the grower.</strong> At a farmers market you can say hello and ask how the food was grown.</li>
<li><strong>It follows the seasons.</strong> You get to enjoy apples in the fall and juicy tomatoes in the summer.</li>
</ol>

<h3>Things You Can Do</h3>
<ul>
<li>Visit a farmers market with a grown up and try a new vegetable.</li>
<li>Ask at the store which fruits were grown nearby.</li>
<li>Plant a few seeds in a pot and grow your own very local food!</li>
<li>Learn which foods are in season where you live.</li>
</ul>

<h3>Think About It</h3>
<p>Next time you eat a meal, try to guess how far each food traveled. Was it a long trip or a short one? Every time we choose some food from close by, we help our community grow strong, one tasty bite at a time.</p>
`,
        MIDDLE_SCHOOL: `
<h2>How Local Food Connects Communities</h2>
<p>Most of the food in a big supermarket comes through a long chain of companies: farms, packers, shippers, warehouses and stores. A <em>local food system</em> is a shorter chain where food is grown, sold and eaten in the same region. Shorter chains help farmers and eaters get to know each other, and they keep more money in the community.</p>

<h3>Ways to Buy Local Food</h3>
<p>There are several ways that food moves from a nearby farm to your table:</p>
<table>
<thead><tr><th>Way to buy</th><th>How it works</th></tr></thead>
<tbody>
<tr><td>Farmers market</td><td>Farmers set up stands in a public place and sell directly to shoppers</td></tr>
<tr><td>CSA (Community Supported Agriculture)</td><td>Families pay a farm before the season and get a box of food each week</td></tr>
<tr><td>Farm stand</td><td>A small shop at the edge of a farm where people stop to buy fresh produce</td></tr>
<tr><td>Local grocery or cooperative</td><td>A store that buys from farms in the region and labels local products</td></tr>
<tr><td>Farm to school</td><td>School cafeterias buy some ingredients from nearby farms</td></tr>
</tbody>
</table>

<h3>Key Words</h3>
<ul>
<li><strong>Local food system:</strong> the farms, markets and people that grow, sell and eat food within one region</li>
<li><strong>Supply chain:</strong> all the steps food goes through from the farm to the person who eats it</li>
<li><strong>Direct sale:</strong> when a farmer sells food straight to the eater with no store in between</li>
<li><strong>CSA:</strong> community supported agriculture, where people buy a share of a farm harvest in advance</li>
<li><strong>Food miles:</strong> the distance food travels from where it is grown to where it is eaten</li>
<li><strong>Seasonal eating:</strong> choosing foods at the time of year when they naturally ripen nearby</li>
</ul>

<h3>Why It Matters</h3>
<p>In a CSA, families share the risk with the farmer. If a hailstorm damages the lettuce, everyone gets a little less, but the farmer still has money to keep going. That kind of partnership builds trust. Buying directly also means the farmer keeps a bigger share of each dollar, because fewer businesses take a cut along the way.</p>
<p>Local food can also teach us about seasons. In many places you cannot get local strawberries in winter, so people learn to enjoy what grows at each time of year, or to save summer food by canning and freezing.</p>

<h3>Is Local Always Better?</h3>
<p>Not always. Some foods grow much better in other climates, and big ships can carry food very efficiently. How food is grown often matters as much as how far it travels. The best idea is to think about freshness, fairness to farmers and care for the land, not just distance.</p>
`,
        HIGH_SCHOOL: `
<h2>Local Food Systems: Infrastructure, Economics and Community</h2>
<p>A local food system is more than a farmers market on Saturday morning. It is a network of farms, processors, distributors, retailers, institutions and eaters that lets food grown in a region reach people in that same region. Building one requires physical infrastructure, workable business models and community support. This lesson looks at all three, along with the trade offs involved.</p>

<h3>The Missing Middle</h3>
<p>Small farms can sell directly to customers, and very large farms sell to national supply chains. Mid sized farms often fall into a gap: they produce too much to sell only at markets but too little to meet the volume and packaging demands of big distributors. Local food infrastructure tries to fill this "missing middle."</p>
<ul>
<li><strong>Aggregation:</strong> collecting products from many small farms so they can be sold in larger, consistent volumes</li>
<li><strong>Food hub:</strong> a business or organization that aggregates, stores, distributes and markets food from local producers</li>
<li><strong>Cold chain:</strong> refrigerated storage and transport that keeps perishable food safe and fresh</li>
<li><strong>Processing:</strong> washing, cutting, cooking, freezing or packaging raw farm products so buyers can use them</li>
<li><strong>Institutional buyer:</strong> a large purchaser such as a school district, hospital or university dining service</li>
<li><strong>Value chain:</strong> a supply chain built on shared values and fair, long term relationships among partners</li>
</ul>

<h3>The Economics</h3>
<p>When food passes through a long chain, the farmer often receives only a small share of the final price. Direct and regional sales can raise that share. Money spent at locally owned businesses also tends to be respent locally on wages, supplies and services, which economists call a <em>multiplier effect</em>. The size of that effect depends on how much the businesses involved buy from each other rather than from outside the region.</p>
<p>Local food is not automatically cheaper. Small farms lack economies of scale, and labor costs are real. Some programs make local produce more affordable for low income shoppers, for example by matching nutrition benefits spent at farmers markets.</p>

<h3>Comparing Market Channels</h3>
<table>
<thead><tr><th>Channel</th><th>Advantages</th><th>Challenges</th></tr></thead>
<tbody>
<tr><td>Farmers markets</td><td>High price share for farmers, direct relationships</td><td>Time intensive, weather dependent, limited volume</td></tr>
<tr><td>CSA shares</td><td>Upfront cash for farmers, shared risk</td><td>Members may get produce they do not want</td></tr>
<tr><td>Food hubs</td><td>Reach larger buyers, shared trucks and storage</td><td>Thin profit margins, need steady supply and demand</td></tr>
<tr><td>Institutional procurement</td><td>Large, reliable demand</td><td>Strict pricing, safety and delivery requirements</td></tr>
</tbody>
</table>

<h3>Community Benefits and Trade offs</h3>
<p>Supporters point to fresher food, stronger farm livelihoods, preserved farmland near cities and closer ties between eaters and growers. Critics note that "local" says nothing on its own about farming practices, labor conditions or carbon emissions. For many foods, how the food is produced accounts for more of its climate impact than transportation does. A strong local food system therefore pairs proximity with good practices and fair access.</p>

<h3>What You Can Do</h3>
<ol>
<li>Map where food in your school cafeteria comes from.</li>
<li>Compare prices and freshness at a market and a supermarket.</li>
<li>Interview a local farmer about the biggest barriers they face.</li>
</ol>
`,
        UNDERGRADUATE: `
<h2>Analyzing Local and Regional Food Networks</h2>
<p>Interest in local food grew from concerns about long, opaque supply chains, declining farm incomes and the environmental costs of industrial agriculture. Analysts now speak of <em>regional food systems</em> rather than simply local ones, because many goods (grains, dairy, processed foods) need a larger geographic base to be viable. This lesson examines the metrics, policies and network structures used to study and build these systems.</p>

<h3>Core Concepts</h3>
<ul>
<li><strong>Foodshed:</strong> the geographic area that supplies or could supply food to a particular population center</li>
<li><strong>Short food supply chain:</strong> a chain with few intermediaries and close geographic or social ties between producers and consumers</li>
<li><strong>Food miles:</strong> a measure of the distance food travels from production to consumption</li>
<li><strong>Life cycle assessment:</strong> an accounting method that tracks environmental impacts across all stages of a product</li>
<li><strong>Local multiplier:</strong> the additional local economic activity generated when spending circulates among local businesses</li>
<li><strong>Procurement policy:</strong> rules that guide what public institutions buy, sometimes including preferences for local products</li>
</ul>

<h3>The Limits of Food Miles</h3>
<p>Food miles are intuitive but incomplete. Transport emissions depend heavily on mode: per unit of food moved, ocean shipping is very efficient, rail is efficient, trucking is less so, and air freight is by far the most carbon intensive. A small farm truck carrying a light load to market can produce more emissions per kilogram than a full container ship. For many foods, especially animal products, the production stage dominates total emissions. Life cycle studies therefore generally find that what you eat matters more than how far it traveled, with air freighted perishables as a notable exception.</p>
<table>
<thead><tr><th>Stage</th><th>Typical share of impact</th><th>Notes</th></tr></thead>
<tbody>
<tr><td>Production on the farm</td><td>Usually the largest</td><td>Fertilizer, land use, livestock emissions</td></tr>
<tr><td>Processing and packaging</td><td>Variable</td><td>Higher for heavily processed goods</td></tr>
<tr><td>Transport</td><td>Often small</td><td>Large only for air freight or inefficient loads</td></tr>
<tr><td>Retail and household</td><td>Variable</td><td>Refrigeration, cooking and food waste</td></tr>
</tbody>
</table>

<h3>Policy Levers</h3>
<p>Governments support local and regional food through several channels: grants for food hubs and processing facilities, institutional procurement targets, incentives that make produce affordable for nutrition program participants, farmland preservation and technical assistance for new farmers. Policies differ in whether they emphasize economic development, public health, environmental goals or equity, and those emphases shape who benefits.</p>

<h3>Network Structure</h3>
<p>Regional food systems can be analyzed as networks. Hubs, distributors and anchor institutions act as central nodes; their failure or success affects many producers at once. Diverse networks with multiple buyers and channels tend to be more resilient than ones that depend on a single large customer. Trust, shared values and transparent pricing hold these networks together as much as trucks and warehouses do.</p>

<h3>Evaluating a Local Food Initiative</h3>
<ol>
<li>Define the goal: farm income, nutrition, emissions, resilience or equity.</li>
<li>Set a geographic boundary that matches the products involved.</li>
<li>Use life cycle data, not distance alone, to assess environmental claims.</li>
<li>Trace where money flows to estimate local economic effects.</li>
<li>Check who can access the food in terms of price, location and culture.</li>
</ol>
`,
        GRADUATE: `
<h2>Food System Localization: Hubs, Multipliers and Governance</h2>
<p>At the graduate level, local food is best treated as a question of system design: which functions of the food system should be regionalized, at what scale, through which institutions and for whose benefit. Localization is not a single outcome but a strategy with distinct economic, ecological and social rationales. This lesson examines food hubs as intermediary institutions, the economics of local multipliers, and the governance arrangements that shape regional food systems.</p>

<h3>Key Concepts</h3>
<ul>
<li><strong>Food hub:</strong> an intermediary that actively manages aggregation, distribution and marketing of source identified food from regional producers</li>
<li><strong>Economic multiplier:</strong> the ratio of total regional economic activity to an initial expenditure, reflecting how much spending is respent locally</li>
<li><strong>Import substitution:</strong> replacing goods bought from outside a region with goods produced inside it</li>
<li><strong>Anchor institution:</strong> a large, place based organization such as a hospital or university whose purchasing can stabilize local markets</li>
<li><strong>Values based supply chain:</strong> a chain in which partners share commitments to fair prices, transparency and product differentiation</li>
<li><strong>Defensive localism:</strong> a critique describing local food efforts that exclude outsiders or ignore inequality within the locality</li>
</ul>

<h3>Food Hubs as Institutions</h3>
<p>Food hubs take many forms: nonprofit, cooperative, for profit and public. Their core services typically include aggregation, cold storage, light processing, distribution, marketing and producer support such as food safety training. Many hubs operate on thin margins and struggle to reach the volume needed to cover fixed costs. Common risks include dependence on grant funding, a narrow base of buyers, seasonal supply swings and the difficulty of competing with conventional distributors on price.</p>
<table>
<thead><tr><th>Hub model</th><th>Strengths</th><th>Typical risks</th></tr></thead>
<tbody>
<tr><td>Nonprofit</td><td>Mission focus, access to grants, community trust</td><td>Funding volatility, weak commercial discipline</td></tr>
<tr><td>Producer cooperative</td><td>Farmer ownership and control of pricing</td><td>Capital constraints, slow decision making</td></tr>
<tr><td>For profit</td><td>Commercial efficiency, scalable</td><td>Mission drift under margin pressure</td></tr>
<tr><td>Public or quasi public</td><td>Infrastructure investment, long horizon</td><td>Political cycles, bureaucratic rigidity</td></tr>
</tbody>
</table>

<h3>Interpreting Multiplier Claims</h3>
<p>Advocates often cite multiplier effects to justify public support. Input-output models estimate these effects, but results depend on assumptions. Gross multipliers can overstate benefits if they ignore displacement: a dollar spent at a farmers market may simply be a dollar not spent at a local grocery. Net impact analysis asks what spending would have happened otherwise. Local ownership and local input purchasing raise multipliers; heavy reliance on imported inputs lowers them.</p>

<h3>Governance and Equity</h3>
<p>Regional food systems are shaped by municipal planning, state agricultural agencies, food policy councils, public health departments and philanthropic funders. Fragmented authority creates coordination problems. Equity concerns are central: premium local markets can serve affluent consumers while low income neighborhoods and farmworkers see few benefits. Scholars warn against assuming that local scale is inherently just. Effective strategies pair localization with affordability programs, fair labor standards and support for producers who have historically faced barriers to land and credit.</p>

<h3>Evaluation Framework</h3>
<ol>
<li>Specify which outcomes localization is meant to deliver and for whom.</li>
<li>Use net rather than gross economic impact estimates.</li>
<li>Assess hub financial viability under realistic volume and price assumptions.</li>
<li>Measure distributional effects on consumers, farmers and workers.</li>
<li>Compare localization with alternative strategies that pursue the same goals.</li>
</ol>
`,
        PHD: `
<h2>Research Frontiers in Local Food System Resilience</h2>
<p>Scholarship on local food has moved from advocacy and case description toward systematic study of resilience, supply chain design and policy effectiveness. Disruptions to global supply chains, extreme weather and public health emergencies have renewed questions about whether regionalized systems absorb shocks better than globalized ones, or merely trade one set of vulnerabilities for another. This lesson surveys concepts, methods and open debates.</p>

<h3>Analytical Concepts</h3>
<ul>
<li><strong>Resilience:</strong> the capacity of a system to absorb disturbance, adapt and continue to deliver its essential functions</li>
<li><strong>Redundancy:</strong> the presence of multiple suppliers, routes or channels that can substitute when one fails</li>
<li><strong>Modularity:</strong> a network structure of semiindependent parts that limits the spread of failures</li>
<li><strong>Self sufficiency ratio:</strong> the share of a region's food demand that could be met by its own production</li>
<li><strong>Facility location model:</strong> an optimization method that chooses where to place hubs or processing plants to minimize cost or risk</li>
<li><strong>Scale politics:</strong> the view that the meaning and effects of "local" are produced by social and political processes rather than given by geography</li>
</ul>

<h3>Is Local More Resilient?</h3>
<p>The resilience argument for localization rests on redundancy and modularity: diverse regional suppliers may keep food flowing when distant chains break. The counterargument is that local production is exposed to correlated regional shocks such as drought or flood, while trade allows diversification across climates. Many researchers now frame the question as one of portfolio design, seeking a balance of local, regional and global sourcing that limits exposure to any single failure mode.</p>
<table>
<thead><tr><th>Property</th><th>Favors localization</th><th>Favors broader trade</th></tr></thead>
<tbody>
<tr><td>Exposure to distant disruptions</td><td>Reduced dependence on long haul logistics</td><td>Not applicable</td></tr>
<tr><td>Exposure to regional climate shocks</td><td>Not applicable</td><td>Diversification across growing regions</td></tr>
<tr><td>Speed of adaptation</td><td>Shorter feedback loops, relational trust</td><td>Larger firms with more capital to reroute</td></tr>
<tr><td>Cost efficiency</td><td>Lower transport for bulky perishables</td><td>Economies of scale and comparative advantage</td></tr>
</tbody>
</table>

<h3>Modeling Methods</h3>
<p>Foodshed analysis estimates how much of a population's diet could be produced within a given radius, using land capability, yields and dietary scenarios; results are highly sensitive to diet assumptions, particularly the share of animal products. Supply chain optimization uses mixed-integer programming to site hubs and processing facilities, increasingly with stochastic or robust formulations to incorporate disruption risk. Network analysis characterizes connectivity and centrality among actors, while agent-based models explore how farmer, buyer and policy decisions interact over time. Life-cycle assessment remains central for environmental claims, but debates continue over allocation methods and system boundaries.</p>

<h3>Policy Effectiveness</h3>
<p>Evaluating local food policy is methodologically difficult. Programs are rarely randomized, outcomes such as farm viability unfold over long periods, and selection effects are strong because motivated farmers and communities are more likely to participate. Researchers use quasi experimental designs, mixed methods and longitudinal case studies, but attribution remains contested. There is also debate about which outcomes to prioritize, since economic, environmental and equity goals can conflict.</p>

<h3>Critical Perspectives</h3>
<p>Critical geographers argue against the "local trap," the assumption that local scale is inherently more sustainable or just. Food sovereignty scholarship reframes the issue around democratic control and the rights of producers and communities, so that scale becomes one variable among many rather than the goal itself.</p>

<h3>Open Research Directions</h3>
<ol>
<li>Empirical comparisons of supply continuity in regional and global chains during real disruptions.</li>
<li>Stochastic optimization of hub networks that includes climate and labor risk.</li>
<li>Methods for estimating net rather than gross economic effects of local purchasing.</li>
<li>Integration of equity metrics into foodshed and supply chain models.</li>
<li>Comparative governance studies of how regions coordinate food system planning.</li>
</ol>
`,
      },
    },
  ],
  quiz: [
    {
      id: 'flq1',
      question: {
        ELEMENTARY: 'Why is local food good?',
        MIDDLE_SCHOOL: 'What is a CSA?',
        HIGH_SCHOOL: 'What is a food hub?',
        UNDERGRADUATE: 'Why is food miles an incomplete measure of environmental impact?',
        GRADUATE: 'What core services do food hubs typically provide?',
        PHD: 'What does foodshed analysis estimate?',
      },
      options: {
        ELEMENTARY: ['It is fresh and helps farmers nearby', 'It always comes in plastic packages', 'It is always cheaper than any other food', 'It never goes bad'],
        MIDDLE_SCHOOL: ['People pay a farm before the season and get a share of the harvest', 'A chain of large supermarkets', 'A type of farm tractor', 'A government food inspection'],
        HIGH_SCHOOL: ['A business that aggregates, stores, distributes and markets food from local producers', 'A single family restaurant', 'A national fast food chain', 'A home vegetable garden'],
        UNDERGRADUATE: ['Production often causes more of the impact than transport does', 'Transport is always the largest source of emissions', 'Distance has nothing to do with emissions', 'It counts only air freight'],
        GRADUATE: ['Aggregation, storage, distribution, marketing and producer support', 'Only selling food at retail', 'Only lending money to farmers', 'Only setting national food prices'],
        PHD: ['How much of a population diet could be produced within a given area', 'The exact price of food in global markets', 'The number of restaurants in a city', 'How fast trucks can drive between cities'],
      },
      correctIndex: 0,
      explanation: {
        ELEMENTARY: 'Local food was picked recently, so it is fresh, and buying it helps farmers in your community.',
        MIDDLE_SCHOOL: 'In Community Supported Agriculture, families buy a share in advance and share the season with the farm.',
        HIGH_SCHOOL: 'Food hubs collect products from many farms so they can reach larger buyers efficiently.',
        UNDERGRADUATE: 'Life cycle studies show farm production usually dominates, so distance alone can mislead.',
        GRADUATE: 'Hubs bundle aggregation, cold storage, distribution, marketing and producer support services.',
        PHD: 'Foodshed analysis uses land, yields and diet scenarios to estimate regional food self-sufficiency.',
      },
    },
    {
      id: 'flq2',
      question: {
        ELEMENTARY: 'Where can you meet the farmer who grew your food?',
        MIDDLE_SCHOOL: 'What are food miles?',
        HIGH_SCHOOL: 'What is the "missing middle" in local food systems?',
        UNDERGRADUATE: 'Which way of moving food is usually the most carbon intensive?',
        GRADUATE: 'Why can gross multiplier estimates overstate the benefits of local purchasing?',
        PHD: 'What is the main argument that local food systems may be MORE vulnerable to some shocks?',
      },
      options: {
        ELEMENTARY: ['Inside a cereal box', 'At a farmers market', 'At the movie theater', 'On a cartoon'],
        MIDDLE_SCHOOL: ['The number of farmers in a town', 'The distance food travels from where it is grown to where it is eaten', 'The speed of a delivery truck', 'The price of food per kilogram'],
        HIGH_SCHOOL: ['Farms that have no crops at all', 'Mid sized farms too big for direct markets but too small for national distributors', 'The center aisle of a supermarket', 'Farms located exactly between two cities'],
        UNDERGRADUATE: ['Ocean shipping', 'Air freight', 'Rail', 'A fully loaded freight train'],
        GRADUATE: ['They ignore displacement of spending that would have happened locally anyway', 'They always undercount benefits', 'They are banned by law', 'They only measure farm yields'],
        PHD: ['Local production can be hit by correlated regional shocks like drought', 'Local farms never face weather risk', 'Trade always fails first', 'Local systems have no farms'],
      },
      correctIndex: 1,
      explanation: {
        ELEMENTARY: 'At a farmers market, farmers sell their own food and you can say hello.',
        MIDDLE_SCHOOL: 'Food miles measure the distance food travels, though distance is not the whole story.',
        HIGH_SCHOOL: 'Mid sized farms often lack a market channel that fits their volume, and hubs try to fill that gap.',
        UNDERGRADUATE: 'Air freight emits far more per unit of food moved than ships, trains or full trucks.',
        GRADUATE: 'Net impact analysis asks what would have been spent otherwise, which gross multipliers skip.',
        PHD: 'A single region can face drought or flood all at once, while trade spreads risk across climates.',
      },
    },
    {
      id: 'flq3',
      question: {
        ELEMENTARY: 'What does "in season" mean?',
        MIDDLE_SCHOOL: 'In a CSA, what happens if a storm damages some crops?',
        HIGH_SCHOOL: 'What is a cold chain?',
        UNDERGRADUATE: 'What is a foodshed?',
        GRADUATE: 'What is an anchor institution?',
        PHD: 'In network terms, why can modularity improve resilience?',
      },
      options: {
        ELEMENTARY: ['The food is very cold', 'The food is wrapped in paper', 'The food is ripe and ready at that time of year nearby', 'The food is sold only at night'],
        MIDDLE_SCHOOL: ['The farmer must give all the money back', 'The store pays for the damage', 'Members share the risk and may get a little less', 'Nothing can ever change'],
        HIGH_SCHOOL: ['A metal chain used on tractors', 'A list of winter vegetables', 'Refrigerated storage and transport that keeps perishable food safe', 'A line of people waiting for ice cream'],
        UNDERGRADUATE: ['A storage building on a farm', 'A shed where tools are kept', 'The area that supplies or could supply food to a population center', 'A tax on imported food'],
        GRADUATE: ['A ship anchor used for fishing', 'A national bank', 'A large place based buyer such as a hospital or university', 'A rule against food imports'],
        PHD: ['It makes every part depend on one supplier', 'It removes all links between actors', 'Semiindependent parts limit how far a failure spreads', 'It guarantees the lowest cost'],
      },
      correctIndex: 2,
      explanation: {
        ELEMENTARY: 'Foods are in season when they naturally ripen where you live, like apples in the fall.',
        MIDDLE_SCHOOL: 'CSA members share the good and bad seasons with the farmer, which helps the farm survive.',
        HIGH_SCHOOL: 'The cold chain keeps fruits, vegetables, dairy and meat cool from farm to buyer.',
        UNDERGRADUATE: 'A foodshed, like a watershed, describes where a place could draw its food from.',
        GRADUATE: 'Anchor institutions buy large, steady volumes that can stabilize local food markets.',
        PHD: 'Modular networks contain failures within one part instead of letting them cascade.',
      },
    },
    {
      id: 'flq4',
      question: {
        ELEMENTARY: 'Which is a fun way to grow your own very local food?',
        MIDDLE_SCHOOL: 'Why does a farmer often earn more from a direct sale?',
        HIGH_SCHOOL: 'What is a common challenge for farmers markets?',
        UNDERGRADUATE: 'Which step belongs in evaluating a local food initiative?',
        GRADUATE: 'What does the critique of "defensive localism" warn about?',
        PHD: 'Why is it hard to evaluate the effects of local food policies?',
      },
      options: {
        ELEMENTARY: ['Throwing seeds in the trash', 'Watching TV all day', 'Buying only candy', 'Planting seeds in a pot'],
        MIDDLE_SCHOOL: ['Because the food is smaller', 'Because direct sales are illegal', 'Because the farmer pays more taxes', 'Because fewer businesses take a share of the price'],
        HIGH_SCHOOL: ['They have unlimited volume', 'They never depend on weather', 'Farmers keep none of the money', 'They take a lot of time and depend on the weather'],
        UNDERGRADUATE: ['Assume local is always lowest carbon', 'Ignore who can afford the food', 'Use distance as the only measure', 'Check access in terms of price, location and culture'],
        GRADUATE: ['That local efforts always reduce inequality', 'That food hubs are too profitable', 'That trade is always unfair', 'Local efforts can exclude outsiders or ignore inequality within the place'],
        PHD: ['Programs are randomized perfectly', 'Outcomes appear immediately', 'There is too much clean data', 'Selection effects and long time frames make attribution difficult'],
      },
      correctIndex: 3,
      explanation: {
        ELEMENTARY: 'Even a pot of herbs on a windowsill is local food you grew yourself!',
        MIDDLE_SCHOOL: 'With no stores or shippers in between, more of each dollar goes to the farmer.',
        HIGH_SCHOOL: 'Selling at markets takes many hours and bad weather can keep shoppers away.',
        UNDERGRADUATE: 'A good evaluation asks who can actually reach and afford the food.',
        GRADUATE: 'Local scale is not automatically just; inequality can exist within the locality.',
        PHD: 'Motivated participants self-select and effects unfold slowly, so causal claims are hard.',
      },
    },
    {
      id: 'flq5',
      question: {
        ELEMENTARY: 'What is a harvest?',
        MIDDLE_SCHOOL: 'Is local food always the best choice for the planet?',
        HIGH_SCHOOL: 'What is the multiplier effect?',
        UNDERGRADUATE: 'Why do analysts often talk about regional rather than strictly local food systems?',
        GRADUATE: 'Which factor tends to raise a local economic multiplier?',
        PHD: 'What do critics mean by the "local trap"?',
      },
      options: {
        ELEMENTARY: ['The time when ripe food is picked from plants', 'A kind of tractor', 'A rainy day', 'A food that is frozen'],
        MIDDLE_SCHOOL: ['Not always, because how food is grown matters too', 'Yes, distance is the only thing that matters', 'No, local food is always worse', 'Only if it comes in a box'],
        HIGH_SCHOOL: ['Money spent at local businesses is respent locally on wages and supplies', 'Prices always double every year', 'Farmers grow twice as many crops', 'Stores multiply their shelves'],
        UNDERGRADUATE: ['Many goods like grains and dairy need a larger geographic base to be viable', 'Regional food is always imported', 'Local food is illegal in most places', 'Regions have no farms'],
        GRADUATE: ['Local ownership and buying inputs locally', 'Buying all inputs from far away', 'Sending profits to distant shareholders', 'Closing local businesses'],
        PHD: ['Assuming local scale is inherently more sustainable or just', 'Being unable to leave a farmers market', 'A law requiring local purchases', 'A type of pest on local farms'],
      },
      correctIndex: 0,
      explanation: {
        ELEMENTARY: 'Harvest is when farmers pick fruits and vegetables that are ripe and ready.',
        MIDDLE_SCHOOL: 'Farming methods and how food is grown can matter as much as how far it traveled.',
        HIGH_SCHOOL: 'Local spending circulates through the community, supporting more jobs and businesses.',
        UNDERGRADUATE: 'A regional scale lets products like grain, dairy and processed foods reach viable volumes.',
        GRADUATE: 'When money stays with local owners and suppliers, more of it circulates locally.',
        PHD: 'The local trap treats scale as a goal in itself instead of asking who controls the system and how.',
      },
    },
  ],
}

export default expansion
