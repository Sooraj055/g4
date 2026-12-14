import type { WeddingData } from '../weddingData'

/** Swap this in (App data prop or copy over weddingData) to test a different couple. */
export const secondCoupleExample: WeddingData = {
  sections: [
    'hero',
    'welcome',
    'invitation',
    'ceremony',
    'story',
    'timeline',
    'recoveryDay',
    'gallery',
    // The countdown is the closing screen: keep it last.
    'countdown',
  ],

  couple: {
    groom: 'Venkataraghavan',
    bride: 'Priyadarshini',
    order: 'bride-first',
    groomFull: 'Venkataraghavan Iyer',
    brideFull: 'Priyadarshini Menon',
    introduction: 'Together with their families',
    personalMessage:
      'We cannot wait to celebrate this magical day with you, surrounded by the people we love.',
    familyLine: 'Together with their families',
    inviteLine: 'invite you to celebrate their marriage',
  },

  wedding: {
    date: '2027-12-04',
    time: '16:30',
    venueName: 'The Lake Palace Gardens',
    venueRegion: 'Udaipur',
    venueCity: 'Rajasthan',
    venueAddress: 'Lake Palace Gardens, Udaipur, Rajasthan, India',
    googleMapsUrl: 'https://maps.google.com/?q=Gevrey-Chambertin+Bourgogne',
    locale: 'en-IN',
    timeZone: 'Asia/Kolkata',
    description: 'A garden wedding in the vineyards of Burgundy.',
  },

  events: [
    {
      id: 'ceremony',
      name: 'Ceremony',
      date: '2027-12-04',
      time: '16:30',
      venue: 'The Jharokha Lawn',
      description: 'Our ceremony will take place in the Orangery.',
      image: '',
    },
    {
      id: 'reception',
      name: 'Reception',
      date: '2027-12-04',
      time: '19:30',
      venue: 'The Durbar Hall',
      description: 'Dinner and dancing in the old wine cellar.',
      image: '',
    },
  ],

  welcome: {
    title: 'Welcome\nto our wedding',
    text: '', // empty → uses couple.personalMessage
  },

  countdown: {
    title: 'Countdown',
    subtitle: 'Until we say “I do”',
    arrived: 'Today is the day',
    labels: { days: 'Days', hours: 'Hours', minutes: 'Minutes' },
  },

  ceremony: {
    title: 'Ceremony\n& Reception',
    eyebrow: 'Where we celebrate',
    mapsLabel: 'Open in Maps',
    calendarLabel: 'Add to calendar',
  },


  story: {
    title: 'Our Story',
    text: 'We met in Udaipur on a monsoon evening and never stopped talking. Now we return to the lake where it began, to start the rest of our lives together.',
  },

  timeline: {
    title: 'Timeline',
    items: [
      { time: '4:00 PM', label: 'Guests to arrive at the lawn', icon: 'chapel' },
      { time: '4:30 PM', label: 'Ceremony commences', icon: 'rings' },
      { time: '6:00 PM', label: 'Cocktail hour', icon: 'cocktail' },
      { time: '7:30 PM', label: 'Reception and dancing', icon: 'disco' },
      { time: '11:00 PM', label: 'Farewell', icon: 'farewell' },
    ],
    note: 'Our ceremony will take place on the Jharokha Lawn, followed by cocktails by the lake, before dinner and dancing in the Durbar Hall.',
  },

  recoveryDay: {
    title: 'Farewell Brunch',
    eyebrow: 'Join us the day after',
    venue: 'Café Ambrai',
    venueSub: 'Lakeside Terrace',
    date: '2027-12-05',
    fromLabel: 'From',
    time: '12:00',
    addressLine1: 'Amet Haveli, Udaipur',
    addressLine2: 'Rajasthan, India',
    text: 'Join us for a slow brunch at Café Ambrai from 12pm on Sunday, 5 December 2027. All are welcome to join us for a relaxed afternoon of food, wine and reminiscing about the night before. We would love to see you there! Children are welcome to join.',
    googleMapsUrl: 'https://maps.google.com/?q=4+Rue+Monge+Beaune',
  },



  contact: { name: 'Priyadarshini & Venkataraghavan', email: 'hello@example.com', phone: '' },

  images: {
    coverBackground: '/images/backgrounds/cover-doors.jpg',
    hero: '/images/hero/garden.jpg',
    heroCurtains: '/images/hero/curtains.webp',
    heroForeground: '/images/hero/roses.webp',
    couplePhotos: [],
    gallery: ['/images/decorations/welcome-panel.jpg', '/images/decorations/ceremony-panel.jpg'],
  },

  decorations: {
    inviteGarland: '/images/decorations/rose-garland.jpg',
    welcomePanel: '/images/decorations/welcome-panel.jpg',
    ceremonyPanel: '/images/decorations/ceremony-panel.jpg',
    storyArch: '/images/decorations/story-arch.jpg',
    recoveryArt: '/images/decorations/garden-terrace.jpg',
    closingArt: '/images/decorations/closing-garden.jpg',
    timelineIcons: {
      chapel: '/images/events/chapel.jpg',
      rings: '/images/events/rings.jpg',
      cocktail: '/images/events/cocktail.jpg',
      disco: '/images/events/disco.jpg',
      farewell: '/images/events/farewell.jpg',
    },
  },

  extras: {
    musicUrl: '',
    footerText: '',
    madeBy: 'Made with love · Swara',
  },
}

