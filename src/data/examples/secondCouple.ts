import type { WeddingData } from '../weddingData'

/** Swap this in (App data prop or copy over weddingData) to test a different couple. */
export const secondCoupleExample: WeddingData = {
  sections: [
    'hero',
    'welcome',
    'countdown',
    'invitation',
    'ceremony',
    'dressCode',
    'story',
    'timeline',
    'recoveryDay',
    'gifts',
    'rsvp',
    'gallery',
    'footer',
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
    date: '2027-12-04',
    time: '16:30',
    labels: { days: 'Days', hours: 'Hours', minutes: 'Minutes' },
  },

  ceremony: {
    title: 'Ceremony\n& Reception',
    eyebrow: 'Where we celebrate',
    mapsLabel: 'Open in Maps',
    calendarLabel: 'Add to calendar',
  },

  dressCode: {
    title: 'Dress Code',
    code: 'Festive Indian Formal',
    note: 'The apéritif will be held on the gravel terrace and lawn; guests may wish to consider appropriate footwear.',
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

  gifts: {
    title: 'Gifts',
    text: 'Your presence at our wedding is the greatest gift of all. Should you wish to celebrate with a gift, a wishing well will be available at the reception.',
  },

  rsvp: {
    title: 'RSVP',
    deadlineLabel: 'Kindly respond by',
    deadline: '2027-10-15',
    endpoint: '',
    adultsOnlyNote:
      'Your invitation is for you only. We love your little ones; however, our wedding is adults only.',
    dietaryPrompt: 'Please let us know if you have any allergies or dietary requirements.',
    shuttle: {
      enabled: false,
      prompt: 'Please let us know if you would like a seat on our shuttle bus from Beaune',
      yes: 'Yes, I would love a seat on the bus',
      no: 'No, I will drive or book a taxi',
    },
    messageLabel: 'A personal message for the couple',
    messagePlaceholder: 'Share a wish, a memory, or anything you’d like us to read…',
    submitLabel: 'Send RSVP',
    thankYou: 'Merci! We can’t wait to celebrate with you.',
    thankYouDeclined: 'Thank you for letting us know — you will be missed.',
  },

  contact: { name: 'Priyadarshini & Venkataraghavan', email: 'hello@example.com', phone: '' },

  images: {
    coverBackground: '',
    hero: '/images/decorations/story-arch.jpg',
    couplePhotos: [],
    gallery: ['/images/decorations/welcome-panel.jpg', '/images/decorations/ceremony-panel.jpg'],
  },

  decorations: {
    garland: '/images/decorations/garland-strip.jpg',
    welcomePanel: '/images/decorations/welcome-panel.jpg',
    ceremonyPanel: '/images/decorations/ceremony-panel.jpg',
    storyArch: '/images/decorations/story-arch.jpg',
  },

  extras: {
    musicUrl: '',
    footerText: '',
    madeBy: 'Made with love · Swara',
  },
}

