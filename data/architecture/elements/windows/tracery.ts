import type { ArchitecturalElement } from '../../types';

export const TRACERY: ArchitecturalElement = {
  id: 'tracery',
  slug: 'tracery',
  name: 'Tracery',
  alternativeNames: ['Stone Tracery', 'Window Tracery', 'Gothic Tracery'],
  pronunciation: {
    phonetic: 'TRAY-sur-ee',
    language: 'English',
  },
  etymology: {
    origin: 'French',
    meaning: 'From "tracer" meaning to draw or outline, referring to the drawn patterns',
    rootWord: 'tracerie (French)',
  },
  category: 'WINDOW',
  subcategory: 'window_ornament',
  periods: ['GOTHIC', 'GOTHIC_REVIVAL', 'NEO_GOTHIC'],
  regions: ['WESTERN_EUROPE', 'NORTHERN_EUROPE', 'NORTH_AMERICA'],

  images: {
    primary: '/images/architecture/elements/tracery-primary.jpg',
    gallery: [
      '/images/architecture/elements/tracery-plate.jpg',
      '/images/architecture/elements/tracery-geometric.jpg',
      '/images/architecture/elements/tracery-flamboyant.jpg',
    ],
    diagram: '/images/architecture/diagrams/tracery-types.svg',
  },

  description: {
    ELEMENTARY: 'Tracery is the beautiful stone pattern you see in Gothic church windows, especially the curved and pointed shapes at the top of tall windows. Imagine a spider web made of stone that holds pieces of colored glass! Medieval stone workers carved these intricate patterns by hand, creating circles, teardrops, flower shapes, and fancy curves. The tracery not only looks beautiful but also holds all the heavy glass in place. Each window pattern is like a delicate stone lace!',
    MIDDLE_SCHOOL: 'Tracery is the ornamental stonework that forms patterns within Gothic windows, particularly in the window heads (upper portions). These slender stone bars (called mullions and ribs) divide window openings into smaller sections and create decorative patterns filled with stained glass. Tracery evolved through several stages: plate tracery (openings cut through solid stone), geometric tracery (circles and simple shapes), flowing/curvilinear tracery (flowing organic curves), and Flamboyant tracery (flame-like patterns). Besides being decorative, tracery serves structural purposes-supporting the glass and distributing wind loads. Tracery became a defining characteristic of Gothic architecture and a way to identify different Gothic periods.',
    HIGH_SCHOOL: 'Tracery represents one of Gothic architecture\'s most distinctive features-ornamental stone openwork forming patterns in window heads, rose windows, and wall panels. The evolution from plate tracery to bar tracery marks a crucial Gothic development. Plate tracery (c. 1200-1230) involved cutting openings through solid stone walls. Bar tracery (from c. 1230) employed thin stone mullions branching into decorative patterns, enabling larger window areas and more complex designs. Tracery styles evolved chronologically: Early English geometric tracery (circles, trefoils, quatrefoils), Decorated flowing/curvilinear tracery (ogee curves and organic forms), and Perpendicular panel tracery (vertical emphasis and rectilinear panels). French Flamboyant Gothic featured undulating flame-like patterns. Structurally, tracery transfers wind loads from glass to window framing and masonry. The delicate appearance belies sophisticated engineering-stone must be strong enough to support glass weight while maintaining slender profiles.',
    UNDERGRADUATE: 'Tracery analysis encompasses structural engineering, artistic development, and stylistic evolution within Gothic architecture. The transition from plate to bar tracery represents significant technological and aesthetic innovation. Plate tracery\'s limitations (openings cut through thick stone, restricted window size) gave way to bar tracery\'s possibilities (thin stone mullions enabling larger windows, complex patterns). Engineering challenges include designing stone sections strong enough to support glass and resist wind while maintaining visual delicacy. Stone selection (fine grained limestone enabling detailed carving), jointing systems, and iron reinforcement (ferramenta) all contribute to tracery stability. Artistic development shows increasing complexity: geometric tracery\'s compass drawn patterns (circles, trefoils, quatrefoils in regular arrangements), Decorated tracery\'s flowing organic forms (ogee curves, reticulated patterns, naturalistic elements), and Perpendicular tracery\'s vertical panel systems. Regional variations emerged: French Rayonnant radiating patterns, English Decorated inventiveness, French Flamboyant undulating curves, German Sondergotik elaborate networks. Tracery extended beyond windows to wall surfaces (blind tracery), screens, and furniture. Gothic Revival architects studied medieval tracery, recreating historical patterns and developing new variations. Analysis must address tracery\'s multiple functions: structural support, light modulation, artistic expression, and stylistic identification.',
    GRADUATE: 'Critical tracery scholarship addresses technological innovation, design methodology, regional traditions, and symbolic meanings within Gothic architectural culture. The plate to bar tracery transition (c. 1220s 1230s) represents conceptual shift from pierced wall to skeletal framework. Reims Cathedral (begun 1211) and Amiens Cathedral (begun 1220) demonstrate transitional forms. By mid 13th century, bar tracery enabled increasingly complex patterns Rayonnant Gothic (Sainte Chapelle, 1241 to 1248) exemplifies radiating geometric tracery. Structural analysis reveals engineering sophistication section design balancing strength and slenderness, stress distribution in curved elements, wind load resistance. Master masons developed geometric design methods compass and straightedge constructions, proportional systems, pattern books (like Villard de Honnecourt\'s). Regional studies reveal distinctive traditions: English Decorated tracery\'s inventive forms (Exeter Cathedral), French Flamboyant\'s flame patterns (Saint Maclou, Rouen), German net vaulting extended to window tracery. Symbolic interpretation addresses tracery meaning geometric perfection reflecting divine order, specific forms carrying iconographic significance (trefoils as Trinity, quatrefoils as evangelists). Tracery deterioration mechanisms include stone decay, iron ferramenta corrosion, and structural movement. Conservation challenges involve stone replacement, structural stabilization, and balancing authenticity with safety. Gothic Revival tracery raises questions about archaeological accuracy versus creative interpretation-Pugin\'s scholarly approach versus later eclectic applications.',
    PHD: 'Advanced tracery scholarship requires interdisciplinary methodologies: structural engineering analyzing load distribution and material stress; art history examining design evolution and regional variations; geometry investigating design methods and proportional systems; conservation science addressing deterioration and treatment; and architectural theory interpreting tracery meaning and function. Research questions include: What geometric methods did medieval masons use to design tracery? How did tracery construction techniques evolve? What regional factors shaped distinctive tracery traditions? What symbolic meanings attached to tracery forms? How should conservation balance historical authenticity with structural safety? What relationships existed between tracery design and theological concepts? Primary sources include medieval pattern books (Villard de Honnecourt, Mathes Roriczer), building accounts documenting construction, treatises addressing geometry, and physical evidence from building archaeology. Theoretical frameworks encompass structural mechanics (stress analysis in slender stone elements), geometry (medieval design methods), iconography (symbolic interpretation), materiality (stone properties and working), phenomenology (experience of patterned light), and conservation theory (intervention principles). Methodological approaches include photogrammetry and laser scanning (precise documentation), finite element analysis (structural behavior modeling), geometric reconstruction (design methodology analysis), and petrographic analysis (stone identification and condition). Key debates address: dating tracery development and regional transmission; interpreting geometric design methods; assessing symbolic versus aesthetic motivations; and establishing appropriate conservation interventions. Emerging research employs digital fabrication to test medieval construction methods, computational analysis of tracery geometry, and climate change impacts on historic tracery stone.',
  },

  history: {
    ELEMENTARY: 'Tracery was invented in France about 800 years ago when builders figured out how to make stone so thin and delicate it looked like lace! At first, they cut simple holes through thick stone walls. Then someone had the brilliant idea of using thin stone bars to create patterns, which meant they could make HUGE windows filled with colorful glass. Over time, the patterns got more and more fancy first simple circles, then flowing curves, and finally wild flame like shapes. Each region developed its own favorite tracery styles. When people fell in love with Gothic architecture again in the 1800s, they brought tracery back!',
    MIDDLE_SCHOOL: 'Tracery developed in early 13th-century France as Gothic architecture evolved. Plate tracery (c. 1200-1230) came first-openings cut through solid stone, seen at Chartres Cathedral. Bar tracery emerged around 1230 at Reims Cathedral, with thin stone mullions branching into patterns. This innovation enabled larger windows and more complex designs. Geometric tracery (c. 1230-1300) featured circles, trefoils, and quatrefoils. English Decorated style (c. 1280-1350) developed flowing curvilinear tracery with ogee curves. French Flamboyant Gothic (c. 1350-1520) created flame-like undulating patterns. English Perpendicular (c. 1350-1550) emphasized vertical panel tracery. Gothic Revival architects (1800s-1900s) studied medieval examples and recreated tracery in churches, universities, and civic buildings.',
    HIGH_SCHOOL: 'Tracery evolution reflects Gothic architecture\'s technical and artistic development. Early Gothic churches (Notre-Dame Paris, begun 1163) featured modest window subdivisions. Plate tracery emerged c. 1200-1230 (Chartres Cathedral west facade) with circular openings cut through solid spandrels. The revolutionary shift to bar tracery occurred c. 1220s-1230s at Reims Cathedral (begun 1211) and Amiens Cathedral (begun 1220), where thin stone mullions branched into patterns. This enabled larger windows and complex designs. High Gothic/Rayonnant (c. 1230-1350) developed geometric tracery-circles, trefoils, quatrefoils in radiating patterns (Sainte-Chapelle, 1241-1248). English Decorated style (c. 1280-1350) introduced flowing curvilinear tracery with ogee curves and reticulated patterns (Exeter Cathedral, Wells Cathedral). French Flamboyant (c. 1350-1520) created undulating flame-like forms (Saint-Maclou Rouen, Saint-Waudru Mons). English Perpendicular (c. 1350-1550) emphasized vertical panel tracery (King\'s College Chapel Cambridge, Henry VII Chapel Westminster). Regional variations developed across Europe. Gothic Revival brought scholarly study and recreation of medieval tracery.',
    UNDERGRADUATE: 'Tracery development demonstrates Gothic architecture\'s progressive structural and artistic refinement. Proto-tracery appears in late 12th-century works (Laon Cathedral). Plate tracery (c. 1200-1230) at Chartres west facade and Laon rose window represented transitional stage-openings cut through solid stone. Bar tracery emergence (c. 1220s-1230s) at Reims and Amiens marked conceptual breakthrough-skeletal stone framework supporting glass. Early bar tracery featured simple geometric divisions. Rayonnant Gothic (c. 1240-1350) developed complex radiating geometric patterns-Sainte-Chapelle exemplifies sophisticated circular and polygonal forms integrated with architecture. English development diverged: Geometric Decorated (c. 1250-1290) maintained compass-drawn forms, Curvilinear Decorated (c. 1290-1350) introduced flowing ogee curves and naturalistic elements (Exeter Cathedral east window). French Flamboyant (from c. 1350) created continuous flame-like undulations (Tour de Beurre, Rouen Cathedral). English Perpendicular (from c. 1350) emphasized rectilinear panels and vertical lines (Gloucester Cathedral choir, King\'s College Chapel). German Sondergotik developed distinctive net patterns. Iberian Gothic showed Islamic influences. Construction techniques involved careful stone cutting, iron ferramenta reinforcement, and precise jointing. Design methods employed geometric principles-compass constructions, proportional systems, pattern transmission through drawings and templates. Gothic Revival involved archaeological study (Pugin, Viollet-le-Duc), pattern documentation, and both accurate recreation and creative variation.',
    GRADUATE: 'Critical tracery scholarship addresses technological innovation, design methodology, artistic evolution, regional traditions, and symbolic dimensions. The plate-to-bar tracery transition represents major conceptual shift-from additive (cutting openings in solid wall) to skeletal thinking (framework supporting infill). Analysis of transitional works (Reims, Amiens, Westminster Abbey) reveals experimental development. Structural research addresses engineering challenges: section design for strength while maintaining slenderness, stress distribution in complex geometries, wind load resistance, stone selection for workability and durability. Geometric analysis examines design methods: medieval masons\' use of compass and straightedge, proportional systems (ad quadratum, ad triangulum), pattern book evidence (Villard de Honnecourt, Mathes Roriczer). Regional scholarship documents distinctive traditions: French Rayonnant geometric precision, English Decorated inventiveness and naturalism, French Flamboyant continuous curves, English Perpendicular rectilinear systems, German complex networks, Iberian Islamic-influenced patterns. Iconographic investigation examines symbolic meanings: geometric forms as divine perfection, specific numbers and shapes carrying theological significance, naturalistic elements referencing creation. Building accounts reveal workshop organization, stone sourcing, construction costs. Conservation research addresses deterioration (stone decay, iron corrosion, structural movement) and treatment strategies (consolidation, replacement, structural reinforcement). Gothic Revival reception involved both scholarly archaeology and creative reinterpretation-debates about authenticity versus contemporary expression.',
    PHD: 'Advanced tracery scholarship employs multiple disciplinary approaches: structural engineering (analyzing medieval empirical understanding and contemporary analytical methods); geometric analysis (reconstructing design methods); art history (documenting evolution and regional variations); medieval studies (examining cultural context); conservation science (investigating deterioration and developing treatments); and architectural theory (interpreting meaning and function). Research questions include: What geometric knowledge and methods enabled medieval tracery design? How did structural understanding evolve enabling increasingly complex forms? What factors drove regional style variations? What symbolic and theological meanings attached to tracery patterns? How did workshop practices transmit tracery design knowledge? What conservation approaches best address historic tracery deterioration while maintaining authenticity? Primary sources include surviving tracery (archaeological evidence), medieval pattern books and drawings, building accounts, theoretical treatises, and later antiquarian documentation. Methodological frameworks encompass structural mechanics (stress analysis), medieval geometry (reconstruction of design methods), iconology (symbolic interpretation), materiality studies (stone properties and working techniques), phenomenology (light experience), and conservation theory (intervention ethics). Analytical methods include photogrammetry and laser scanning (precise documentation), geometric analysis (pattern reconstruction), finite element modeling (structural behavior), petrographic analysis (stone characterization), and dendrochronology (dating wooden templates/centering). Key debates address: chronology and geographic origins of tracery innovations; relative importance of structural versus aesthetic motivations; interpretation of geometric design evidence; symbolic meanings versus practical/aesthetic considerations; and appropriate conservation interventions balancing authenticity, safety, and functionality. Emerging research employs computational geometry (analyzing pattern complexity), digital fabrication (testing construction methods), and climate modeling (predicting future deterioration).',
  },

  characteristics: [
    'Ornamental stonework in Gothic window heads',
    'Evolved from plate tracery to bar tracery',
    'Creates patterns filled with stained glass',
    'Styles: geometric, curvilinear, Flamboyant, Perpendicular',
    'Structurally supports glass and resists wind loads',
    'Made of thin stone mullions and ribs',
    'Regional variations across European Gothic',
    'Defining feature of Gothic architecture',
  ],

  famousExamples: [
    { name: 'Sainte-Chapelle', location: 'Paris, France', year: '1241-1248', description: 'Rayonnant geometric tracery with radiating patterns' },
    { name: 'Exeter Cathedral', location: 'Exeter, England', year: '1275-1369', description: 'English Decorated curvilinear tracery in east window' },
    { name: 'King\'s College Chapel', location: 'Cambridge, England', year: '1446-1515', description: 'Perpendicular panel tracery with vertical emphasis' },
    { name: 'Saint-Maclou', location: 'Rouen, France', year: '1437-1521', description: 'Flamboyant tracery with flame like undulations' },
    { name: 'Milan Cathedral', location: 'Milan, Italy', year: '1386-1965', description: 'Italian Gothic tracery with distinctive characteristics' },
  ],

  confusionPairs: [
    {
      elementId: 'mullion',
      reason: 'Mullions are part of tracery systems',
      distinction: 'Mullion is vertical dividing bar; tracery is the entire ornamental pattern including mullions',
    },
    {
      elementId: 'muntin',
      reason: 'Both divide window openings',
      distinction: 'Tracery is stone in Gothic architecture; muntins are smaller wood/metal bars in sash windows',
    },
  ],

  searchTags: ['tracery', 'gothic', 'window', 'stone', 'pattern', 'ornamental', 'stained glass', 'geometric', 'flamboyant', 'perpendicular', 'decorated', 'medieval'],

  arMetadata: {
    modelPath: '/models/architecture/tracery.glb',
    scale: 1.0,
    rotatable: true,
    annotations: [
      { label: 'Main Mullions', position: { x: 0, y: 0.5, z: 0 } },
      { label: 'Tracery Pattern', position: { x: 0, y: 0.8, z: 0 } },
      { label: 'Quatrefoil', position: { x: -0.1, y: 0.85, z: 0 } },
      { label: 'Cusps', position: { x: 0.1, y: 0.75, z: 0 } },
    ],
  },

  difficultyScore: 4,
  dateAdded: new Date('2024-01-01'),
  lastUpdated: new Date('2024-01-01'),
};
