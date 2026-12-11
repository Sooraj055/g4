/**
 * ───────────────────────────────────────────────────────────────
 *  SWARA · Embroidered Garden — the ONLY file you edit per wedding
 * ───────────────────────────────────────────────────────────────
 *  Every name, date, venue, photograph and line of copy shown on the
 *  invitation comes from this object. Components never hardcode
 *  wedding-specific content, and the design/theme lives elsewhere.
 *
 *  Dates:  "YYYY-MM-DD"        Times: "HH:mm" (24-hour, venue-local)
 *  Images: a path under /public (e.g. "/images/couple/us.jpg") or a URL.
 */

export type TimelineIcon = 'chapel' | 'rings' | 'cocktail' | 'disco' | 'farewell'

export interface WeddingEvent {
  id: string
  name: string
  date: string
  time: string
  venue: string
  description?: string
  /** Optional photograph / illustration for this event. */
  image?: string
}

export interface WeddingData {
  /** Section order & visibility. Remove an id to hide that section. */
  sections: SectionId[]

  couple: {
    groom: string
    bride: string
    /** Order shown on the invitation, e.g. 'bride-first'. */
    order: 'bride-first' | 'groom-first'
    groomFull: string
    brideFull: string
    /** Shown on the hero & footer, built automatically if empty. */
    displayNames?: string
    introduction: string
    personalMessage: string
    familyLine: string
    inviteLine: string
  }

  wedding: {
    date: string
    time: string
    venueName: string
    venueRegion: string
    venueCity: string
    venueAddress: string
    googleMapsUrl: string
    /** BCP-47 locale used to format dates (e.g. en-GB, fr-FR). */
    locale: string
    /** IANA time zone of the venue, used by the countdown & calendar. */
    timeZone: string
    description: string
  }

  events: WeddingEvent[]

  welcome: { title: string; text: string }
  countdown: { title: string; date: string; time: string; labels: { days: string; hours: string; minutes: string } }
  ceremony: { title: string; eyebrow: string; mapsLabel: string; calendarLabel: string }

  dressCode: { title: string; code: string; note: string }
  story: { title: string; text: string }
  timeline: {
    title: string
    items: { time: string; label: string; icon: TimelineIcon }[]
    note: string
  }

  recoveryDay: {
    title: string
    eyebrow: string
    venue: string
    venueSub: string
    date: string
    fromLabel: string
    time: string
    addressLine1: string
    addressLine2: string
    text: string
    googleMapsUrl: string
  }

  gifts: { title: string; text: string }

  rsvp: {
    title: string
    deadlineLabel: string
    deadline: string
    /** POST target for submissions (JSON). Leave '' to only show the thank-you state. */
    endpoint: string
    adultsOnlyNote: string
    dietaryPrompt: string
    shuttle: { enabled: boolean; prompt: string; yes: string; no: string }
    messageLabel: string
    messagePlaceholder: string
    submitLabel: string
    thankYou: string
    thankYouDeclined: string
  }

  contact: { name: string; email: string; phone: string }

  images: {
    /** Cover (doors) texture is a CSS pattern; this can override it with a photo. */
    coverBackground: string
    hero: string
    couplePhotos: string[]
    /** Optional. Leave [] to hide the gallery (the reference invitation has none). */
    gallery: string[]
  }

  decorations: {
    garland: string
    welcomePanel: string
    ceremonyPanel: string
    storyArch: string
  }

  extras: {
    /** Background music (mp3 URL). '' hides the music button. */
    musicUrl: string
    footerText: string
    madeBy: string
  }
}

export type SectionId =
  | 'hero'
  | 'welcome'
  | 'countdown'
  | 'invitation'
  | 'ceremony'
  | 'dressCode'
  | 'story'
  | 'timeline'
  | 'recoveryDay'
  | 'gifts'
  | 'rsvp'
  | 'gallery'
  | 'footer'

export const weddingData: WeddingData = {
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
    groom: 'Antoine',
    bride: 'Camille',
    order: 'bride-first',
    groomFull: 'Antoine Marchand',
    brideFull: 'Camille Lefèvre',
    introduction: 'Together with their families',
    personalMessage:
      'Nous avons tellement hâte de célébrer ce jour magique avec vous, entourés de ceux que nous aimons.',
    familyLine: 'Together with their families',
    inviteLine: 'invite you to celebrate their marriage',
  },

  wedding: {
    date: '2027-06-12',
    time: '17:00',
    venueName: 'Château de Belvent',
    venueRegion: 'Gevrey-Chambertin',
    venueCity: 'Bourgogne',
    venueAddress: 'Château de Belvent, Gevrey-Chambertin, Bourgogne, France',
    googleMapsUrl: 'https://maps.google.com/?q=Gevrey-Chambertin+Bourgogne',
    locale: 'en-GB',
    timeZone: 'Europe/Paris',
    description: 'A garden wedding in the vineyards of Burgundy.',
  },

  events: [
    {
      id: 'ceremony',
      name: 'Ceremony',
      date: '2027-06-12',
      time: '17:00',
      venue: 'The Orangery',
      description: 'Our ceremony will take place in the Orangery.',
      image: '',
    },
    {
      id: 'reception',
      name: 'Reception',
      date: '2027-06-12',
      time: '19:00',
      venue: 'The Wine Cellar',
      description: 'Dinner and dancing in the old wine cellar.',
      image: '',
    },
  ],

  welcome: {
    title: 'Bienvenue\nà notre mariage',
    text: '', // empty → uses couple.personalMessage
  },

  countdown: {
    title: 'Countdown',
    date: '2027-06-12',
    time: '17:00',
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
    code: 'Black Tie',
    note: 'The apéritif will be held on the gravel terrace and lawn; guests may wish to consider appropriate footwear.',
  },

  story: {
    title: 'Our Story',
    text: 'We met in Burgundy, fell in love over long dinners and even longer walks through the vines. Now we are returning to the place where it all began, to begin the rest of our lives together.',
  },

  timeline: {
    title: 'Timeline',
    items: [
      { time: '4:45 PM', label: 'Guests to arrive at the Orangery', icon: 'chapel' },
      { time: '5:00 PM', label: 'Ceremony commences', icon: 'rings' },
      { time: '6:00 PM', label: 'Cocktail hour', icon: 'cocktail' },
      { time: '7:00 PM', label: 'Reception and dancing', icon: 'disco' },
      { time: '11:00 PM', label: 'Farewell', icon: 'farewell' },
    ],
    note: 'Our ceremony will take place in the Orangery of Château de Belvent. This will be followed by an apéritif in the rose garden, before dinner and dancing in the old wine cellar.',
  },

  recoveryDay: {
    title: 'Recovery Day',
    eyebrow: 'Join us the day after',
    venue: 'Le Comptoir des Halles',
    venueSub: 'Garden Terrace',
    date: '2027-06-13',
    fromLabel: 'From',
    time: '12:00',
    addressLine1: '4 Rue Monge, Beaune',
    addressLine2: 'Bourgogne, France',
    text: 'We will be recovering on the garden terrace of Le Comptoir des Halles in Beaune from 12pm on Sunday, 13 June 2027. All are welcome to join us for a relaxed afternoon of food, wine and reminiscing about the night before. We would love to see you there! Children are welcome to join.',
    googleMapsUrl: 'https://maps.google.com/?q=4+Rue+Monge+Beaune',
  },

  gifts: {
    title: 'Gifts',
    text: 'Your presence at our wedding is the greatest gift of all. Should you wish to celebrate with a gift, a wishing well will be available at the reception.',
  },

  rsvp: {
    title: 'RSVP',
    deadlineLabel: 'Kindly respond by',
    deadline: '2027-03-31',
    endpoint: '',
    adultsOnlyNote:
      'Your invitation is for you only. We love your little ones; however, our wedding is adults only.',
    dietaryPrompt: 'Please let us know if you have any allergies or dietary requirements.',
    shuttle: {
      enabled: true,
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

  contact: { name: 'Camille & Antoine', email: 'hello@example.com', phone: '' },

  images: {
    coverBackground: '',
    hero: '/images/backgrounds/hero-portrait.jpg',
    couplePhotos: [],
    gallery: [],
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
