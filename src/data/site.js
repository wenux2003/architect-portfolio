// ------------------------------------------------------------------
// SITE SETTINGS
// Change the firm name, contact details, social links, team and text here.
// Everything below is DUMMY data, replace it with the client's real details.
// ------------------------------------------------------------------

export const site = {
  name: 'Sayura Associates',
  shortName: 'Sayura',
  descriptor: 'Architects & planners',
  tagline: 'Buildings that belong to their place.',
  intro:
    'We design homes, hotels and workplaces across Sri Lanka. Every project starts with the site: the sun, the rain, the trees and the people who will use it. The result is architecture that stays cool, feels calm and ages well.',
  founded: 1998,

  contact: {
    email: 'studio@sayura-associates.lk',
    phone: '+94 77 123 4567',
    whatsapp: '94771234567', // country code + number, no + or spaces
    address: ['No. 24, Example Lane', 'Colombo 05', 'Sri Lanka'],
    hours: 'Monday to Friday, 9.00 am to 5.30 pm',
    mapLink: 'https://maps.google.com/?q=Colombo+05',
  },

  social: [
    { label: 'Instagram', url: 'https://instagram.com/sayura.associates' },
    { label: 'Facebook', url: 'https://facebook.com/sayura.associates' },
    { label: 'LinkedIn', url: 'https://linkedin.com/company/sayura-associates' },
    { label: 'Behance', url: 'https://behance.net/sayura-associates' },
  ],

  // Home page hero slides (use project slugs from projects.js)
  heroSlides: ['house-attidiya', 'hotel-mirissa', 'bungalow-piliyandala', 'house-embuldeniya'],

  services: [
    { title: 'Architecture', text: 'Concept to completion for homes, hotels, offices and public buildings.' },
    { title: 'Interior design', text: 'Spaces, finishes, lighting and furniture planned together with the building.' },
    { title: 'Master planning', text: 'Site layouts for resorts, campuses, factories and mixed developments.' },
    { title: 'Landscape', text: 'Courtyards, gardens and water that cool the building and frame the views.' },
    { title: 'Project supervision', text: 'Regular site visits, approvals and coordination with contractors.' },
  ],

  process: [
    { title: 'Listen', text: 'We visit the site and learn how you want to live, work or host.' },
    { title: 'Concept', text: 'Sketches, models and a first budget so you can see the idea early.' },
    { title: 'Design', text: 'Detailed drawings, 3D views and material choices, refined with you.' },
    { title: 'Approvals', text: 'We prepare and submit the drawings for local authority approval.' },
    { title: 'Build', text: 'We stay on site with the contractor until the keys are handed over.' },
  ],

  team: [
    { name: 'Arch. Nuwan Perera', role: 'Principal architect', initials: 'NP' },
    { name: 'Arch. Dilini Fernando', role: 'Associate architect', initials: 'DF' },
    { name: 'Kasun Jayawardena', role: 'Project architect', initials: 'KJ' },
    { name: 'Tharushi Silva', role: 'Interior designer', initials: 'TS' },
    { name: 'Ruwan Bandara', role: 'Site supervisor', initials: 'RB' },
    { name: 'Sachini Wickrama', role: 'Studio manager', initials: 'SW' },
  ],
};

// Sectors: the label, the short text and the photo used on the home page
export const categories = {
  residential: {
    label: 'Houses & apartments',
    short: 'Houses',
    text: 'Family homes shaped around courtyards, verandas and gardens, designed for the tropics and for the way each family lives.',
    image: 'images/projects/house-embuldeniya-01.jpg',
  },
  hospitality: {
    label: 'Hotels & leisure',
    short: 'Hotels',
    text: 'Hotels, retreats and holiday bungalows from the south coast to the dry zone, where the landscape is the main attraction.',
    image: 'images/projects/hotel-mirissa-01.jpg',
  },
  commercial: {
    label: 'Offices & industry',
    short: 'Commercial',
    text: 'Offices, factories, stores and research centres that work hard every day and still feel good to walk into.',
    image: 'images/projects/office-embuldeniya-01.jpg',
  },
  public: {
    label: 'Public & cultural',
    short: 'Public',
    text: 'Schools, hospitals, gardens and cultural buildings designed to welcome everyone and to last for generations.',
    image: 'images/projects/botanical-garden-peradeniya-01.jpg',
  },
};

export const statuses = {
  completed: 'Completed',
  ongoing: 'Under construction',
  concept: 'Design stage',
};
