import type { ArchitecturalElement } from '../../types';

export const PORTE_COCHERE: ArchitecturalElement = {
  id: 'porte-cochere',
  slug: 'porte-cochere',
  name: 'Porte-Cochère',
  alternativeNames: ['Carriage Porch', 'Coach Gate', 'Carriage Entrance', 'Covered Driveway'],
  pronunciation: {
    phonetic: 'port ko SHAIR',
    language: 'French',
  },
  etymology: {
    origin: 'French',
    meaning: 'From "porte" (door/gate) and "cochère" (for coaches), literally "coach door"',
    rootWord: 'porte cochère',
  },
  category: 'FACADE',
  subcategory: 'entrance_feature',
  periods: ['baroque', 'neoclassical', 'beaux-arts', 'art-deco'],
  regions: ['FRANCE', 'WESTERN_EUROPE', 'BRITAIN', 'NORTH_AMERICA'],

  images: {
    primary: '/images/architecture/elements/porte-cochere-primary.jpg',
    gallery: [
      '/images/architecture/elements/porte-cochere-palace.jpg',
      '/images/architecture/elements/porte-cochere-hotel.jpg',
      '/images/architecture/elements/porte-cochere-residence.jpg',
    ],
    diagram: '/images/architecture/diagrams/porte-cochere-plan.svg',
  },

  description: {
    ELEMENTARY: 'A porte-cochère is like a covered driveway or fancy garage entrance built into a building! It\'s a large opening where horse drawn carriages (and later, cars) could drive right up to the main door and stay protected from rain and snow. Important people could step out of their coaches and go directly into the building while staying dry. You can still see these on fancy hotels and old mansions cars pull up under the covered area to drop off passengers at the front door!',
    MIDDLE_SCHOOL: 'A porte-cochère is an architectural feature consisting of a covered entrance large enough for vehicles to pass through, allowing passengers to embark and disembark while protected from weather. Originally designed for horse drawn carriages, porte-cochères typically feature a passageway penetrating the ground floor of a building, with the structure above supported by columns, arches, or walls. The covered area extends from the building entrance to shelter the driveway approach. Historically associated with aristocratic residences, hotels, and institutional buildings, porte-cochères conveyed status and provided practical weather protection. Modern porte-cochères continue this function at hotels, hospitals, and upscale residences, now accommodating automobiles.',
    HIGH_SCHOOL: 'Porte-cochères are architectural elements providing covered vehicle entrances, typically consisting of a passage through or portico extending from a building\'s ground floor, allowing carriages or automobiles to drive under shelter for protected passenger loading and unloading. French aristocratic architecture developed elaborate porte-cochères during the 17th to 18th centuries-hôtels particuliers (urban mansions) featured porte-cochères leading from street to interior courtyard. The passage, often barrel vaulted and flanked by porter\'s lodges, created a transitional zone between public street and private domain. Porte-cochères spread to other European countries and North America, appearing on grand residences, hotels, government buildings, and institutions. Architectural variations include passages penetrating the building versus projecting porticos, different support systems (columns, arches, cantilevers), and varying degrees of enclosure. The automobile era adapted porte-cochères to motor vehicles while maintaining their social and practical functions.',
    UNDERGRADUATE: 'Porte-cochères function as spatial, social, and symbolic architectural elements. Spatially, they create covered transitional zones between public and private realms, exterior and interior spaces. Socially, they mark entrances for privileged access, distinguishing primary from service entrances and accommodating status-conscious arrival ceremonies. Symbolically, they signify wealth, hospitality, and institutional importance. French hôtel particulier typology systematized porte-cochère design-passage through corps de logis (main block) leading to cour d\'honneur (courtyard of honor), with porter\'s lodge controlling access. Architectural treatises from the 17th-18th centuries codified appropriate porte-cochère proportions and decoration. British and American adaptations varied-some residences featured porte-cochères as projecting porticos rather than penetrating passages; hotels developed elongated canopies extending over driveways. The element addresses practical concerns (weather protection, vehicle circulation, security) while expressing architectural ambition and social hierarchy. Contemporary practice continues porte-cochères at hotels, healthcare facilities, and luxury residences, adapting dimensions and clearances to automobile requirements.',
    GRADUATE: 'Critical porte-cochère analysis addresses spatial organization, social practices, and representational strategies. French hôtel particulier development in the 17th-18th centuries established canonical porte-cochère forms-passage from street through building to courtyard, creating sequence of increasingly private spaces. Theoretical discourse in architectural treatises (Blondel, Patte) prescribed porte-cochère dimensions, decoration, and relationship to overall building composition. The element mediated public-private boundaries through architectural and social control-porter\'s lodges monitored access; passage width restricted entry to appropriate vehicles; courtyard provided private arrival space screened from street. British and American reception adapted French models to different urban patterns and social structures. Victorian Britain employed porte-cochères on country houses and urban clubs. American Gilded Age mansions and Beaux-Arts buildings featured monumental porte-cochères. Hotel architecture developed specialized porte-cochère designs accommodating commercial vehicle circulation. The automobile era required dimensional adjustments while maintaining symbolic functions. Contemporary usage continues at institutions requiring weather-protected vehicle access-hotels, hospitals, senior facilities-though changing attitudes toward automobile access sometimes conflict with historic preservation of porte-cochères.',
    PHD: 'Advanced porte-cochère scholarship engages spatial theory, social history, and architectural typology across cultural contexts. Research questions include: How did porte-cochères mediate public-private boundaries in different social systems? What relationships existed between theoretical prescriptions and built examples? How did the element adapt across cultural and technological changes? Methodological approaches encompass spatial analysis (sequential organization, boundary mediation); social history (domestic practices, status display, vehicle culture); architectural history (typological development, design discourse); and reception studies (adaptations across contexts). French hôtel particulier scholarship addresses porte-cochères within larger building typology-Blondel\'s theoretical systematization; examples by Mansart, Le Vau, Gabriel. British country house studies examine porte-cochère incorporation in different estate designs. American scholarship addresses Gilded Age mansion porte-cochères and hotel architecture development. Technical research examines structural systems-vaulting, column spacing, cantilever designs. Social history research investigates arrival ceremonies, servant organization (porter\'s functions), and gender dimensions (protected female arrival in urban contexts). Urban morphology studies address porte-cochères in street-building relationships and plot organization. Contemporary research engages historic preservation debates (maintaining porte-cochères versus converting for other uses), accessibility standards (ambulance access at hospitals), and sustainable design discourse (drop-off areas in reducing parking demand).',
  },

  history: {
    ELEMENTARY: 'Porte-cochères started in France about 400 years ago when rich nobles built fancy city mansions. They needed a place where their horse drawn carriages could drive right into the building so passengers could get out without walking through rain or mud. The horses would pull the fancy coach through a big archway, stop at the door, and then continue through to a courtyard inside. When cars were invented, people kept building porte-cochères-you can see them at grand hotels where taxis and cars drop people off at the front door!',
    MIDDLE_SCHOOL: 'Porte-cochères developed in 17th century France as features of hôtels particuliers (aristocratic urban mansions). These buildings featured passages allowing carriages to drive from the street through the building to an interior courtyard. Famous architects like François Mansart and Louis Le Vau designed elaborate porte-cochères with vaulted ceilings and decorative stonework. The element spread to other European countries British country houses and urban clubs adopted porte-cochères in the 18th to 19th centuries. American Gilded Age mansions (1870s 1900s) featured prominent porte-cochères. Hotel architecture developed porte-cochères as essential features for guest arrival the Plaza Hotel in New York (1907) has a famous example. The automobile era adapted porte-cochère designs to cars, maintaining the weather protection and status functions while adjusting dimensions.',
    HIGH_SCHOOL: 'Porte-cochère development traces from 17th century French aristocratic architecture through international adoption to contemporary hotel and institutional use. French precedents emerged with hôtel particulier typology-Hôtel de Sully, Paris (1625 to 1630) features a classic passage porte-cochère. François Mansart\'s Hôtel de Toulouse (1635 to 1640) and Louis Le Vau\'s Hôtel Lambert (1640s) demonstrate refined examples. 18th century development included Jacques Ange Gabriel\'s works. Theoretical codification appeared in Blondel\'s treatises. British adoption included country house porte-cochères (often projecting porticos rather than passages) and urban clubs Reform Club, London (Charles Barry, 1837 to 1841). American Gilded Age mansions employed monumental porte-cochères-Biltmore Estate (Richard Morris Hunt, 1889 to 1895), Vanderbilt mansions. Beaux-Arts institutional buildings featured elaborate porte-cochères. Early 20th century hotel architecture developed specialized designs Plaza Hotel NYC, Willard Hotel Washington DC. The automobile era required larger clearances while maintaining ceremonial functions. Contemporary porte-cochères appear at hotels, hospitals, and senior living facilities.',
    UNDERGRADUATE: 'Porte-cochère evolution demonstrates interaction between building typology, social practice, and technological change. French hôtel particulier development in the 17th century established canonical forms-passage from street through corps de logis to cour d\'honneur, with porter\'s lodge and often secondary passage for service vehicles. Early examples include Hôtel de Sully (Jean Androuet du Cerceau, 1625-1630); François Mansart refined the type at Hôtel de Toulouse and others; Louis Le Vau\'s Hôtel Lambert demonstrates sophisticated spatial sequence. 18th-century development included Hôtel de Soubise (Pierre-Alexis Delamair, Germain Boffrand, 1704-1708) with magnificent horseshoe courtyard. Theoretical systematization appeared in Jacques-François Blondel\'s treatises prescribing porte-cochère proportions, decoration, and relationship to overall composition. British reception adapted French models-projecting porte-cochère porticos on country houses; passage porte-cochères on urban clubs. American development included Gilded Age mansion porte-cochères-Richard Morris Hunt, McKim Mead & White. Hotel architecture developed commercial porte-cochère types addressing vehicle circulation, luggage handling, and guest experience. The automobile transition required dimensional changes-height clearance for cars versus carriages, turning radii, waiting areas. Contemporary practice addresses accessibility, security, and environmental concerns.',
    GRADUATE: 'Critical porte-cochère studies address spatial organization, social meaning, and typological evolution. French hôtel particulier scholarship examines porte-cochères within larger urban mansion typology-plot organization, street-courtyard relationships, social spatial hierarchies. Theoretical texts (Blondel, Patte) prescribed porte-cochère design within architectural decorum systems. Built examples demonstrate variations: Hôtel de Sully\'s straightforward passage; Hôtel Lambert\'s complex sequence with angled approach; Hôtel de Soubise\'s horseshoe courtyard creating theatrical arrival. Porter\'s lodge studies reveal social control mechanisms. British adaptations reflect different social structures and urban patterns-projecting porticos at country houses; Reform Club\'s Italian palazzo-inspired design. American scholarship addresses Gilded Age mansion porte-cochères as status symbols and practical necessities-Biltmore, Breakers, Marble House. Hotel architecture studies examine porte-cochère development in commercial hospitality-Plaza Hotel, Waldorf-Astoria. Automobile era adaptations required engineering innovations-cantilevered canopies, steel frames. Social history research investigates arrival ceremonies, gender dimensions (protected female arrival), and servant organization. Urban studies address porte-cochères in street relationships and traffic patterns. Contemporary debates engage historic preservation (maintaining versus converting), accessibility (ambulance/wheelchair van access), and sustainable design (reducing parking through efficient drop-off).',
    PHD: 'Advanced porte-cochère scholarship employs interdisciplinary methodologies: architectural history (typological development, design theory); social history (domestic practices, status display, gender roles); urban morphology (plot organization, street relationships); and technology studies (vehicle evolution, structural systems). Research questions include: How did porte-cochères mediate public-private boundaries in different social contexts? What relationships existed between theoretical discourse and built examples? How did the element adapt across cultural transfers and technological changes? Primary sources include architectural treatises (Blondel, Patte), building contracts, contemporary descriptions, and surviving examples. French hôtel particulier scholarship examines canonical development and regional variations. Comparative studies address British and American adaptations revealing cultural differences in domestic architecture and social organization. Hotel architecture research investigates commercial porte-cochère development addressing different functional requirements. Technical studies examine structural innovations-vaulting systems, column placement, cantilever designs. Social history employs household accounts, etiquette manuals, and contemporary descriptions reconstructing arrival ceremonies and daily practices. Gender studies scholarship examines porte-cochères in women\'s protected urban mobility. Urban history addresses porte-cochères in street-building relationships and neighborhood character. Contemporary research engages preservation debates, accessibility standards, and sustainable design discourse examining drop-off efficiency in reducing parking demand and vehicle miles traveled.',
  },

  characteristics: [
    'Covered entrance passage large enough for vehicles',
    'Penetrates building ground floor or projects as portico',
    'Protects passengers during loading/unloading',
    'Often features vaulted ceiling and decorative finishes',
    'May include porter\'s lodge for access control',
    'Creates transitional zone between street and building',
    'Associated with status and formal arrival',
    'Dimensions accommodate carriages or automobiles',
  ],

  famousExamples: [
    {
      name: 'Hôtel de Sully',
      location: 'Paris, France',
      year: '1625-1630',
      description: 'Classic French passage porte-cochère leading to courtyard',
    },
    {
      name: 'Hôtel de Soubise',
      location: 'Paris, France',
      year: '1704-1708',
      description: 'Magnificent horseshoe courtyard accessed through porte-cochère',
    },
    {
      name: 'Biltmore Estate',
      location: 'Asheville, North Carolina, USA',
      year: '1889-1895',
      description: 'Richard Morris Hunt\'s monumental porte-cochère on America\'s largest house',
    },
    {
      name: 'The Plaza Hotel',
      location: 'New York City, USA',
      year: '1907',
      description: 'Iconic hotel porte-cochère on Fifth Avenue',
    },
    {
      name: 'Palace of Versailles',
      location: 'Versailles, France',
      year: '17th to 18th centuries',
      description: 'Royal porte-cochère for ceremonial arrivals',
    },
  ],

  confusionPairs: [
    {
      elementId: 'portico',
      reason: 'Both are covered entrance features with columns',
      distinction: 'Porticos are covered entrances for pedestrians; porte-cochères are large enough for vehicles to drive through',
    },
    {
      elementId: 'loggia',
      reason: 'Both are covered exterior spaces',
      distinction: 'Loggias are open galleries for outdoor living; porte-cochères are vehicle passages for arrivals and departures',
    },
  ],

  searchTags: [
    'porte-cochere',
    'porte cochere',
    'carriage entrance',
    'coach gate',
    'covered driveway',
    'hotel entrance',
    'mansion',
    'drop-off',
    'vehicle entrance',
    'french architecture',
  ],

  arMetadata: {
    modelPath: '/models/architecture/porte-cochere.glb',
    scale: 2.0,
    rotatable: true,
    annotations: [
      { label: 'Vehicle Passage', position: { x: 0, y: -0.5, z: 0 } },
      { label: 'Vaulted Ceiling', position: { x: 0, y: 0.8, z: 0 } },
      { label: 'Supporting Columns', position: { x: -0.4, y: 0, z: 0 } },
      { label: 'Porter\'s Lodge', position: { x: 0.5, y: -0.3, z: 0.3 } },
    ],
  },

  difficultyScore: 3,
  dateAdded: new Date('2024-01-15'),
  lastUpdated: new Date('2024-01-15'),
};
