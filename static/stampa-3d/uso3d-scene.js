/* Scene di «Guarda come si usa» per gli oggetti di /stampa-3d/. Misure in mm nelle coordinate del file STL (z = altezza
   di stampa); posizioni prese dalle sezioni dei modelli: fessure, perni e fori sono quelli veri.
   mira = punto al centro dell'inquadratura; largo = quanti mm si vedono; da = da dove si guarda (y in alto). */
const MURO = '#dfe8f1', FERRO = '#b9c0c8', SCURO = '#26303c', LEGNO = '#b08a5e';
const tubo = { colore: SCURO };
export const SCENE = {
  'fodero-forbici': {
    mira: [0, 5, 25], largo: 260, da: [0.55, 0.35, -1], oggetto: [[0, 0, 0, -80], [0.1, 0, 0, -80], [0.42, 0, 0, 0]],
    cose: [
      { f: 'scatola', d: [240, 4, 42], p: [0, 12.6, 27.2], colore: '#5b3b26' },
      { f: 'scatola', d: [240, 10, 150], p: [0, 24.6, 84], colore: '#33415c' },
      { tappe: [[0, 0, 0, -190], [0.5, 0, 0, -190], [0.88, 0, 0, 0]], pezzi: [
        { f: 'scatola', d: [13, 2, 90], p: [-5, 1.2, 25], colore: FERRO, lucido: 1 },
        { f: 'scatola', d: [13, 2, 90], p: [5, -1.2, 25], colore: FERRO, lucido: 1 },
        { f: 'toro', d: [13, 3.6], p: [-14, 0, -32], colore: '#fceb0c' },
        { f: 'toro', d: [13, 3.6], p: [14, 0, -32], colore: '#fceb0c' }] },
    ],
    frasi: [[0, 'Infila la clip sulla cintura, dall\'alto.'], [0.45, 'Le forbici entrano con le punte in basso, protette.']],
  },
  'portarotoli-cerotti': {
    mira: [0, 0, 45], largo: 250, da: [0.5, 0.45, 1],
    cose: [
      { f: 'scatola', d: [260, 200, 6], p: [0, 0, -3.2], colore: '#c9d6e3' },
      { f: 'anello', d: [12.6, 34, 24], asse: 'z', p: [0, 0, 19], colore: '#ffffff', tappe: [[0, 0, 0, 120], [0.05, 0, 0, 120], [0.35, 0, 0, 0]] },
      { f: 'anello', d: [12.6, 30, 24], asse: 'z', p: [0, 0, 43.2], colore: '#f3dcc0', tappe: [[0, 0, 0, 160], [0.3, 0, 0, 160], [0.62, 0, 0, 0]] },
      { f: 'anello', d: [12.6, 33, 16], asse: 'z', p: [0, 0, 63.4], colore: '#8ec5ea', tappe: [[0, 0, 0, 190], [0.58, 0, 0, 190], [0.92, 0, 0, 0]] },
    ],
    frasi: [[0, 'Infila i rotoli sul perno, uno sopra l\'altro.'], [0.9, 'Restano impilati e pronti. Solo per materiale non sterile.']],
  },
  'gancio-stetoscopio': {
    mira: [10, -45, 20], largo: 330, da: [1, 0.35, 0.85],
    cose: [
      { f: 'scatola', d: [8, 260, 220], p: [-4.3, -45, 20], colore: MURO },
      { p: [13, 0, 20], tappe: [[0, 75, 65, 0], [0.12, 75, 65, 0], [0.5, 0, 65, 0], [0.85, 0, 0, 0]], pezzi: [
        { f: 'toro', d: [26, 2.5, 180], asse: 'x', p: [0, -6, 0], r: [-90, 0, 0], ...tubo },
        { f: 'cilindro', d: [2.5, 66], p: [0, -39, -26], ...tubo },
        { f: 'cilindro', d: [2.5, 66], p: [0, -39, 26], ...tubo },
        { f: 'toro', d: [26, 2.5, 180], asse: 'x', p: [0, -72, 0], r: [90, 0, 0], ...tubo },
        { f: 'cilindro', d: [2.5, 40], p: [0, -116, 0], ...tubo },
        { f: 'cilindro', d: [15, 9], asse: 'x', p: [0, -148, 0], colore: FERRO, lucido: 1 },
        { f: 'cilindro', d: [12, 1], asse: 'x', p: [5, -148, 0], colore: '#f4f6f8' }] },
    ],
    frasi: [[0, 'Il gancio si fissa al muro con due viti.'], [0.45, 'Lo stetoscopio si appoggia sulla curva larga e non si piega. Solo oggetti leggeri.']],
  },
  'impugnatura-penna': {
    mira: [0, 0, 45], largo: 270, da: [0.4, 0.3, 1],
    cose: [
      { tappe: [[0, 0, 0, 120], [0.12, 0, 0, 120], [0.75, 0, 0, 0]], pezzi: [
        { f: 'cilindro', d: [3.9, 130], asse: 'z', p: [0, 0, 53], colore: '#fceb0c' },
        { f: 'cilindro', d: [0.9, 14, 3.9], asse: 'z', p: [0, 0, -19], colore: '#e9cfa6' },
        { f: 'cilindro', d: [4, 10], asse: 'z', p: [0, 0, 123], colore: FERRO, lucido: 1 }] },
    ],
    frasi: [[0, 'Infila la penna o la matita nel foro.'], [0.7, 'L\'impugnatura è più larga: la mano la tiene con meno sforzo.']],
  },
  'fermabastone': {
    mira: [-25, 0, -10], largo: 330, da: [0.8, 0.5, 1],
    cose: [
      { f: 'scatola', d: [190, 220, 18], p: [-109, 0, -9.3], colore: LEGNO },
      { tappe: [[0, 95, 0, 0], [0.15, 95, 0, 0], [0.75, 0, 0, 0]], pezzi: [
        { f: 'cilindro', d: [9.8, 230], asse: 'z', p: [0, 0, -45], colore: '#6b4a2f' },
        { f: 'cilindro', d: [10.5, 96], p: [0, 22, 76], colore: '#6b4a2f' }] },
    ],
    frasi: [[0, 'La tavoletta si appoggia sul bordo del tavolo.'], [0.6, 'Il bastone entra di lato nella clip e resta dritto, con la punta a terra. Non appoggiarti.']],
  },
  'leggio-telefono': {
    mira: [42, 62, 24], largo: 300, da: [-1, 0.45, 0.9],
    cose: [
      { f: 'scatola', d: [240, 6, 240], p: [46, -3.2, 24], colore: LEGNO },
      { p: [46.8, 77, 24], r: [0, 0, -20.3], tappe: [[0, 34, 92, 0], [0.15, 34, 92, 0], [0.7, 0, 0, 0]], pezzi: [
        { f: 'scatola', d: [8, 150, 72], colore: SCURO },
        { f: 'scatola', d: [0.8, 140, 66], p: [-4.1, 0, 0], colore: '#9fd0ee' },
        { f: 'cilindro', d: [15, 0.8], asse: 'x', p: [-4.6, 18, 0], colore: '#ffffff' },
        { f: 'scatola', d: [0.8, 30, 44], p: [-4.6, -18, 0], colore: '#ffffff' }] },
    ],
    frasi: [[0, 'Appoggia il telefono fra il bordino e lo schienale.'], [0.7, 'Sta in piedi da solo: hai le mani libere per la videochiamata.']],
  },
  'custodia-tessera': {
    mira: [28, 0, 2], largo: 250, da: [0.25, -0.55, 1],
    cose: [
      { p: [2.6, 0, 2.3], tappe: [[0, 100, 0, 0], [0.15, 100, 0, 0], [0.8, 0, 0, 0]], pezzi: [
        { f: 'scatola', d: [85.6, 54, 0.8], colore: '#8ec5ea' },
        { f: 'scatola', d: [85, 9, 0.3], p: [0, 16, 0.5], colore: '#003f85' },
        { f: 'scatola', d: [12, 9, 0.3], p: [-28, 0, 0.5], colore: '#e2c15a' }] },
    ],
    frasi: [[0, 'La tessera scorre dentro dal lato corto.'], [0.75, 'Due dentini la fermano. Per toglierla, spingila con il pollice.']],
  },
  'chiave-carrello': {
    mira: [62, 0, 0], largo: 330, da: [0.3, 0.8, 1], oggetto: [[0, -45, 0, 0], [0.15, -45, 0, 0], [0.6, 28, 0, 0]],
    cose: [
      { p: [92, 0, 1.1], pezzi: [
        { f: 'scatola', d: [50, 40, 12], p: [0, 0, 8], colore: '#d9364c' },
        { f: 'scatola', d: [50, 40, 12], p: [0, 0, -8], colore: '#d9364c' },
        { f: 'scatola', d: [50, 6, 4], p: [0, 17, 0], colore: '#d9364c' },
        { f: 'scatola', d: [50, 6, 4], p: [0, -17, 0], colore: '#d9364c' },
        { f: 'scatola', d: [30, 1, 16], p: [0, 20, 0], colore: '#f5f5f5' }] },
      { p: [117, 0, 1.1], tappe: [[0], [0.65], [0.9, 40, 0, 0]], pezzi: [
        { f: 'scatola', d: [22, 14, 3], p: [8, 0, 0], colore: FERRO, lucido: 1 },
        { f: 'toro', d: [6, 1.4], asse: 'z', p: [24, 0, 0], colore: FERRO, lucido: 1 },
        { f: 'toro', d: [6, 1.4], p: [33, 0, 0], colore: FERRO, lucido: 1 },
        { f: 'toro', d: [6, 1.4], asse: 'z', p: [42, 0, 0], colore: FERRO, lucido: 1 }] },
    ],
    frasi: [[0, 'La punta tonda entra al posto della moneta da 1 euro.'], [0.6, 'La catena si sgancia e il carrello è libero. Se entra a fatica, non forzarla.']],
  },
};
