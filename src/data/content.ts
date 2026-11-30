import type { Contatti, Img, Model, Officina, Orologi, Perche, Profumo, ProfumiSection, Site, Storia, Territorio } from './types'

export const site: Site = {
  name: 'ZITO1950®',
  tagline: 'Orologiai a Scalea dal 1950',
  description:
    'Casa fondata nel 1950 dal Cav. Luigi Antonio Zito a Scalea, sulla Riviera dei Cedri.',
  nav: [
    { href: '#orologi-uomo', label: 'Orologi uomo' },
    { href: '#orologi-donna', label: 'Orologi donna' },
    { href: '#produzione', label: 'Produzione' },
  ],
  // The three links under the hero, as in the client's layout.
  sections: [
    { href: '#edizioni-limitate', label: 'Collezione limitata', hint: 'Produzioni selezionate per durare nel tempo.', icon: 'limited' },
    { href: '#storia', label: 'La nostra storia', hint: 'Una storia autentica di orologiai italiani.', icon: 'storia' },
    { href: '#perche-zito', label: 'Perché ZITO1950®', hint: 'Stile, qualità e carattere senza compromessi.', icon: 'perche' },
  ],
  panel: { more: 'Mostra tutto', less: 'Mostra meno', fullCatalog: 'Catalogo completo' },
  cta: {
    collection: 'Scopri la collezione',
    info: 'Richiedi informazioni',
    whereToFind: 'Dove siamo',
  },
  hero: {
    image: {
      src: 'img/models/tutus-ab-uno.jpg',
      alt: 'Tutus ab uno, cassa in oro rosa 18 Kt, quadrante avorio e cinturino in coccodrillo',
    },
    motto: 'Officine del tempo',
    lead: 'Dal 1950, una storia italiana.',
    text: 'Orologi nati da una tradizione di famiglia. Design italiano, produzione limitata, per chi vive il tempo con passione.',
  },
  labels: {
    code: 'Codice',
    codes: 'Codici',
    price: 'Prezzo',
    specs: 'Caratteristiche',
    backToTop: 'Torna su',
    menu: 'Menu',
    close: 'Chiudi',
    skipToContent: 'Vai al contenuto',
    mainNav: 'Navigazione principale',
    footerNav: 'Navigazione nel piè di pagina',
    home: 'ZITO1950®, torna all’inizio',
  },
  footer: { copyright: '© Granalida s.r.l. – P. IVA 03012360784' },
}

/** Photo set `img/models/{id}.jpg`, `{id}-2.jpg`, … (count = number of files on disk). */
const img = (id: string, alt: string, count = 3): Img[] =>
  Array.from({ length: count }, (_, i) => ({
    src: `img/models/${id}${i ? `-${i + 1}` : ''}.jpg`,
    alt: i ? `${alt} – dettaglio ${i}` : alt,
  }))

export const models: Model[] = [
  {
    id: 'tutus-ab-uno',
    engravable: false,
    gender: 'unisex',
    codes: ['ZP18K16'],
    name: 'Tutus ab uno',
    price: '3.890 EUR',
    specs: [
      'Movimento carica manuale ETA 7001',
      'Peso cassa 22 g oro rosa 18 Kt ø 40 mm',
      'Edizione limitata 30 pz.',
      'Cinturino in coccodrillo',
      'Fondello smaltato rigorosamente dai nostri orafi a mano',
      'Secondi a ore 6',
    ],
    images: img('tutus-ab-uno', 'Orologio Tutus ab uno in oro rosa con quadrante crema e cinturino in coccodrillo nero'),
  },
  {
    id: 'takimo',
    engravable: true,
    gender: 'unisex',
    codes: ['ZPTAK15'],
    name: 'Takimo 65°',
    price: '2.390 EUR',
    quote: { text: 'Destinato a chi della passione ne fa uno stile di vita', author: 'L.A.Z.' },
    description:
      "In occasione del sessantacinquesimo anno, ZITO1950® ha creato in edizione limitata sessantacinque esemplari che riprendono un tachimetro tra i più belli degli anni '30.",
    specs: [
      'Peseux Eta 7001 carica manuale.',
      'Misura 10 linee e mezzo (23,3 mm) per 2,5 di spessore.',
      'Lavora a 21.600 a/h, 17 rubini, antiurto Incabloc ed una riserva di carica di 42 ore.',
      'Edizione limitata 65 pz.',
      'Cassa in acciaio 40mm spessore 7 mm.',
      'Vetro minerale antigraffio cinturino in pelle.',
    ],
    images: img('takimo', 'Orologio Takimo in acciaio con quadrante bianco tachimetrico e cinturino in pelle'),
  },
  {
    id: 'n2',
    engravable: false,
    gender: 'uomo',
    codes: ['ZP0213'],
    name: 'N°2',
    price: '750 EUR',
    quote: { text: 'La felicità dipende da noi', author: 'Aristotele' },
    specs: [
      'Movimento Chronografo carica manuale',
      'Frequenza 21600 A/O 33 rubini',
      'Diametro di movimento 31,30 mm',
      'Spessore movimento 7,70',
      'Cassa in acciaio 41 mm',
      'Numeri arabi',
      'Luminor al buio',
      'Quadrante bianco',
      'Vetro zaffiro convesso',
      'Fondello zaffiro',
    ],
    images: img('n2', 'Cronografo N°2 in acciaio con quadrante bianco e lunetta tachimetrica blu'),
  },
  {
    id: 'n3',
    engravable: false,
    gender: 'uomo',
    codes: ['ZP0313'],
    name: 'N°3',
    price: '750 EUR',
    quote: { text: 'Chi non crede nella magia è destinato a non incontrarla mai', author: 'Roald Dahl' },
    specs: [
      'Movimento Chronografo carica manuale',
      'Frequenza 21600 A/O 33 rubini',
      'Diametro di movimento 31,30 mm',
      'Spessore movimento 7,70',
      'Cassa in acciaio 41 mm',
      'Numeri arabi',
      'Luminor al buio',
      'Quadrante nero',
      'Vetro zaffiro convesso',
      'Fondello zaffiro',
    ],
    images: img('n3', 'Cronografo N°3 in acciaio con quadrante nero e cinturino traforato'),
  },
  ...(['n5', 'n6'] as const).map((id): Model => ({
    id,
    engravable: true,
    gender: 'uomo',
    codes: [id === 'n5' ? 'ZP0513' : 'ZP0613'],
    name: id === 'n5' ? 'N°5' : 'N°6',
    price: '550 EUR',
    quote:
      id === 'n5'
        ? { text: "Divenire uomo è un'arte", author: 'Novalis' }
        : { text: 'Ogni felicità è un capolavoro', author: 'M. Yourcenar' },
    specs: [
      'Eta 2824. Ore, minuti, secondi, data a rimessa rapida, 25 rubini, diametro 25,60 mm (11 linee e 1/2), spessore 4,60 mm 28.800 a/h (4hz) angolo d\'oscillazione 50°, regolazione ETACHRON con vite micrometrica, riserva di carica 38h.',
      'Antiurto Incabloc.',
      'Quindi robusto e affidabile.',
      'Cassa in acciaio 40mm vetro zaffiro convesso cinturino in coccodrillo.',
    ],
    images: img(
      id,
      id === 'n5'
        ? 'Orologio automatico N°5 in acciaio con quadrante nero e cinturino in coccodrillo nero'
        : 'Orologio automatico N°6 in acciaio con quadrante bianco e cinturino in coccodrillo marrone',
    ),
  })),
  {
    id: 'n7',
    engravable: true,
    gender: 'uomo',
    codes: ['ZP0713'],
    name: 'N°7',
    price: '630 EUR',
    quote: { text: 'A chi serve passare dei giorni se non si ricordano?', author: 'Cesare Pavese' },
    specs: [
      'Movimento meccanico a carica automatica eta 2824',
      'Frequenza 21600 A/O 33 rubini',
      'Cassa 38 mm e bracciale in acciaio',
      'Quadrante in smalto blu o bianco',
      'Indici a bacchetta',
      'Datario al 3',
      'Giorno al 12',
      'Corona a vite',
      'Vetro zaffiro convesso',
      'Fondello a vite',
      'Impermeabile 10 atm',
    ],
    images: [],
    variants: [
      {
        id: 'n7-blu',
        label: 'Blu',
        swatch: ['#2b3f73'],
        codes: ['ZP0713'],
        price: '630 EUR',
        images: [
          { src: 'img/models/n7-2.jpg', alt: 'Orologio N°7 con quadrante in smalto blu e bracciale in acciaio' },
          { src: 'img/models/n7.jpg', alt: 'Orologi N°7 con quadrante bianco e blu, bracciale in acciaio' },
        ],
      },
      {
        id: 'n7-bianco',
        label: 'Bianco',
        swatch: ['#f4f2ec'],
        codes: ['ZP0713'],
        price: '630 EUR',
        images: [
          { src: 'img/models/n7-3.jpg', alt: 'Orologio N°7 con quadrante in smalto bianco, giorno e data, bracciale in acciaio' },
          { src: 'img/models/n7.jpg', alt: 'Orologi N°7 con quadrante bianco e blu, bracciale in acciaio' },
        ],
      },
    ],
  },
  {
    id: 'n9',
    engravable: false,
    gender: 'donna',
    codes: ['ZP0913'],
    name: 'N°9',
    price: '780 EUR',
    quote: { text: 'I diamanti sono i migliori amici di una donna', author: 'Marilyn Monroe' },
    specs: [
      'Movimento meccanico a carica automatica eta 2671',
      'Frequenza 21600 A/O 33 rubini',
      'Cassa 30 mm e bracciale in acciaio',
      'Quadrante in madreperla',
      'Indici a castone con 11 diamanti',
      'H color VS 0,10ct',
      'Datario al 3',
      'Corona a vite',
      'Vetro zaffiro',
      'Fondello zaffiro a vite',
      'Impermeabile 5 atm',
    ],
    images: img('n9', 'Orologio da donna N°9 con quadrante in madreperla e indici con diamanti'),
  },
  {
    id: 'n12-tourbillon',
    engravable: true,
    gender: 'unisex',
    codes: ['ZPTO13'],
    name: 'N°12 Tourbillon',
    price: '3.300 EUR',
    quote: { text: 'Possibilità e miracoli hanno lo stesso significato', author: 'Prentice Nulford' },
    description:
      'In un articolo Jean Baptiste Le Rond d\'Alembert, riprendeva l\'ideale cartesiano per il quale la rotazione dei pianeti attorno al Sole era dovuta alla presenza di un Tourbillon che li sostenesse, allargando la stessa all\'intero universo che era concepito come un\'espansione del sistema solare.',
    specs: [
      'Movimento meccanico a carica manuale Tourbillon che consiste nell\'inserire il meccanismo regolatore dell\'orologio (ovvero il "treno" bilanciere - ancora - scappamento) in una gabbia che ruota lentamente su sé stessa, generalmente una volta al minuto.',
      'Diamantino al puntatore secondi Tourbillon',
      'Vetro zaffiro',
      'Solo tre esemplari',
      'Cassa in acciaio 45mm',
    ],
    images: img('n12-tourbillon', 'Orologio N°12 Tourbillon in acciaio con quadrante bianco e tourbillon a vista'),
  },
  {
    id: '900-donna',
    engravable: true,
    gender: 'donna',
    codes: ['ZP9016L'],
    name: "'900 Donna",
    price: '420 EUR',
    quote: { text: 'Nel futuro ognuno sarà famoso per quindici minuti', author: 'Andy Warhol' },
    specs: [
      'Movimento al quarzo svizzero ETA 902.002',
      'Cassa in acciaio carré cambré laminata in oro',
      'Numeri e lancette laminati in oro',
      'Fondello con viti',
      'Cinturino coccodrillo marrone',
    ],
    images: img('900-donna', "Orologio '900 Donna con cassa carré laminata in oro e cinturino in coccodrillo marrone"),
  },
  {
    id: '900-uomo',
    engravable: true,
    gender: 'uomo',
    codes: ['ZP9016'],
    name: "'900 Uomo",
    price: '600 EUR',
    quote: { text: 'Nel futuro ognuno sarà famoso per quindici minuti', author: 'Andy Warhol' },
    specs: [
      'Movimento ETA 277.001',
      'Carica manuale',
      'Cassa in acciaio carré cambré 38 mm',
      'Vetro minerale',
      'Fondello con viti',
      'Cinturino coccodrillo',
      'Numeri e sfere cobalto',
    ],
    images: img('900-uomo', "Orologio '900 Uomo in acciaio con quadrante bianco, numeri blu cobalto e cinturino in coccodrillo nero"),
  },
  {
    id: 'n20',
    engravable: true,
    gender: 'uomo',
    codes: ['ZP2013S'],
    name: 'N°20',
    price: '900 EUR',
    quote: {
      text: "Nel blu profondo le emozioni galleggiano... Sei fuori dal tempo e dallo spazio, ma puoi accarezzare l'idea della perfezione",
      author: 'Homar Leuci per il N° 20',
    },
    specs: [
      'Movimento meccanico a carica automatica',
      'Con Data ETA Swiss Made 2824',
      'Cassa in acciaio 42 mm',
      'Vetro Zaffiro',
      '200 mt',
      'Ghiera unidirezionale',
      'Corona a vite',
      'Fondo a vite',
      'Datario ore tre',
      'Cinturino in acciaio',
      'Pacchetto prolunga sub',
    ],
    images: img('n20', 'Orologio subacqueo N°20 in acciaio con quadrante nero e bracciale in acciaio'),
  },
  {
    id: 'shockproof-1970',
    engravable: true,
    gender: 'uomo',
    codes: ['ZPSP16', 'ZPSP16B', 'ZPSP16P'],
    name: 'Shockproof 1970',
    price: '325 EUR',
    quote: { text: 'Il tempo che ti piace buttare non è buttato', author: 'John Lennon' },
    specs: [],
    images: [],
    variants: (
      [
        ['shockproof-16', 'Acciaio, caucciù', ['#c9c9c6', '#141414'], 'ZPSP16', '325 EUR', 'Cassa in acciaio spazzolato', 'Cinturino acciaio e caucciù', 'cassa in acciaio spazzolato e cinturino in caucciù nero'],
        ['shockproof-16b', 'Acciaio, maglia', ['#c9c9c6'], 'ZPSP16B', '385 EUR', 'Cassa in acciaio spazzolato', 'Cinturino acciaio maglia rolò', 'cassa in acciaio spazzolato e bracciale a maglia'],
        ['shockproof-16p', 'PVD nero', ['#141414'], 'ZPSP16P', '325 EUR', 'Cassa in acciaio PVD nero', 'Cinturino caucciù', 'cassa in acciaio PVD nero e cinturino in caucciù'],
      ] as const
    ).map(([id, label, swatch, code, price, cassa, cinturino, alt]) => ({
      id,
      label,
      swatch: [...swatch],
      codes: [code],
      price,
      specs: [
        cassa,
        'Corona a vite',
        '200 mt',
        'Movimento Miyota 2305',
        'Indici e sfere luminescenti',
        'Vetro minerale',
        'Fondello a vite',
        cinturino,
        'Chiusura déployante',
        'Diametro cassa 45 mm',
        'Spessore cassa 13,5 mm',
      ],
      images: img(id, `Orologio Shockproof 1970 ${code} con ${alt}`, id === 'shockproof-16' ? 2 : 3),
    })),
  },
  {
    id: 'italy',
    engravable: true,
    gender: 'unisex',
    codes: ['ZPIT15'],
    name: 'Italy',
    price: '1.450 EUR',
    quote: { text: "L'Italia è fatta, tutto è a posto", author: 'Camillo Benso Conte di Cavour' },
    specs: [
      'Cassa in acciaio 46 mm',
      'Vetro minerale',
      'Blocco ghiera ore nove',
      'Chrono automatico Valjoux 7750',
      'Limited Edition',
      '3 cinturini: cuoio passante, coccodrillo, caucciù',
    ],
    images: img('italy', 'Cronografo Italy in acciaio con quadrante nero e cinturino nero'),
  },
  {
    id: 'cafe-racer',
    engravable: true,
    gender: 'unisex',
    codes: ['ZPCR14'],
    name: 'Cafè Racer',
    price: '550 EUR',
    quote: { text: 'LA tua passione al polso', author: 'L.A. Zito' },
    specs: [
      'Movimento cronografo al quarzo',
      "Quadrante tachimetro moto anni '50",
      'Cinturino pelle traforato cucito a mano',
      'Fondello acciaio inox con incisione seriale',
      'Solo 50 esemplari',
      'Cassa in acciaio invecchiata a mano con accurata lavorazione',
    ],
    images: img('cafe-racer', 'Cronografo Cafè Racer con cassa invecchiata, quadrante blu tachimetro e cinturino in pelle traforata'),
  },
  {
    id: 'gentleman',
    engravable: true,
    gender: 'uomo',
    codes: ['ZPGM16'],
    name: 'Gentleman',
    price: '285 EUR',
    quote: { text: 'Gentiluomo una volta gentiluomo per sempre', author: 'Charles Dickens' },
    specs: [
      'Cassa in acciaio satinato',
      '50 mt impermeabile',
      'Movimento Miyota 2039',
      'Vetro minerale curveé',
      'Cinturino in cuoio, invecchiato con processo a mano, con stampe a fuoco e a freddo',
      'Fondello a pressione',
      'Diametro cassa 41 mm',
      'Spessore cassa 15 mm',
    ],
    images: img('gentleman', 'Orologio Gentleman in acciaio satinato con quadrante nero e cinturino in cuoio invecchiato'),
  },
  {
    id: '40000um',
    engravable: false,
    gender: 'uomo',
    codes: ['ZP4015'],
    name: '40.000 µm',
    price: '470 EUR',
    quote: { text: 'Se potessi avere mille lire al mese', author: 'Gilberto Mazzi' },
    specs: [
      'Movimento meccanico carica automatica',
      'Frequenza 21600 A/O 21 rubini',
      'Diametro movimento 28 mm',
      'Spessore movimento 3,75 mm',
      'Vetro zaffiro convesso',
      'Cassa in acciaio 40 mm',
      'Fondello zaffiro con impressa la famosa 10 lire',
      'Quadrante argenté o nero',
      'Cinturino nato e pelle',
    ],
    images: img('40000um', 'Orologio 40.000 µm in acciaio con quadrante argenté e fondello con la moneta da 10 lire'),
  },
  {
    id: 'casuale',
    engravable: true,
    gender: 'uomo',
    codes: ['ZPCA13'],
    name: 'Casuale',
    price: '190 EUR',
    quote: { text: "Con l'immobilità, l'acqua torbida ritorna limpida", author: 'Lao Tzu' },
    specs: ['Movimento al quarzo', 'Cassa in acciaio 40 mm', 'Datario in posizione ore 6'],
    images: img('casuale', 'Orologi Casuale in acciaio con quadrante bianco e nero e cinturino nero'),
  },
  {
    id: 'high-flight',
    engravable: true,
    gender: 'uomo',
    codes: ['ZPHF16', 'ZPHF16B'],
    name: 'High Flight',
    price: '220 EUR',
    specs: [],
    images: [],
    variants: [
      {
        id: 'high-flight-16',
        label: 'Acciaio, cordura',
        swatch: ['#c9c9c6', '#141414'],
        codes: ['ZPHF16'],
        price: '220 EUR',
        specs: [
          'Cassa in acciaio 40mm',
          'Spessore 13mm',
          'Vetro in esalite',
          'Movimenti al quarzo Myota 2115',
          'Cinturino in cordura',
        ],
        images: img('high-flight-16', 'Orologio High Flight in acciaio con quadrante bianco e cinturino in cordura nero'),
      },
      {
        id: 'high-flight-16b',
        label: 'Oro rosa',
        swatch: ['#d9a982'],
        codes: ['ZPHF16B'],
        price: '260 EUR',
        specs: [
          'Cassa in acciaio 40mm laminata in oro rosa',
          'Spessore 13mm',
          'Vetro in esalite',
          'Movimenti al quarzo Myota 2115',
          'Cinturino in acciaio laminato in oro rosa',
        ],
        images: img('high-flight-16b', 'Orologio High Flight laminato in oro rosa con quadrante bianco e bracciale a maglia'),
      },
    ],
  },
  {
    id: 'tasca',
    engravable: true,
    gender: 'unisex',
    codes: ['ZTOR0013', 'ZTAR0013'],
    name: 'Tasca N°0',
    price: '380 EUR',
    quote: { text: 'Cambiare emozioni equivale a cambiare il destino', author: 'Neville Goddard' },
    specs: [
      'Movimento meccanico a carica manuale',
      'Frequenza 21600 A/O 33 rubini',
      'Cassa laminata in oro 36 mm (ZTOR0013) o cassa in acciaio 36 mm (ZTAR0013)',
      'Vetro zaffiro',
    ],
    images: [],
    variants: [
      {
        id: 'tasca-oro',
        label: 'Oro',
        swatch: ['#d4b26a'],
        codes: ['ZTOR0013'],
        price: '380 EUR',
        specs: ['Movimento meccanico a carica manuale', 'Frequenza 21600 A/O 33 rubini', 'Cassa laminata in oro 36 mm', 'Vetro zaffiro'],
        images: [
          { src: 'img/models/tasca.jpg', alt: 'Orologio da tasca N°0 laminato in oro, rettangolare, con numeri romani e fasi lunari' },
          { src: 'img/models/tasca-3.jpg', alt: 'Dettaglio del quadrante del Tasca N°0 in oro con fasi lunari' },
        ],
      },
      {
        id: 'tasca-acciaio',
        label: 'Acciaio',
        swatch: ['#c9c9c6'],
        codes: ['ZTAR0013'],
        price: '380 EUR',
        specs: ['Movimento meccanico a carica manuale', 'Frequenza 21600 A/O 33 rubini', 'Cassa in acciaio 36 mm', 'Vetro zaffiro'],
        images: [{ src: 'img/models/tasca-2.jpg', alt: 'Orologio da tasca N°0 in acciaio, rettangolare, con numeri romani e fasi lunari' }],
      },
    ],
  },
  {
    id: 'bauletto',
    engravable: true,
    gender: 'unisex',
    codes: ['ZVBA13'],
    name: 'Bauletto',
    price: '420 EUR',
    quote: {
      text: 'Viaggiate con anima e cuore, portate un bagaglio vuoto, e non tornate finché non è pieno',
    },
    specs: [
      'Movimento swiss made quarzo',
      'Vetro minerale',
      'Cassa in acciaio -aperta 89 mm-chiusa 53 mm',
      'Sveglia',
      'Rivestimento coccodrillo',
      'Appoggio estraibile',
      'Edizione limitata',
    ],
    images: img('bauletto', 'Sveglia da viaggio Bauletto in custodia di coccodrillo nero con quadrante bianco'),
  },
  {
    id: 'vintage',
    engravable: true,
    gender: 'unisex',
    codes: ['ZPV14U', 'ZPV15L'],
    name: 'Vintage',
    price: '220 EUR',
    quote: { text: 'La moda passa lo stile resta', author: 'C. Chanel' },
    specs: [
      'Movimento al quarzo con datario',
      'Corona e fondo a vite',
      'Bracciale e Cassa laminata',
      'Quadrante in madreperla',
      'Cassa 36 mm (ZPV14U - Uomo) o 28 mm (ZPV15L - Donna)',
    ],
    images: img('vintage', 'Orologi Vintage con bracciale, lunetta zigrinata e numeri romani'),
  },
]

export const storia: Storia = {
  eyebrow: 'La nostra storia',
  title: 'Non ereditiamo un mestiere. Continuiamo un tempo.',
  intro:
    'Nel 1951 Luigi Zito viene incaricato dalle Ferrovie dello Stato per la riparazione e manutenzione degli orologi delle stazioni.',
  introMore: 'Da allora, il tempo è diventato il mestiere della nostra famiglia.',
  more: 'Scopri la storia',
  image: {
    src: 'img/storia/storia-nuova.jpg',
    alt: 'Documenti d’archivio delle Ferrovie dello Stato e dell’Ufficio Metrico intestati a Luigi Zito, con la fotografia di Luigi Zito al lavoro su un orologio a pendolo e un timbro delle Ferrovie dello Stato.',
    caption: 'Documenti e fotografie d’epoca',
  },
  chapters: [
    {
      eyebrow: '1945 · Scalea',
      title: 'Il primo negozio',
      paragraphs: [
        'Siamo nel 1945 a Scalea.',
        "Un piccolo negozio le cui vetrine mostrano pochi ma preziosi orologi organizzati in gruppetto; sullo sfondo un ambiente dal sapore familiare: comode poltroncine su cui accomodarsi per scambiare due chiacchiere e gustare un dolcetto preparato da mia nonna, tipico dei negozi d'allora... dove il tempo scorreva lento.",
      ],
    },
    {
      eyebrow: '1950 · Il fondatore',
      title: 'Cav. Luigi Antonio Zito',
      paragraphs: [
        'L. A. Zito entra come orologiaio nelle ferrovie italiane. La sua grande passione, la forte determinazione e la grande abilità di maestro orologiaio lo stimolano a fondare nel 1950 la ditta Zito.',
      ],
      image: {
        src: 'img/storia/luigi-antonio-zito-cavaliere.jpg',
        alt: 'Ritratto in bianco e nero del Cav. Luigi Antonio Zito in abito scuro',
        caption: 'Cav. Luigi Antonio Zito',
      },
    },
    {
      eyebrow: 'Fine anni Cinquanta',
      title: 'Francesco Zito',
      paragraphs: [
        "Verso la fine degli anni Cinquanta è Francesco Zito, mio padre, competente orologiaio, che ha il compito di traghettare l'azienda familiare verso il nuovo millennio.",
        'E ci riesce benissimo con geniali intuizioni, ancora oggi punti fermi in ZITO1950®.',
        'Nel 1970 apre lo showroom creato da un famoso architetto senese e brevetta, fra le tante creazioni, anche un ciondolo in oro giallo di notevole successo. Una storia, per certi versi sorprendente, che dà inizio alla mia più grande passione: gli orologi!',
      ],
      image: {
        src: 'img/storia/francesco-zito-scooter.jpg',
        alt: 'Francesco Zito in giacca e cravatta seduto su uno scooter, foto in bianco e nero',
        caption: 'Francesco Zito',
      },
    },
    {
      eyebrow: 'Anni Sessanta',
      title: 'Il tempo e le mode',
      paragraphs: [
        "Col passare del tempo, le mode impongono nuovi standard e i misuratori meccanici rimangono, a giusta ragione, desiderio esclusivo d'intenditori.",
        'Nuovi materiali vengono utilizzati all\'interno dell\'orologio: alcuni marchi, negli anni Sessanta, inseriscono uno scappamento di plastica in un movimento metallico colorandone le parti per evidenziarle ancor di più. Inizia cosi l\'epoca "moderna", dove il bilanciere viene mosso elettronicamente da una grossa batteria, fino ad arrivare qualche decennio fa, al movimento al quarzo.',
        'Qualcuno dice, però, che la differenza fra un orologio meccanico ed uno al quarzo è la stessa che esiste fra un ritratto ad olio ed una fototessera.',
      ],
      image: {
        src: 'img/storia/francesco-zito-1955-laboratorio.jpg',
        alt: 'Francesco Zito al banco da orologiaio, sullo sfondo l’insegna ZITO1950®',
        caption: 'Francesco Zito, 1955',
      },
    },
    {
      eyebrow: '1957',
      title: 'Una dedica',
      paragraphs: [
        'Scritta a mano sulla fotografia: «a Zito 1950. Grazie per la precisione e la bellezza dei suoi prodotti con simpatia e ammirazione. Vittorio Zito»',
      ],
      image: {
        src: 'img/storia/vittorio-zito-ducati-1957.jpg',
        alt: 'Vittorio Zito in gara su una Ducati Marianna 125 tra gli spruzzi d’acqua, foto in bianco e nero con dedica',
        caption: 'Vittorio Zito su Ducati Marianna 125 1957 – (Foto Breveglieri)',
      },
    },
    {
      eyebrow: 'Una nuova era',
      title: 'Passione ZITO1950®',
      paragraphs: [
        'Da bambino, spesso seduto accanto a mio nonno nel suo laboratorio, passavo ore a osservarlo mentre ricostruiva parti di orologio al tornio, alimentando sempre più la mia già smisurata curiosità!',
        "Inizia dunque una nuova era, caratterizzata dall'idea di Luigi Antonio Zito nipote, di trasferire la passione ai propri clienti attraverso creazioni vicine alle loro esigenze come il non voler rinunciare a un accessorio a volte elegante, a volte informale, a volte unico: in un mercato globalizzato, dove molto sembra uniformarsi alle regole di mercato, non basta più seguire le mode, bisogna proporle. In altri termini, bisogna avere la capacità di innovare ed essere originali.",
        "Una storia che abbiamo voluto concretizzare oggi in due momenti: uno da indossare al polso con affidabilità e tanto carattere, l'altro da custodire nel taschino o sullo scrittoio.",
      ],
      image: {
        src: 'img/storia/luigi-antonio-zito.jpg',
        alt: 'Luigi Antonio Zito alla scrivania mentre disegna un orologio, circondato da sagome e orologi, foto in bianco e nero',
        caption: 'Luigi Antonio Zito',
      },
    },
  ],
  closing: {
    text: "Il tempo fugge e l'orologio non ha il potere di fermarlo, ha solo la funzione di ricordare che il prima non esiste più e che la vita va vissuta nel preciso secondo indicato sul quadrante.",
    author: 'L. A. Z.',
  },
}

export const orologi: Orologi = {
  eyebrow: 'Orologi',
  title: 'La collezione',
  intro:
    'L\'orologio era per me, allo stesso tempo, uno strumento meraviglioso e un compagno fedele. Il primo battito, il primo "tic" era un\'esperienza unica come l\'inizio di una nuova vita.',
  catalog: {
    eyebrow: 'Catalogo',
    title: 'I modelli',
    details: 'Dettagli',
    viewImage: 'Mostra immagine',
    prevImage: 'Foto precedente',
    nextImage: 'Foto successiva',
    colors: 'Colori disponibili',
    mailSubject: 'Richiesta informazioni – ',
  },
}

/** Client copy: «Assistenza ZITO1950». */
export const officina: Officina = {
  eyebrow: 'Assistenza ZITO1950®',
  title: 'La cura del tempo, nel tempo.',
  paragraphs: [
    'In ZITO1950® crediamo che il valore di un orologio non si esaurisca nel momento dell’acquisto. Un segnatempo è un oggetto da vivere, custodire e tramandare.',
  ],
  more: 'Scopri l’assistenza',
  blocks: [
    {
      paragraphs: [
        'Per questo mettiamo a disposizione dei nostri clienti un servizio di assistenza dedicato, pensato per garantire nel tempo affidabilità, precisione e cura dei dettagli.',
        'Il nostro reparto assistenza è a disposizione per:',
      ],
      items: [
        { title: 'Assistenza tecnica', text: 'Verifiche, controlli e interventi sui nostri segnatempo.' },
        { title: 'Manutenzione', text: 'Controlli periodici per preservare funzionalità e prestazioni.' },
        { title: 'Garanzia', text: 'Supporto e gestione delle richieste relative alla garanzia internazionale.' },
        { title: 'Ricambi e componenti', text: 'Informazioni sulla disponibilità di parti originali.' },
        { title: 'Informazioni e supporto', text: 'Risposte a domande tecniche e richieste relative ai prodotti ZITO1950®.' },
      ],
    },
    {
      heading: 'Siamo al tuo fianco.',
      paragraphs: [
        'Per richiedere assistenza, ti invitiamo a contattarci indicando il modello dell’orologio, il numero di referenza e una descrizione del problema riscontrato.',
        'Il nostro personale prenderà in carico la richiesta e ti fornirà le indicazioni necessarie.',
      ],
    },
  ],
  closing: {
    title: 'ZITO1950® – Officine del Tempo',
    text: 'La nostra storia è fatta di orologi. La nostra reputazione si costruisce nel tempo.',
  },
  image: {
    src: 'img/storia/owner.jpg',
    alt: 'Il titolare di ZITO1950® al banco di lavoro mentre regola un orologio con il monocolo da orologiaio',
    caption: 'Il laboratorio ZITO1950®',
  },
}

/** Client copy: «Perché ZITO1950». */
export const perche: Perche = {
  title: 'Perché ZITO1950®',
  lead: 'Non è soltanto una questione di tempo. È una questione di identità.',
  paragraphs: [
    'Ci sono cose che non si possono misurare con un orologio: la passione, il coraggio di sognare, la determinazione di realizzare un progetto, il valore di una promessa mantenuta.',
  ],
  blocks: [
    {
      paragraphs: [
        'ZITO1950® nasce da questa visione.',
        'Siamo espressione di una cultura del fare che appartiene al Sud Italia, una terra di antiche civiltà, di arte, di bellezza e di tradizioni. Una terra che porta dentro di sé l’eredità della Magna Grecia, dove l’armonia delle forme, la ricerca della bellezza e il senso dell’arte hanno lasciato un patrimonio straordinario.',
        'È questa sensibilità che ispira il nostro modo di concepire l’orologeria.',
      ],
    },
    {
      paragraphs: [],
      items: [
        { title: 'La passione', text: 'Crediamo che ogni progetto importante nasca da una passione autentica. La stessa passione che ci spinge a ricercare, progettare e selezionare ogni elemento delle nostre creazioni.' },
        { title: 'La cura dei dettagli', text: 'La qualità si riconosce soprattutto nei particolari. Dedichiamo attenzione alle proporzioni, alle finiture, ai materiali, ai quadranti e a ogni singolo componente. Perché sono i dettagli a trasformare un oggetto in qualcosa di speciale.' },
        { title: 'La cultura dello stile', text: 'Lo stile non è seguire una moda. È avere una propria identità. Le nostre creazioni interpretano il dialogo tra eleganza classica, carattere sportivo e sensibilità contemporanea, con una personalità riconoscibile.' },
        { title: 'Le radici e la cultura del Sud', text: 'Portiamo nei nostri orologi qualcosa della nostra terra: il calore, la creatività, il senso della bellezza, il rispetto delle tradizioni e quella naturale inclinazione a dare carattere a ogni cosa. La Calabria non è soltanto la nostra origine: è una parte della nostra ispirazione.' },
        { title: 'Il valore della parola', text: 'Crediamo nella serietà, nella lealtà e nel rispetto degli impegni. La parola data ha ancora un valore. È un principio semplice, ma fondamentale, che guida il nostro rapporto con chi sceglie ZITO1950®.' },
        { title: 'Il coraggio di osare', text: 'Ogni nuova idea richiede coraggio. Crediamo nell’indipendenza di pensiero, nella libertà creativa e nella capacità di percorrere strade proprie, senza rinunciare alla nostra identità.' },
        { title: 'La visione e il futuro', text: 'Guardiamo avanti con curiosità e lungimiranza. Ogni progetto nasce da un sogno, ma prende forma attraverso ricerca, competenza, impegno e volontà di realizzarlo.' },
      ],
    },
    {
      heading: 'Il nostro modo di interpretare il tempo',
      paragraphs: [
        'Scegliere ZITO1950® significa riconoscersi in un modo di pensare e di vivere.',
        'Significa apprezzare la bellezza delle cose ben fatte, rispettare le tradizioni senza rinunciare all’innovazione e credere che anche un sogno nato in una terra lontana dai grandi centri dell’industria possa diventare qualcosa di straordinario.',
        'Perché dalla Calabria, terra di antiche civiltà e di grande cultura artistica, continuano a nascere idee, progetti e cose meravigliose.',
      ],
    },
  ],
  closing: { title: 'ZITO1950®', text: 'Le nostre radici ispirano il nostro futuro.' },
  // Photo supplied by the client.
  image: {
    src: 'img/storia/perche-zito.jpg',
    alt: 'Orologio subacqueo ZITO1950® con cinturino arancione su una roccia, sul sentiero verso il mare al tramonto',
  },
}

/** Client copy: «Dove la bellezza incontra il tempo»; photo supplied by the client. */
export const territorio: Territorio = {
  eyebrow: 'Scopri il territorio',
  title: 'Dove la bellezza incontra il tempo',
  lead: 'Calabria. Una terra da vivere, una bellezza da scoprire.',
  paragraphs: [
    'Ci sono luoghi che non si visitano soltanto. Si vivono, si respirano e rimangono dentro.',
    'Scalea è uno di questi.',
  ],
  blocks: [
    {
      paragraphs: [
        'Nel cuore della Riviera dei Cedri, sulla costa tirrenica della Calabria, si apre un territorio straordinario, dove il blu intenso del mare incontra il verde della montagna, dove la natura conserva ancora angoli incontaminati e i borghi custodiscono secoli di storia, cultura e tradizioni.',
        'Qui il paesaggio cambia continuamente: spiagge luminose, scogliere modellate dal mare, baie nascoste, acque cristalline e antichi centri storici affacciati sul Mediterraneo.',
      ],
    },
    {
      heading: 'Una terra, mille emozioni',
      paragraphs: [
        'Da Scalea si può partire alla scoperta di alcuni degli scenari più suggestivi del Sud Italia.',
        'La suggestiva Torre Talao, simbolo della nostra città, si affaccia sul mare e racconta il legame antico tra Scalea e il Mediterraneo.',
        'Poco distante, l’Arcomagno di San Nicola Arcella sorprende con la sua spettacolare arcata naturale, mentre l’Isola di Dino, a Praia a Mare, regala scenari marini di rara bellezza.',
        'L’Isola di Cirella, i borghi di Diamante e Aieta, le montagne del Pollino e la Valle del fiume Lao completano un paesaggio di straordinaria varietà.',
        'È una Calabria da esplorare lentamente, lasciandosi sorprendere dalla sua natura, dalla sua gastronomia, dalla sua ospitalità e dalla sua autenticità.',
      ],
    },
    {
      heading: 'Il mare, la natura, la bellezza',
      paragraphs: [
        'Qui il mare assume mille sfumature di blu e turchese. Le coste si alternano tra lunghe spiagge, piccole insenature e scogliere, mentre nell’entroterra boschi, montagne e corsi d’acqua offrono un contatto autentico con la natura.',
        'È una terra che invita a rallentare, a riscoprire il piacere delle cose semplici e a concedersi il tempo di vivere ogni momento.',
      ],
    },
    {
      heading: 'Vieni a conoscere la nostra casa',
      paragraphs: [
        'È proprio qui, a Scalea, che nasce e vive ZITO1950®.',
        'Vogliamo che il nostro marchio sia anche un invito a conoscere la Calabria, a scoprirne i luoghi, le tradizioni e le meraviglie.',
        'Per questo le porte della nostra casa sono aperte a chi desidera incontrarci, conoscere da vicino le nostre creazioni e condividere la passione per il bello e per il tempo.',
        'Che tu arrivi dall’Italia o da qualsiasi parte del mondo, sarai il benvenuto.',
        'Ti aspettiamo a Scalea, in Calabria.',
        'Una terra meravigliosa. Una casa da scoprire. Una storia da vivere.',
      ],
    },
  ],
  closing: { title: 'ZITO1950® – Officine del Tempo', text: 'Il tempo passa. I luoghi del cuore rimangono.' },
  image: {
    src: 'img/storia/scalea-mare.jpg',
    alt: 'Acqua turchese tra gli scogli e una canoa rossa sulla costa di Scalea',
  },
}

export const profumiSection: ProfumiSection = {
  eyebrow: 'Profumi',
  title: 'Le essenze',
  intro: 'Eau de parfum firmate ZITO1950®.',
  soon: 'Prossimamente',
}

export const profumo: Profumo = {
  id: 'n7-oud',
  eyebrow: 'Profumi',
  code: 'ZPR07',
  name: 'N°7 Oud',
  price: '120 EUR',
  quote: { text: 'Non si è mai completamente vestiti senza profumo!', author: 'C. JoyBell C' },
  paragraphs: [
    "Selvaggio, primitivo e misterioso, l'oud noto anche come Agarwood, è perfino citato nella Bibbia nel Cantico dei Cantici. Pochi profumi al mondo possono vantare origini così nobili e remote.",
    'L’oud, noto anche come Agarwood, è il profumo per eccellenza nel Medioriente: le elite dei Paesi del Golfo pagano cifre astronomiche per aggiudicarsi piccole ampolle di questo olio, di cui poche gocce sono sufficienti a diffondere una fragranza intensa.',
    'E pensare che invece l’oud è originario del sud-est asiatico. Questa resina è infatti una delle più curiose produzioni della natura: è una essudazione aromatica che gli alberi del tipo Aquilaria producono per proteggersi dagli attacchi di muffe, funghi o insetti che intacchino la loro corteccia.',
  ],
  specs: ['Eau de parfum', 'Vaporisateur natural spray', '50 ml – 1,7 fl. oz'],
  ingredients: [
    'Alcohol denat.',
    'Aqua',
    'Parfum',
    'Hydroxyisohexyl',
    '3-cyclohexene carboxaldehyde',
    'Limonene',
    'Eugenol',
    'BHT',
  ],
  images: [
    { src: 'img/profumo/nuovo.jpg', alt: 'Flacone di eau de parfum N°7 Oud con tappo trasparente su fondo bianco' },
    { src: 'img/profumo/n7-oud-journal.jpg', alt: 'Flacone di N°7 Oud eau de parfum su fondo bianco' },
  ],
  labels: {
    ingredients: 'Ingredienti',
    mailSubject: 'Richiesta informazioni',
  },
}

/** Announced perfume: name and line as printed on the box (img/profumo/coming-soon.jpg), text from the client. No code or price yet. */
export const tesoroDiAlarico: Profumo = {
  id: 'tesoro-di-alarico',
  eyebrow: 'Profumi',
  code: '',
  name: 'Tesoro di Alarico',
  line: 'Pepe Nero',
  price: '',
  availability: 'coming-soon',
  quote: { text: '' },
  paragraphs: ['Il profumo ispirato ad Alarico I, re dei Visigoti ed al suo Tesoro.'],
  specs: [],
  ingredients: [],
  images: [
    {
      src: 'img/profumo/coming-soon.jpg',
      alt: 'Confezione nera del profumo Tesoro di Alarico, Pepe Nero, con medaglione dorato al centro',
    },
  ],
  labels: profumo.labels,
}

export const contatti: Contatti = {
  eyebrow: 'Contatti',
  title: 'Dove siamo',
  // Used only to centre the map; the address is not shown on the site.
  address: 'via Michele Bianchi n. 23',
  city: 'Scalea (CS)',
  email: 'customer@zito1950.it',
  instagram: 'https://www.instagram.com/zito1950/',
  facebook: 'http://www.facebook.com/zito1950',
  whatsapp: 'https://wa.me/390985271330',
  labels: {
    email: 'Email',
    mapTitle: 'Mappa: dove siamo',
    instagram: 'Instagram',
    facebook: 'Facebook',
    whatsapp: 'WhatsApp',
    newTab: '(si apre in una nuova scheda)',
    googleRating: '5,0 su 5',
    googleReviews: '31 recensioni su Google',
  },
}

/*
 * Fonti (journal = journal_photos/photo_53439824439811193NN; old = research/old-site.md)
 * Prezzi: journal 355 (listino). Il listino stampa "3.890 EUR" e "2.390 EUR" con il punto,
 *   ma "3,300 EUR" (N°12 Tourbillon) e "1,450 EUR" (Italy) con la virgola: uniformati qui
 *   al separatore italiano "." (conferma old site: italy € 1.450,00).
 * tutus-ab-uno: journal 28 (codice ZP18K16, testo 1970), 29 (nome, specs)
 * takimo: journal 30 (codice, citazione L.A.Z.), 31 (Takimo 65°, intro, specs)
 * n2, n3: journal 33 · n5, n6: journal 35 · n7, n9: journal 36 e 358 (specs riletti)
 * n12-tourbillon: journal 39 (specs, citazione), 38 (d'Alembert)
 * 900-uomo, 900-donna: journal 40 · n20: journal 43 · shockproof-16/16b/16p: journal 44 e 359_y
 * italy: journal 45 · cafe-racer: journal 46 · gentleman: journal 49 · 40000um: journal 50
 * casuale, high-flight-16b, high-flight-16: journal 51 ("Myota" come stampato)
 * tasca, bauletto: journal 52 (citazione bauletto senza autore) · vintage: journal 53
 * storia: Scalea (luogo) journal 25-26 (citazione "piccolo e incontaminato borgo"), provincia di
 *   Cosenza/Tirreno: dato geografico; via Michele Bianchi n. 23 da old contatti.html;
 *   primo negozio 1945 journal 25-26; fondatore journal 15 + old storia.html (ferrovie, 1950);
 *   Francesco Zito journal 27, 32 (1955); epoca moderna journal 32-34 + old passione-zito.html
 *   (ritratto ad olio / fototessera, "due momenti" da old storia.html); Vittorio Zito 1957
 *   journal 47; laboratorio del nonno journal 28-29; nuova era journal 34-35; chiusura journal 36.
 * orologi: intro journal 29-30; pillars journal 30-31 (cassa e movimento), 35 (Eta 2824,
 *   Incabloc), calibri dagli specs 29, 31, 36, 39, 45; zaffiro journal 33, 50.
 * profumo: journal 354 (citazione, nome, ZPR07, testo, 50 ml), 355 (120 EUR);
 *   paragrafi 2-3 e ingredienti da old zpr07.html.
 * contatti: old contatti.html (GRANALIDA, indirizzo, P. IVA, PEC), old index/header (social);
 *   www.zito1950.it: journal 357. Numero di telefono rimosso su richiesta. CAP non presente nelle fonti.
 * site.tagline/description: old storia.html (fondazione 1950, Scalea, Riviera dei Cedri);
 * hero: Tutus ab uno, modello più costoso del listino (journal 355, 3.890 EUR); nav/cta: microcopy UI.
 */

