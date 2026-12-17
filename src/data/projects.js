/**
 * ===================================================================
 *  PROJECTS  —  add a new object to the array to add a project.
 *
 *  Fields
 *    id            unique, URL-safe string
 *    title         project name
 *    category      must match one of CATEGORIES below
 *    summary       1–2 sentences shown on the card
 *    details       longer text shown in the "View details" window
 *    tools         short tags (technologies, methods, topics)
 *    contribution  YOUR specific role. Be precise and truthful
 *    status        e.g. 'In progress', 'Completed'
 *    image         optional: '/images/projects/xyz.jpg' placed in /public.
 *                  Leave null to show a generated visual placeholder.
 *    github        repository URL, or null (the button is then hidden)
 *    placeholder   true  → card shows a "Sample entry" badge.
 *                  DELETE this line once you have written the real content.
 *
 *  Only the thesis entry is based on facts you have given me. Every
 *  other entry is a clearly flagged sample describing a topic area
 *  from your brief. No results, outcomes or awards are claimed.
 * ===================================================================
 */

export const CATEGORIES = [
  'All',
  'Pavement & Materials',
  'Sustainable Infrastructure',
  'Environmental Studies',
  'Transport & Safety',
  'Navigation & Sensing',
  'Data & Visualisation',
]

export const projects = [
  {
    id: 'shell-ash-cold-mix',
    title: 'Heavy Metals in Bivalve Shell Ash and Cold Mix Asphalt',
    category: 'Environmental Studies',
    summary:
      'MPhil thesis characterising heavy metals in Ghanaian bivalve shell ash and assessing how readily they leach from cold mix asphalt mixtures.',
    details:
      'This research examines whether bivalve shell ash, a locally available waste material, can be used responsibly in cold mix asphalt. It combines characterisation of the ash with leaching assessment of the resulting mixtures, so that material performance and environmental safety are considered together. Add methods, findings and publications here as they become available.',
    tools: ['Shell ash', 'Cold mix asphalt', 'Heavy metals', 'Leaching'],
    contribution: 'Principal researcher (MPhil thesis, TRECK, KNUST).',
    status: 'In progress',
    image: '/images/bivalve research.png',
    github: null,
  },
  {
    id: 'pavement-materials',
    title: 'Asphalt and Pavement Materials Study',
    category: 'Pavement & Materials',
    summary:
      'A study area on how alternative materials and mix designs influence the behaviour of asphalt pavements.',
    details:
      'Replace this text with a description of a pavement or asphalt project you have worked on: the question, the materials, the testing approach and what you learned.',
    tools: ['Asphalt', 'Mix design', 'Materials testing'],
    contribution: 'Describe your specific role here.',
    status: 'Add status',
    image: null,
    github: null,
    placeholder: true,
  },
  {
    id: 'TRUST-Transport Resilient Unified Sensor Technology',
    title: 'GPS-Independent Navigation and Sensor Fusion',
    category: 'Navigation & Sensing',
    summary:
      'Technology exploration into estimating position and motion without relying on GPS, by combining multiple sensors.',
    details:
      'Modern transportation systems increasingly depend on Global Navigation Satellite Systems (GNSS) for positioning, navigation and monitoring. However, GNSS signals are vulnerable to disruptions, degradation, loss and spoofing, which can compromise the reliability of positioning information. Our challenge was to explore how transportation systems could maintain positioning reliability when GNSS signals could no longer be trusted. ',
    tools: ['Sensor fusion', 'Inertial sensing', 'Python'],
    contribution: 'Our response was TRUST. We developed a sensor-fusion-based positioning integrity framework that integrates GNSS monitoring with inertial and heading information, alongside alternative movement estimation through dead reckoning. The system is designed to identify positioning inconsistencies, assess positioning reliability and alert operators when GNSS-derived positions become unreliable.',
    status: 'Add status',
    image: '/images/Trust dashboard.png',
    github: null, // e.g. 'https://github.com/dbengy/your-repo'
    placeholder: true,
  },
]
