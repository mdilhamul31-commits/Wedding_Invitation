export const INVITATION_CONTENT = {
  opening: {
    bismillahArabic: 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ',
    bismillahTranslit: 'Bismillah-ir-Rahman-ir-Raheem',
    cordialLine: 'You Are Cordially Invited',
    tapPrompt: 'Tap to Open Invitation',
  },
  prelude: {
    bismillahArabic: 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ',
    bismillahEnglish: 'In the name of Allah,\nThe Most Gracious and The Most Merciful.',
    quranArabic: 'وَخَلَقْنَاكُمْ أَزْوَاجًا',
    quranTranslation: '“And We created you in pairs” — Surah An-Naba 78:8',
    preludeMessage:
      'A beautiful chapter of our lives is about to begin,\nand we would be honored to have you with us.',
  },
  main: {
    bismillahArabic: 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ',
    hostsTitle: 'Mrs. & Mr.',
    hostsName: 'Md Mazharul Huda',
    hostsAddress: 'of 15, Linton Street, Kolkata - 700014',
    requestLines: [
      'Request the honour of your presence',
      'at the Nikah Masnoon Ceremony',
      'of their beloved daughter',
    ],
    brideName: 'Aniqua Saadia',
    connector: 'With',
    groomName: 'Mohammad Ibrahim',
    groomParents: 'S/o. Mohammad Mumtaz',
    dateHijri: 'On 14th Rajjab 1448 (H)',
    dateGregorian: 'Thursday, 24th Dec., 2026',
    ceremonyTitle: 'Nikah Masnoon Baad Namaz-Asar',
    ceremonyPlace: 'at Omer Farooque Masjid',
    ceremonyAddressLine1: '1, Tanti Bagan Road',
    ceremonyAddressLine2: '(Near Zam Zam Restaurant)',
    lunchNote: 'Lunch: after Namaz-e-Zohar',
    lunchVenueName: 'VIP Hall',
    lunchVenueAddress1: '47A, Sir Syed Ahmed Road',
    lunchVenueAddress2: 'Kolkata-14',
  },
  closing: {
    greeting: 'With Love & Salam',
    familyName: 'Mazhar Family',
  },
  audio: {
    src: '/assets/audio/nikah-theme.mp3',
    loopStartSeconds: 3.85,
  },
} as const;
