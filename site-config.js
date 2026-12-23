/* The "family" site: the same site as main plus the events below.
   tools/pages/deploy.sh publishes this file as site-config.js for the family variant only, so nothing here
   (nor the art of these events) ever reaches the main site.
   extraEvents are shown before Bhaat, in the order written here: keep them in date order.
   Text is the client's, letter for letter. Art: sections/celebrations/assets/ev_<id>.webp (also add that file
   to FAMILY_ONLY in tools/pages/variants.conf, so it is left out of main). */
window.SITE = {
  variant: 'family',
  /* The Celebrations intro, two lines: six events here (the main site keeps section.js's "Four"). */
  celebrationsSub: ['Six gatherings by the sea,', 'to celebrate love, family and forever.'],
  /* Wardrobe tabs shown before Bhaat, in date order. Art: sections/wardrobe/assets/{ic,pp,ward,sw}_<id>.webp
     (also in FAMILY_ONLY). Words are the client's, letter for letter; a newline in `tab` breaks the shell label. */
  extraWardrobe: [
    { id: 'lunch', tab: 'Welcome\nLunch', h: 'Viva La Fiesta', sub: 'Coastal Chic', long: true,
      lines: ['Keep it fresh, breezy and effortlessly elegant.', 'Think soft pastels and relaxed resort wear.'],
      pal: ['pale blue', 'mint green', 'peach', 'pink', 'yellow'],
      alt: 'Welcome Lunch outfits, two couples on the beach: a woman in a cream draped top with cream trousers, sunglasses and a cream handbag beside a man in a pale pink blazer with a white shirt and beige trousers; a man in a white shirt and white trousers beside a woman in a sage green one-shoulder embroidered saree.' },
    { id: 'casino', tab: 'Casino\nNight', h: 'Midnight in monte carlo', sub: 'The Royal Flush', xlong: true,   /* a spelling slip in the design, corrected on the owner's request */
      lines: ['Dress sharp, play bold and bring on the glamour.', 'Think black, white and a touch of sparkle.'],
      pal: ['black', 'grey', 'champagne', 'white', 'burgundy'],
      alt: 'Casino Night outfits, two couples on the beach: a woman in a black gown with silver stripes and a silver handbag beside a man in a black double-breasted suit holding a glass of champagne; a woman in a burgundy velvet jumpsuit beside a man in a black velvet blazer and a burgundy shirt.' }
  ],
  extraEvents: [
    { id: 'lunch', mon: 'JAN', day: '26', dow: 'TUE', title: 'Welcome Lunch',   /* title and tag: the designer's correction */
      tag: 'Viva La Fiesta',
      time: '12:30 pm onwards',
      venue: 'Samaya (Jr Ballroom)',
      meal: 'Followed by lunch',
      color: '#5a73af', ink: '#605841',                  /* title + date: the PSD's P3 fill in sRGB; body text as casino */
      glints: { x: 26, w: 20, y: 24, h: 18 }             /* % box over the two hanging lanterns */
    },
    { id: 'casino', mon: 'JAN', day: '26', dow: 'TUE', title: 'Casino Night',   /* title and tag: the designer's correction */
      tag: 'Midnight in Monte Carlo',
      time: '7:00 pm onwards',
      venue: 'Vaibhava (Grand Ballroom)',
      meal: 'Followed by dinner',
      color: '#a12e39', ink: '#605841',                  /* title + date, body text: sampled from the design (sRGB) */
      glints: { x: 68, w: 28, y: 6, h: 20 }              /* % box over the chandelier */
    }
  ]
};
