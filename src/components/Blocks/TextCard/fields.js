/**
 * Un solo blocco card, con o senza immagine, registrato con due id:
 * - testo_riquadro_immagine: il blocco che si aggiunge dalla redazione;
 * - testo_riquadro_semplice: solo per i contenuti che già lo usano
 *   (es. siti migrati da design-comuni-plone-theme / design-volto-theme).
 * I due id salvano titolo e testo in campi con nomi diversi.
 */
export const SIMPLE_CARD_BLOCK = 'testo_riquadro_semplice';

export const getCardFields = (type) =>
  type === SIMPLE_CARD_BLOCK
    ? { title: 'simple_card_title', content: 'simple_card_content' }
    : { title: 'image_card_title', content: 'image_card_content' };
