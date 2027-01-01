/**
 * The accountants' website offer: the one place to change price, places,
 * dates and the demo link. Used by /websites-for-accountants and by the
 * callout on the service pages.
 */
export const accountantsHref = '/websites-for-accountants';

export const offer = {
  /** Public URL of the demo practice site. While null, no demo link shows. */
  demoHref: null as string | null,

  /** Founding places still open. At 0 the page shows the standard price. */
  foundingPlaces: 3,
  founding: { setup: '£1,500', monthly: '£95' },
  standard: { setup: '£3,000', monthly: '£125' },

  /** Christmas launch. Everything about it disappears after this moment. */
  christmasCutoff: '2026-12-21T12:00:00Z',
};

export const isChristmasOpen = () => Date.now() < Date.parse(offer.christmasCutoff);

const words = ['No', 'One', 'Two', 'Three', 'Four', 'Five'];
export const placesText = () =>
  `${words[offer.foundingPlaces] ?? offer.foundingPlaces} founding place${offer.foundingPlaces === 1 ? '' : 's'}`;
