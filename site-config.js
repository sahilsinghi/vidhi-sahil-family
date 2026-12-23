/* The "family" site: the same site as main plus the events below.
   tools/pages/deploy.sh publishes this file as site-config.js for the family variant only, so nothing here
   (nor the art of these events) ever reaches the main site.
   extraEvents are shown before Bhaat, in the order written here: keep them in date order.
   Text is the client's, letter for letter. Art: sections/celebrations/assets/ev_<id>.webp (also add that file
   to FAMILY_ONLY in tools/pages/variants.conf, so it is left out of main). */
window.SITE = {
  variant: 'family',
  extraEvents: [
    { id: 'lunch', mon: 'JAN', day: '26', dow: 'TUE', title: 'Viva La Fiesta',   /* the Welcome Lunch */
      tag: 'A cheerful afternoon of good food, lively music & happy beginnings',
      time: '12:30 pm onwards',
      venue: 'Samaya (Jr Ballroom)',
      meal: 'Followed by lunch',
      color: '#5a73af', ink: '#605841',                  /* title + date: the PSD's P3 fill in sRGB; body text as casino */
      titleSize: 'max(26px, calc(80 * var(--u)))',       /* same size as casino, as in the design */
      glints: { x: 26, w: 20, y: 24, h: 18 }             /* % box over the two hanging lanterns */
    },
    { id: 'casino', mon: 'JAN', day: '26', dow: 'TUE', title: 'Midnight In Monte Carlo',
      tag: 'A glamorous night of high stakes and fortunes waiting to unfold.',
      time: '7:00 pm onwards',
      venue: 'Vaibhava (Grand Ballroom)',
      meal: 'Followed by dinner',
      color: '#a12e39', ink: '#605841',                  /* title + date, body text: sampled from the design (sRGB) */
      titleSize: 'max(26px, calc(80 * var(--u)))',       /* long title: smaller than the others, still one line */
      glints: { x: 68, w: 28, y: 6, h: 20 }              /* % box over the chandelier */
    }
  ]
};
