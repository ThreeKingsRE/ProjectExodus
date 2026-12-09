import type { ArchitecturalElement } from '../../types';

export const ROCK_CUT_FACADE: ArchitecturalElement = {
  id: 'rock-cut-facade',
  slug: 'rock-cut-facade',
  name: 'Rock Cut Facade',
  alternativeNames: ['Carved Facade', 'Excavated Facade', 'Simulated Architecture Facade'],
  pronunciation: {
    phonetic: 'ROK kut fuh SOD',
    language: 'English/French',
  },
  etymology: {
    origin: 'English + French',
    meaning: 'Front face of building carved from rock',
    rootWord: 'rock + cut (carved) + façade (face, from Latin facies)',
  },
  category: 'FACADE',
  subcategory: 'monumental',
  periods: ['medieval-ethiopian', 'nabataean', 'byzantine', 'ancient'],
  regions: ['EAST_AFRICA', 'MIDDLE_EAST', 'ASIA_MINOR'],

  images: {
    primary: '/images/architecture/elements/rock-cut-facade-primary.jpg',
    gallery: [
      '/images/architecture/elements/rock-cut-facade-lalibela.jpg',
      '/images/architecture/elements/rock-cut-facade-petra.jpg',
      '/images/architecture/elements/rock-cut-facade-detail.jpg',
    ],
    diagram: '/images/architecture/diagrams/rock-cut-facade.svg',
  },

  description: {
    ELEMENTARY: 'A rock-cut facade is when artists carve a building\'s front face directly from solid rock, like carving a sculpture! Sometimes they make it look like the building is made of wood or brick, even though it\'s all carved from one huge stone. It\'s like drawing a picture of a house on a rock, but carving it instead!',
    MIDDLE_SCHOOL: 'Rock cut facades are building fronts carved entirely from living rock through excavation rather than construction. What makes them special is that they often simulate the appearance of built architecture, carving details that look like wooden beams, stone courses, or brick patterns that would normally be assembled from separate pieces. Ethiopian examples at Lalibela feature facades imitating Axumite construction techniques with alternating recessed and projecting layers carved to look like timber and stone, even though everything is continuous rock. Unlike cave entrances that simply open into cliff faces, rock cut facades are fully articulated architectural compositions carved from isolated rock masses.',
    HIGH_SCHOOL: 'Rock cut facades represent a unique architectural phenomenon where builders create subtractive simulations of additive construction. The process inverts normal building: instead of assembling components (columns, beams, walls) from separate materials, carvers remove rock to create the appearance of assembled architecture. Ethiopian examples demonstrate sophisticated architectural representation, facades at Lalibela churches show rhythmic alternation of recessed and projecting horizontal bands imitating Axumite timber and stone construction, complete with carved details suggesting beam ends, stone courses, and construction joints that don\'t actually exist. This representational layer serves multiple purposes: maintaining cultural continuity with earlier architectural traditions, demonstrating technical virtuosity, and creating visual richness through surface articulation. The facades include functional elements (doorways, windows) integrated with decorative features (moldings, string courses) all carved from continuous rock. Structural considerations differ from built facades, rock cut versions have no load bearing requirements since everything is monolithic, allowing purely aesthetic articulation.',
    UNDERGRADUATE: 'Rock cut facade design requires understanding the relationship between architectural representation and material reality. Ethiopian facades at Lalibela demonstrate deliberate archaeological quotation: they reproduce Axumite architectural vocabulary from 500+ years earlier, suggesting conscious historicism and cultural memory preservation. The Axumite style featured alternating layers of timber beams and stone courses (horizontal layering creating rhythmic surface articulation), a constructional system dictated by materials and structural requirements. When Zagwe Dynasty carvers reproduced these forms in monolithic rock, structural necessity disappeared: the carved "beams" bear no loads, the "stone courses" aren\'t separate blocks. This transformation raises questions about architectural meaning, do carved forms retain significance when divorced from structural function? Analysis of tool marks reveals carving sequences: facades were typically roughed out during initial building isolation, refined after main mass was defined, and detailed last. The representational simulation required sophisticated understanding of architectural vocabulary: carvers needed knowledge of construction techniques they were simulating, suggesting possible direct experience with built architecture or detailed pattern transmission. Comparative analysis with other rock cut traditions reveals varied approaches, Petra\'s facades emphasize Hellenistic ornamental vocabulary with minimal structural simulation, while Indian rock cut temples (Ellora, Ajanta) simulate complex architectural systems including columns, brackets, and roof forms. Ethiopian examples balance structural representation with surface decoration, creating facades readable as both carved stone and simulated construction.',
    GRADUATE: 'Rock-cut facades present critical case studies for examining relationships between architectural form, structural logic, and representational meaning. Detailed analysis of Lalibela facades reveals multiple representational layers: primary structural simulation (horizontal layering), secondary decorative articulation (moldings, string courses), and tertiary symbolic elements (crosses, religious motifs). The facades demonstrate what architectural theorist Robin Evans termed "projection" - translation between different representational modes. Ethiopian carvers projected three-dimensional built architecture into subtractive excavation, requiring conceptual inversion of construction sequence. Recent photogrammetric documentation enables detailed comparison between carved simulations and surviving Axumite built examples: results show Ethiopian rock-cut facades selectively reproduce certain Axumite features while simplifying or omitting others, suggesting intentional architectural editing rather than direct copying. The question of structural honesty arises - should facades honestly express their material reality (monolithic carved stone) or legitimately represent architectural traditions through simulation? Medieval Ethiopian builders clearly chose representation over expression, prioritizing cultural continuity and architectural reference. Conservation challenges include managing differential weathering between recessed and projecting carved features, monitoring structural stability of undercut elements, and addressing biological growth in carved recesses. Comparative research examines how different cultures approached rock-cut facade design: Nabataean builders at Petra emphasized ornamental elaboration over structural simulation, creating hybrid forms mixing Hellenistic and indigenous vocabularies; Indian rock-cut temples developed conventions for representing timber construction in stone, including carved "wooden" details and structural members purely ornamental in stone context. The Ethiopian approach occupies middle ground: clear structural references to Axumite precedents combined with decorative enrichment and Christian symbolic program.',
    PHD: 'Scholarly engagement with rock-cut facades addresses fundamental questions in architectural theory regarding representation, materiality, authenticity, and cultural transmission. Critical analysis questions simplistic narratives of "imitation" - recent research proposes rock-cut facades as sophisticated architectural quotation creating temporal dialogues between contemporary (Zagwe) and historical (Axumite) traditions, legitimizing new political authority through architectural reference to prestigious precedents. Semiotic analysis examines how facades function as architectural texts readable by contemporary viewers: carved "timber beams" signified specific construction techniques, cultural affiliations, and architectural pedigrees. Investigation of construction methodology through 3D scanning and photogrammetric analysis reveals carving was not uniform across facades - certain sections show precise geometric control while others display more improvisational execution, suggesting different craftsperson skill levels or construction phases. Debate continues regarding knowledge transmission: how did 12th-century Ethiopian carvers obtain detailed understanding of Axumite construction techniques from 500+ years earlier? Theories include: surviving built examples (now lost) serving as direct models; transmitted architectural drawings or templates; oral traditions preserving construction knowledge; or possible contemporary survival of Axumite building techniques in vernacular architecture. Comparative architectural history examines rock-cut facade traditions globally: research identifies common challenges (how to articulate flat rock surfaces? how to represent structural systems without structural necessity?) and diverse solutions. Ethiopian facades emphasize horizontal layering; Petra facades emphasize ornamental frames and pediments; Indian examples simulate complex bracketing and corbelling systems; Cappadocian churches employ simplified architectural frames around openings. Current research questions whether these differences reflect purely aesthetic choices, different source architectures being simulated, varying carving technologies, or different theoretical approaches to representation. Conservation science addresses unique preservation challenges: rock-cut facades weather differently from built facades because material is continuous (no joint failure) but carving creates vulnerable thin sections susceptible to fracture. Heritage management research examines balancing tourism access (facades are primary visual attractions) with preservation requirements and continuing religious functions.',
  },

  history: {
    ELEMENTARY: 'Over 1,000 years ago in Ethiopia, workers carved beautiful building fronts from solid rock at Lalibela. They made the rock look like wooden beams and stone blocks stacked on top of each other - but it was all one piece of stone! Even older are the facades at Petra in Jordan, carved over 2,000 years ago.',
    MIDDLE_SCHOOL: 'Rock-cut facades have ancient origins across multiple cultures. The Nabataean city of Petra (Jordan, 1st century BCE - 1st century CE) features elaborate facades carved into sandstone cliffs, mixing Greek, Roman, and indigenous styles. Ethiopian rock-cut facades developed later (12th-13th centuries CE) during the Zagwe Dynasty at Lalibela, simulating earlier Axumite architectural forms (4th-10th centuries CE). Indian rock-cut architecture at Ajanta and Ellora (2nd century BCE - 10th century CE) demonstrates another independent tradition. Each culture developed distinct approaches: Petra emphasized theatrical ornamental facades as tomb markers; Ethiopia prioritized architectural simulation maintaining cultural continuity; India developed elaborate facades for monastery and temple caves simulating timber construction.',
    HIGH_SCHOOL: 'The development of rock cut facades across cultures reveals both convergent and divergent architectural evolution. The earliest elaborate examples appear in Nabataean Petra (c. 100 BCE, 100 CE), where builders carved monumental facades into sandstone cliffs for royal tombs. These facades combine Hellenistic architectural vocabulary (columns, pediments, entablatures) with Egyptian and indigenous elements. Indian rock cut architecture emerged earlier (Barabar caves, 3rd century BCE) but developed sophisticated facade articulation later at Buddhist monasteries (Ajanta, Ellora). Ethiopian rock cut facades represent distinct tradition, beginning with simple carved churches in Tigray region (possibly 6th to 10th centuries) and culminating in Lalibela\'s elaborate facades (late 12th to 13th centuries). The Ethiopian approach differs significantly from Petra: rather than Hellenistic ornamental vocabulary, Ethiopian facades simulate indigenous Axumite construction techniques. This suggests Ethiopian builders prioritized cultural continuity over external stylistic influences. By the 12th century, when Lalibela churches were carved, Axumite construction techniques were no longer current practice, the facades represent conscious historicism, architectural quotation of forms 500+ years old. This makes them among the earliest documented examples of architectural revival style, predating European Gothic Revival by 600+ years.',
    UNDERGRADUATE: 'Rock-cut facade development must be understood within broader contexts of quarrying technology, architectural patronage, and cultural identity formation. Nabataean Petra represents high-investment funerary architecture - elaborate facades marked royal tombs and demonstrated civic prosperity through monumental carving. Hellenistic influence reflects Nabataean integration into broader Mediterranean cultural sphere while maintaining distinctive rock-cut construction methods. Indian rock-cut facades developed within Buddhist monastic contexts: early examples (Ajanta, c. 2nd century BCE) feature simple architectural frames around cave entrances; later examples (5th-6th centuries CE) simulate complex timber temple architecture in stone. The development reflects architectural ambitions increasing alongside Buddhist institutional power and patronage. Ethiopian rock-cut facades emerge in Christian context, specifically Ethiopian Orthodox tradition emphasizing continuity with Aksumite "golden age." The Zagwe Dynasty (1137-1270 CE) faced legitimacy challenges from Solomonic dynasty claimants; monumental architecture served political functions alongside religious purposes. Architectural historicism - deliberately reproducing Axumite forms - connected Zagwe patronage with prestigious precedents. Analysis reveals Ethiopian facades don\'t simply copy Axumite architecture but selectively emphasize certain features: horizontal layering, rhythmic surface articulation, and suggestion of timber-and-stone construction. This selective quotation suggests sophisticated architectural understanding - builders knew enough about Axumite construction to represent its essential characteristics while adapting to monolithic carving constraints. The facades functioned as architectural manifestos declaring cultural continuity and political legitimacy through built form. Later Ethiopian architecture continued referencing Lalibela precedents: 14th-17th century constructed churches incorporated facade elements derived from rock-cut models, completing full circle from built Axumite origins through rock-cut simulation back to built architecture quoting rock-cut forms.',
    GRADUATE: 'Rock-cut facade development reveals complex intersections of technology, culture, politics, and architectural theory across diverse contexts. Nabataean facade evolution at Petra (c. 100 BCE - 100 CE) demonstrates progressive Hellenization - early tombs feature simple pylon facades derived from Egyptian models, while later examples (Treasury, Monastery) display sophisticated Corinthian orders, broken pediments, and theatrical architectural compositions. Recent research questions traditional chronologies based on style progression: some scholars propose chronological overlapping of "primitive" and "sophisticated" facades, suggesting patron choice and workshop traditions rather than linear stylistic development. Indian rock-cut architecture presents distinct evolutionary trajectory: early Buddhist caves (Barabar, Ajanta Phase I) prioritized interior space with minimal facade articulation; later Hindu temples (Ellora, 6th-8th centuries) developed elaborate facades simulating complex architectural systems including multi-story elevation, columns, brackets, and roof forms. This development reflects changing religious architecture programs - Buddhist monasteries emphasized meditation caves requiring minimal external display, while Hindu temples emphasized darshan (viewing deity) requiring monumental approach sequences and impressive facades. Ethiopian rock-cut facades represent third distinct tradition: unlike Petra\'s funerary program or India\'s monastic/temple functions, Ethiopian facades served active congregational worship. This functional difference influenced design: Ethiopian facades required real doorways and windows (not symbolic portals), incorporated liturgical movement patterns (processional entries, multiple access points), and maintained visual continuity with living architectural traditions. Recent archaeological research excavating around Lalibela churches documents construction sequences: facades were carved after main building mass was isolated but before interior refinement, suggesting builders worked from outside inward. Conservation science reveals facades experience maximum weathering exposure - projecting elements erode faster than recessed surfaces, gradually diminishing carved relief depth. At Petra, sandstone facades show critical deterioration from salt crystallization; limestone Ethiopian facades face biological growth (lichens, mosses) in carved recesses; granite Indian facades demonstrate greatest durability but suffer earthquake damage to delicate carved elements.',
    PHD: 'Academic investigation of rock-cut facades engages architectural history, cultural anthropology, structural geology, and conservation science. Research employing computational photogrammetry and 3D scanning enables unprecedented detailed analysis: at Petra, digital documentation reveals tool mark patterns suggesting multiple workshop traditions and possible chronological phases previously undetectable. At Lalibela, comparison between carved facades and surviving Axumite built examples (like Debre Damo) enables precise analysis of representational accuracy versus creative interpretation - results show Ethiopian carvers simplified certain Axumite construction details while elaborating decorative programs, suggesting prioritization of readable architectural reference over precise reproduction. Theoretical investigation examines ontological status of rock-cut facades: are they facades (implying building interiors) or sculpture (implying solid masses)? Ethiopian churches have genuine interiors supporting "facade" designation, but Petra tombs often have minimal interior spaces - the facade is the architecture. This raises questions about facade authenticity: does facade require building behind it, or can facade exist as independent architectural element? Comparative analysis across rock-cut traditions reveals convergent solutions to shared problems: how to frame openings in rock surfaces? Most traditions develop some version of architectural orders (columns, entablatures) suggesting universal human architectural vocabulary or diffusion of ideas. How to create visual interest on flat rock surfaces? Solutions include relief carving (Petra), simulated structural systems (India, Ethiopia), or painted decoration (Cappadocia). Current research investigates knowledge transmission: how did architectural forms diffuse across regions? At Petra, Hellenistic influence is documented through Nabataean participation in Mediterranean trade networks. Ethiopian architectural knowledge sources remain debated - direct observation of Axumite buildings? Transmitted drawings? Oral traditions? Some scholars propose Ethiopian masons may have maintained Axumite construction knowledge through guild systems, only deploying it when commissioned for Lalibela\'s monumental program. Conservation research addresses divergent preservation challenges across different geologies: Petra\'s sandstone suffers from salt crystallization requiring desalination; Ethiopia\'s volcanic rock faces biological colonization requiring biocide treatments; India\'s granite demonstrates mechanical stability but ornamental details fracture under seismic stress. Heritage management research examines rock-cut facades as simultaneously monuments, religious spaces, and tourism attractions - competing demands require sophisticated management strategies balancing preservation, sacred function, and public access.',
  },

  characteristics: [
    'Carved entirely from living rock through excavation',
    'Simulates appearance of constructed architecture',
    'Often features decorative imitation of structural elements',
    'No actual load-bearing requirements despite structural appearance',
    'Rhythmic alternation of recessed and projecting surfaces',
    'Integration of functional elements (doors, windows)',
    'Horizontal layering imitating course construction',
    'Single continuous material despite appearance of assembly',
  ],

  famousExamples: [
    {
      name: 'Biete Medhane Alem Facade',
      location: 'Lalibela, Ethiopia',
      year: 'c. 1180-1200',
      description: 'Facade simulating Axumite construction with alternating horizontal bands, surrounding world\'s largest monolithic church',
    },
    {
      name: 'Al-Khazneh (The Treasury)',
      location: 'Petra, Jordan',
      year: 'c. 1st century CE',
      description: 'Elaborate Hellenistic facade carved into sandstone cliff, featuring Corinthian columns and ornate pediments',
    },
    {
      name: 'Kailasa Temple Facade',
      location: 'Ellora, India',
      year: 'c. 8th century CE',
      description: 'Monumental Hindu temple facade carved from single rock mass, simulating multistory stone temple architecture',
    },
    {
      name: 'Ad Deir (The Monastery)',
      location: 'Petra, Jordan',
      year: 'c. 1st century CE',
      description: 'Massive rock cut facade, 50 meters wide and 45 meters high, featuring classical architectural elements',
    },
  ],

  confusionPairs: [
    {
      elementId: 'cave-entrance',
      reason: 'Both are carved into rock faces',
      distinction: 'Rock-cut facades are fully articulated architectural compositions simulating built structures; cave entrances are simple openings into natural or excavated caves',
    },
    {
      elementId: 'built-facade',
      reason: 'Both are building fronts with similar visual appearance',
      distinction: 'Built facades are assembled from separate materials with real structural function; rock-cut facades are carved from continuous rock simulating assembled construction',
    },
    {
      elementId: 'relief-sculpture',
      reason: 'Both involve carving decorative forms into stone',
      distinction: 'Rock-cut facades are complete architectural elements with functional openings and spatial depth; relief sculpture is surface decoration on walls or monuments',
    },
  ],

  searchTags: [
    'rock-cut',
    'carved',
    'facade',
    'ethiopia',
    'lalibela',
    'petra',
    'monolithic',
    'excavation',
    'subtractive',
    'simulated architecture',
    'axumite',
    'nabataean',
    'cliff carving',
    'stone architecture',
  ],

  arMetadata: {
    modelPath: '/models/architecture/rock-cut-facade.glb',
    scale: 3.0,
    rotatable: true,
    annotations: [
      { label: 'Horizontal Layering', position: { x: 0, y: 0.5, z: 0.3 } },
      { label: 'Simulated Beam Ends', position: { x: -0.3, y: 0.4, z: 0.3 } },
      { label: 'Carved Doorway', position: { x: 0, y: 0.2, z: 0.3 } },
      { label: 'Recessed Panels', position: { x: 0.3, y: 0.6, z: 0.3 } },
      { label: 'Continuous Rock Mass', position: { x: -0.4, y: 0.3, z: -0.2 } },
    ],
  },

  difficultyScore: 4,
  dateAdded: new Date('2026-01-29'),
  lastUpdated: new Date('2026-01-29'),
};
