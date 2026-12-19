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
  'Transportation and Highway Engineering',
  'Navigation & Sensing',
]

export const projects = [
  {
    id: 'shell-ash-cold-mix',
    title: 'Heavy Metals in Bivalve Shell Ash and Cold Mix Asphalt',
    category: 'Pavement & Materials',
    summary:
      'MPhil thesis characterising Heavy Metals in Ghanaian Bivalve shell ash and their Leachability in cold mix asphalt mixtures.',
    details:
      'This study investigates the potential of calcined Ghanaian bivalve shell ash as a sustainable mineral filler in cold mix asphalt, leveraging its calcium oxide (CaO)-rich composition and potential to enhance pavement mixture properties. X-ray Diffraction (XRD) will be employed to identify the mineralogical phases and characterise the ash, while Microwave Plasma–Atomic Emission Spectroscopy (MP-AES) will be used to quantify selected heavy metals and assess potential environmental risks. The study will further evaluate the engineering performance and leaching behaviour of cold mix asphalt incorporating the ash, establishing its suitability for sustainable pavement construction. Research methods, experimental findings and publications will be updated as the study progresses.',
    body: [
      "Road construction uses large quantities of mineral aggregates and fillers, and quarrying them depletes natural resources and adds to environmental impact. At the same time, shellfish harvesting along Ghana's coast leaves behind large amounts of bivalve shell waste, which is often dumped or stockpiled near landing sites. This MPhil research asks whether that waste can become a useful, and safe, road material.",

      "## Background",
      "[Bivalve shells](https://en.wikipedia.org/wiki/Bivalve_shell) are made up mostly of calcium carbonate (CaCO₃). When they are calcined (heated), this becomes calcium oxide (CaO), a highly reactive compound already widely used in construction. Studies elsewhere have reported that shell-derived powders can improve asphalt properties such as stiffness, stability and resistance to deformation. This suggests shell waste could be turned into a value-added filler for roads, while reducing both waste and dependence on natural mineral resources.",

      "## The problem",
      "[Bivalves](https://en.wikipedia.org/wiki/Bivalve_shell) are filter feeders, so they can accumulate heavy metals from the water around them. These metals can end up in the shells as well as the soft tissue. If the shells are turned into ash and mixed into asphalt, there is a question of whether the metals could later leach out through rainfall, runoff and weathering and reach soil and groundwater.",
      "In Ghana, the use of bivalve shell ash in engineering is still largely unexplored. To date, no published study has characterised the heavy-metal content of Ghanaian bivalve shell ash or tested how much leaches out when it is used in asphalt. Without that evidence, engineers, contractors and policymakers cannot judge whether it is safe to use.",

      "## Aim",
      "To characterise the heavy-metal content of Ghanaian bivalve shell ash and evaluate how readily those metals leach when the ash is used in asphalt mixtures.",

      "## Objectives",
      "- Quantify the total concentrations of selected heavy metals (Pb, Cd, Hg and As) in calcined bivalve shell ash",
      "- Assess how readily heavy metals leach from the ash when it is used as a filler in asphalt mixtures",
      "- Assess the performance and suitability of calcined bivalve shell ash as a partial substitute for mineral filler in cold mix asphalt",

      "## Methods",
      "X-ray Diffraction (XRD) is used to identify the mineralogical phases and characterise the ash. Microwave Plasma–Atomic Emission Spectroscopy (MP-AES) is used to measure selected heavy metals and assess potential environmental risk. The engineering performance and leaching behaviour of cold mix asphalt containing the ash are then evaluated.",

      "## Why it matters",
      "The work aims to provide baseline data to support the environmentally responsible use of bivalve shell ash, to inform engineering and regulatory decisions, and to promote sustainable ways of managing shell waste from Ghana's coastal fisheries.",

      "## Status",
      "This research is **in progress**. Methods, experimental findings and publications will be added here as the study moves forward.",
    ],
    tools: ['Shell ash', 'Cold mix asphalt', 'Heavy metals', 'MP-AES'],
    contribution: 'Principal researcher (MPhil thesis, TRECK, KNUST).',
    status: 'In progress',
    image: '/images/bivalve research.png',
    github: null,
  },
{
  id: 'Geometric Design',
  title: 'Road Geometric Design Using AutoCAD Civil 3D',
  category: 'Transportation and Highway Engineering',
  summary:
    'Application of AutoCAD Civil 3D in the geometric design and modelling of road infrastructure, incorporating horizontal and vertical alignments, corridor modelling, cross-sections and terrain analysis.',
  details:
    'This project explores the use of AutoCAD Civil 3D for developing road geometric designs that promote safety, operational efficiency and engineering functionality. It involves terrain modelling, road alignment design, profile development, corridor modelling and the generation of detailed engineering drawings.',
  tools: ['AutoCAD Civil 3D', 'Road Alignment Design', 'Corridor Modelling', 'Surface Modelling'],
  contribution: 'Application of civil engineering design principles in road alignment development, profile design and 3D road modelling.',
  status: 'Design Project',
  image: '/images/geometric_deaign .png',
  github: null,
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
    status: 'Complete and received Diploma of Winner Award',
    image: '/images/Award.jpeg',
    github: null, // e.g. 'https://github.com/dbengy/your-repo'
  },
]
