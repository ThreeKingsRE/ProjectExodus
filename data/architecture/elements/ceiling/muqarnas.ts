import type { ArchitecturalElement } from '../../types';

export const MUQARNAS: ArchitecturalElement = {
  id: 'muqarnas-ceiling',
  slug: 'muqarnas-ceiling',
  name: 'Muqarnas Ceiling',
  alternativeNames: ['Stalactite Ceiling', 'Honeycomb Vaulting', 'Mocárabe Ceiling', 'Corbelled Ceiling'],
  pronunciation: {
    phonetic: 'moo-KAR-nas',
    language: 'English (from Arabic)',
  },
  etymology: {
    origin: 'Arabic',
    meaning: 'Possibly from "qarnas" (cornice) or relating to stalactites',
    rootWord: 'Muqarnas (مقرنص)',
  },
  category: 'CEILING',
  subcategory: 'ceiling_vaulting',
  periods: ['EARLY_ISLAMIC', 'MOORISH', 'MUGHAL', 'OTTOMAN', 'CONTEMPORARY'],
  regions: ['MIDDLE_EAST', 'NORTH_AFRICA', 'SOUTH_ASIA', 'SPAIN', 'CENTRAL_ASIA'],

  images: {
    primary: '/images/architecture/elements/muqarnas-ceiling-primary.jpg',
    gallery: [
      '/images/architecture/elements/muqarnas-dome-ceiling.jpg',
      '/images/architecture/elements/muqarnas-detail.jpg',
    ],
    diagram: '/images/architecture/diagrams/muqarnas-ceiling-construction.svg',
  },

  description: {
    ELEMENTARY: 'Muqarnas (say "moo KAR nas") is a special kind of Islamic ceiling that looks like an upside down honeycomb or like the pointy things hanging from a cave ceiling (stalactites). It\'s made of lots and lots of small geometric shapes that fit together like a 3D puzzle to create amazing patterns. You see muqarnas on domes and fancy ceilings in mosques and palaces, especially where a round dome meets square walls. The pieces are often covered in beautiful colors, gold, and intricate patterns!',
    MIDDLE_SCHOOL: 'Muqarnas is a distinctive Islamic ceiling treatment consisting of three dimensional geometric cells arranged in tiers to create honeycomb or stalactite like structures. It appears primarily in domes, semidomes, and ceiling vaults. Each muqarnas cell is a small corbeled vault or niche, and hundreds or thousands may combine to create complex three dimensional patterns. Muqarnas solves the architectural challenge of transitioning from square rooms to circular domes while creating spectacular decorative effects. The geometric cells are typically made of carved plaster, stone, wood, or brick, often painted, gilded, or covered with ceramic tiles in brilliant colors and intricate patterns.',
    HIGH_SCHOOL: 'Muqarnas represents one of the most sophisticated ceiling systems in Islamic architecture, featuring three dimensional ornamental vaulting formed by tiers of niche like geometric cells. Structurally, muqarnas functions as a corbeling system, with each tier projecting outward and upward from the tier below. It appears most commonly in zone of transition areas between square chambers and circular domes, transforming geometry while creating richly textured ceiling surfaces. Aesthetically, muqarnas creates effects suggesting stalactites, honeycombs, or crystalline formations. The geometric complexity requires advanced mathematical knowledge each cell follows precise angular relationships to create overall patterns. Materials include carved stone, molded stucco, carved wood, and brick. Surface decoration adds another layer of complexity with painting, gilding, and tile work.',
    UNDERGRADUATE: 'Muqarnas ceiling design represents a fundamental achievement of Islamic architectural innovation, integrating structural engineering with geometric artistry. Structurally, it provides sophisticated solutions for transitioning between different geometries square to octagonal to circular in dome construction, or creating elaborate corbeled ceiling vaults. Each muqarnas cell (often a miniature squinch or vault) projects according to geometric rules governing relationships to adjacent cells and overall composition. Resulting forms range from simple single tier arrangements to extraordinarily complex multitiered compositions filling entire ceiling and dome interiors. Geometric construction employs sophisticated mathematics including three dimensional tessellations, symmetry operations, and spatial projections. Regional variations developed distinctive characteristics: Maghrebi prismatic cells, Persian deep complex tiers, Mamluk stone monumentality, Nasrid delicacy, Ottoman integration with pendentive systems. Historical evidence suggests specialized craftsmen possessed geometric knowledge transmitted through workshop practice rather than written treatises.',
    GRADUATE: 'Scholarly analysis of muqarnas ceilings addresses geometric theory, structural mechanics, regional traditions, and cultural meanings. Geometric research investigates mathematical principles underlying muqarnas generation, revealing sophisticated three dimensional spatial understanding and symmetry operations. Some scholarship suggests muqarnas embodies Islamic cosmological concepts divine unity manifesting in geometric multiplicity. Structural analysis examines how muqarnas achieves corbeling while creating visual dematerialization of ceiling surfaces. Regional studies document distinctive traditions: Persian emphasis on deep cells and vertical development, Maghrebi geometric clarity, Mamluk monumental stone construction, Nasrid delicate plasterwork in the Alhambra, Mughal synthesis with Hindu traditions. Technical research addresses construction methods from full scale geometric layouts to possible prefabrication systems. Conservation challenges include assessing structural stability, addressing material deterioration, and determining original polychromy from fragmentary evidence.',
    PHD: 'Muqarnas ceiling research offers extraordinary interdisciplinary opportunities. Mathematical analysis employs computational geometry, group theory, and topological methods to understand generation principles, with implications for both historical reconstruction and contemporary parametric design. Art historical research traces muqarnas evolution from 10th-11th century origins through regional elaborations, examining workshop organization and knowledge transmission. Key questions include: How did craftsmen possess and transmit complex geometric knowledge? What mechanisms enabled rapid diffusion across vast Islamic territories? How do regional traditions relate phylogenetically? Religious studies scholars debate cosmological interpretations linking muqarnas to Islamic creation theology and divine attributes. Technical research employs 3D scanning and photogrammetry to analyze construction sequences and geometric principles. Material science investigates composition and deterioration of stucco, stone, and wood muqarnas. Conservation science develops intervention strategies respecting original techniques. Digital humanities enables large-scale morphological analysis revealing evolutionary patterns. Contemporary research examines muqarnas influence on parametric and computational architecture.',
  },

  history: {
    ELEMENTARY: 'Islamic architects invented muqarnas ceilings about 1,000 years ago, probably in Persia (modern Iran) or nearby regions. Because it was both beautiful and solved tricky building problems (like connecting square rooms to round domes), it spread quickly across the Islamic world from Spain all the way to India! Some of the most amazing muqarnas ceilings are in the Alhambra palace in Spain, where they look like lace hanging from the ceiling, all covered in gold and bright colors.',
    MIDDLE_SCHOOL: 'Muqarnas ceiling technology appeared in Islamic architecture during the 10th-11th centuries CE, possibly originating in northeastern Iran or Iraq. Early surviving examples date from the 11th century. The technique spread rapidly throughout the Islamic world, with distinctive regional ceiling styles developing: Persian muqarnas featured deep, complex multi-tier arrangements; North African (Maghrebi) versions used crisp prismatic forms; Spanish Nasrid muqarnas (Alhambra) achieved remarkable delicacy; Mamluk Egypt created monumental stone muqarnas domes; Mughal India integrated muqarnas into Indo-Islamic ceiling systems. The technique occasionally influenced European architecture in areas of Islamic contact, including southern Spain and Sicily.',
    HIGH_SCHOOL: 'The origins of muqarnas ceiling construction remain debated among scholars, with earliest examples appearing in 10th-11th century northeastern Iran and Central Asia. The Palace of Masud III at Ghazni, Afghanistan (1099-1115) contains important early ceiling muqarnas. By the 12th century, muqarnas ceiling technology had diffused throughout the Islamic world. Regional ceiling schools developed: Persian architecture favored complex multi-tier ceiling compositions with deep cells creating dramatic spatial effects; Maghrebi architecture used distinctive prismatic ceiling cells in geometric clarity; Mamluk Egypt created elaborate stone muqarnas in dome ceilings; Nasrid Spain produced the Alhambra\'s masterpiece ceilings (14th century) with extraordinary delicacy; Ottoman Turkey developed characteristic ceiling forms integrating muqarnas with pendentive systems; Mughal India synthesized Persian muqarnas with Hindu ceiling traditions. Knowledge transmission occurred through workshop practice and possibly geometric pattern documentation.',
    UNDERGRADUATE: 'Muqarnas ceiling historiography addresses origin questions, diffusion mechanisms, and regional variation. Early examples from 10th-11th century Persia and Central Asia suggest northeastern Iranian origins, possibly evolving from earlier corbeling systems. Proto-muqarnas forms appear in ceiling contexts at Gunbad-i Qabus and the Palace of Masud III. Rapid 12th-century diffusion raises questions about transmission-traveling craftsmen, pattern documentation, or independent parallel development in ceiling contexts? Regional ceiling traditions show both universal principles and distinctive characteristics. Persian ceiling muqarnas emphasized vertical complexity and spatial depth; Maghrebi forms featured geometric precision; Mamluk stone muqarnas created monumental ceiling domes; Nasrid ceiling muqarnas combined delicacy with geometric complexity; Ottoman practice integrated muqarnas with distinctively Turkish pendentive and dome systems; Mughal ceiling examples synthesized Persian precedents with Indian decorative traditions. Limited historical sources on construction require reconstruction from physical evidence.',
    GRADUATE: 'Scholarly examination of muqarnas ceilings engages multiple methodologies. Origin research continues to discover and analyze early ceiling examples, refining understanding of initial development and geographic sources. Geometric research investigates mathematical principles enabling muqarnas ceiling generation, revealing sophisticated three dimensional design systems. Recent computational analysis identifies underlying generation rules. Regional studies document distinctive ceiling traditions and evolutionary relationships how Persian ceiling forms influenced Anatolian practice, relationships between distant examples. Pattern documentation research examines surviving geometric scrolls and their relationship to actual ceiling construction. Symbolic interpretation debates whether muqarnas ceilings carry cosmological significance beyond aesthetic function some scholars see references to celestial vaults, divine creation, or paradise imagery. Conservation challenges include structural assessment of corbeled ceiling systems, material deterioration (particularly in stucco), and determining original polychromy schemes.',
    PHD: 'Muqarnas ceiling research presents exceptional interdisciplinary opportunities. Mathematical investigation employs computational geometry, symmetry theory, and spatial analysis to understand generation principles underlying ceiling compositions, with implications for historical understanding and contemporary digital design. Archaeological and art historical research continues documenting and analyzing early ceiling examples, establishing chronologies and regional developments. Technical art history investigates construction methods through detailed analysis, revealing geometric layout systems and workshop practices specific to ceiling contexts. Islamic studies scholarship debates cosmological interpretations-whether muqarnas ceilings symbolize celestial vaults, divine creation processes, or paradise imagery. Comparative studies examine regional ceiling traditions and possible cross-cultural influences. Digital humanities approaches enable morphological analysis of large muqarnas ceiling datasets, revealing evolutionary patterns and regional signatures. Conservation science addresses structural stability of corbeled ceilings and material-specific deterioration. Contemporary research examines muqarnas ceiling influence on modern parametric architecture and computational design methods.',
  },

  characteristics: [
    'Three dimensional honeycomb or stalactite ceiling structure',
    'Composed of tiers of geometric cells',
    'Used in domes, vaults, and ceiling transitions',
    'Corbeling system projecting in tiers',
    'Complex geometric relationships between cells',
    'Often painted, gilded, or tiled',
    'Materials: plaster, stone, wood, or brick',
    'Creates visual dematerialization of ceiling mass',
  ],

  famousExamples: [
    { name: 'Alhambra Hall of Two Sisters', location: 'Granada, Spain', year: '14th century', description: 'Magnificent muqarnas dome ceiling with over 5,000 cells' },
    { name: 'Imam Mosque', location: 'Isfahan, Iran', year: '1611-1638', description: 'Persian muqarnas ceiling vaulting in portal iwans' },
    { name: 'Madrasa of Sultan Hassan', location: 'Cairo, Egypt', year: '1356-1363', description: 'Monumental Mamluk stone muqarnas ceiling' },
    { name: 'Topkapi Palace Imperial Gate', location: 'Istanbul, Turkey', year: '1478, renovated 18th century', description: 'Ottoman muqarnas integrated with Baroque flourishes (Tulip Period), combined with pointed arches and later European influences' },
    { name: 'Baghdad Kiosk, Topkapi Palace', location: 'Istanbul, Turkey', year: '1638-1639', description: 'Classical Ottoman muqarnas in conical tented ceiling with blue and white Iznik tile facade' },
    { name: 'Alhambra Hall of the Abencerrajes', location: 'Granada, Spain', year: '14th century', description: 'Star shaped muqarnas ceiling dome' },
    { name: 'Taj Mahal Gateway', location: 'Agra, India', year: '1632-1653', description: 'Mughal marble muqarnas ceiling vaulting' },
  ],

  confusionPairs: [
    {
      elementId: 'coffered-ceiling',
      reason: 'Both create ceiling patterns with geometric divisions',
      distinction: 'Muqarnas are three-dimensional corbeled cellular structures; coffered ceilings have flat recessed panels in grids',
    },
    {
      elementId: 'pendentive',
      reason: 'Both transition from square to circular in domes',
      distinction: 'Pendentives are smooth curved surfaces; muqarnas are faceted geometric cellular ceiling structures',
    },
  ],

  searchTags: ['ceiling', 'islamic', 'muqarnas', 'honeycomb', 'stalactite', 'vault', 'dome', 'geometric', 'corbel', 'cells'],

  arMetadata: {
    modelPath: '/models/architecture/muqarnas-ceiling.glb',
    scale: 1.0,
    rotatable: true,
    annotations: [
      { label: 'Muqarnas Cell', position: { x: 0, y: -0.05, z: 0 } },
      { label: 'Tier Level', position: { x: 0.05, y: -0.03, z: 0 } },
      { label: 'Corbel Projection', position: { x: 0, y: -0.08, z: 0.05 } },
    ],
  },

  difficultyScore: 4,
  dateAdded: new Date('2024-01-20'),
  lastUpdated: new Date('2024-01-20'),
};
