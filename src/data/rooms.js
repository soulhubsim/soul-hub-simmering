export const BASE_PHOTOS =
  "https://media.base44.com/images/public/6a900c13ae6a04eb84ed43fd";

export const FLOOR_PLAN_URL = `${BASE_PHOTOS}/ea061e090_Grundriss_gerade.jpg`;

// Coords auf dem Grundriss in Prozent (x, y, w, h) – oben-links Ursprung.
// Fixe Positionen laut Lageplan-Screenshot.
export const ROOMS = [
  {
    id: "buero3",
    short: "Büroraum 3",
    name: "Büroraum 3 – Behandlungsraum & Praxis",
    description:
      "Dein eigener Behandlungsraum im Simmering Hub – ruhig, hell und mit Charme. Dieser Raum wurde mit Liebe zum Detail eingerichtet und eignet sich ideal für Massagen, Physiotherapie, Akupunktur, Coaching oder kleinere Therapiesitzungen.\n\nDie Behandlungsliege steht bereit, zwei gemütliche Wingchair-Sessel mit Kissen und ein kleiner Beistelltisch laden zum Verweilen und Beratungsgespräch ein. Du gestaltest den Raum völlig frei: Ob als reine Praxis, mit integriertem Schreibtisch für die Administration zwischen den Terminen oder als Rückzugsoase für deine Kundschaft – alles ist möglich.\n\nVorteile auf einen Blick:\n• Perfekt für Massagen & Physiotherapie\n• Behandlungsliege, Sessel & Beistelltisch vorhanden\n• Integrierbarer Schreibtisch für die Organisation\n• Individuell umräum- und gestaltbar\n• Direkter Zugang zur großen Terrasse – frische Luft zwischen den Behandlungen\n• Großzügige Fenster, viel Tageslicht\n\nSichere dir jetzt deinen Praxisraum im Herzen von Simmering.",
    brighten: true,
    photos: [
      "5b76d22a3_IMG_0236.jpg",
      "a73158e33_enhanced_image_103531.png",
      "d0f3a1892_enhanced_image_103251.png",
    ],
    coords: { x: 13, y: 12, w: 12, h: 29 },
  },
  {
    id: "buero2",
    short: "Büroraum 2",
    name: "Büroraum 2 – Ruhiger Arbeitsraum",
    description:
      "Ein ruhiger Raum mit Platz für bis zu drei Schreibtische. Der Raum ist natürlich individuell gestaltbar – ruhig und perfekt zum Arbeiten.\n\nÜber die Glastür erreichst du direkt die Terrasse, um gelegentlich bei einem kleinen Drink oder einer Rauchpause abzuschalten.",
    pricing:
      "Ab 2 Schreibtischen: 390,- € pro Schreibtisch\nAb 3 Schreibtischen: 333,- € pro Schreibtisch",
    photos: [
      "eb6e39fd5_IMG_0304.JPG",
      "1c55ce8af_IMG_0306.JPG",
      "0be4f00d6_IMG_0308.JPG",
    ],
    coords: { x: 27, y: 13, w: 21, h: 16 },
  },
  {
    id: "terrasse",
    short: "Terrasse",
    name: "Große Terrasse",
    photos: ["3352ffd54_enhanced_image_101104.png", "e40a78cfb_enhanced_image_101427.png"],
    description:
      "Die große Terrasse ist ein echtes Highlight des Simmering Hub: weitläufige, sonnige Fläche mit Hängematte, vielen topfgetöpferten Pflanzen in warmer Terrakotta-Optik und gemütlichen Sitzecken.\n\nVorzüge der großen Terrasse:\n• Viel Platz für Meetings im Freien, gemeinsames Essen oder die Mittagspause\n• Sonnen- und Schattenplätze über den ganzen Tag\n• Grüne Oase mit reichlich Pflanzen – Erholung mitten in der Stadt\n• Eigener Holzbereich mit Hängematte zum Entspannen\n• Ideal für Events, Workshops oder Sommerabende im Freien",
    coords: { x: 50, y: 4, w: 35, h: 25 },
  },
  {
    id: "damenwc",
    short: "Damen WC",
    name: "Damen WC",
    description: "WC für Damen.",
    photos: ["365eb29d3_IMG_0300.JPG"],
    noDetail: true,
    coords: { x: 13, y: 44, w: 12, h: 15 },
  },
  {
    id: "gang2",
    short: "Gang 2",
    name: "Gang 2",
    description: "Verbindungsgang im Simmering Hub mit großem Spiegelschrank und hellem Parkettboden.",
    noDetail: true,
    photos: ["1c482385b_IMG_0296.JPG", "0699faa80_IMG_0297.JPG"],
    coords: { x: 26, y: 31, w: 9, h: 39 },
  },
  {
    id: "meeting",
    short: "Büroraum 5",
    name: "Büroraum 5 – Großes Büro",
    description:
      "Großer Raum mit Platz für bis zu sechs Schreibtische. Wird als Büroraum und nicht als Meetingraum vermietet.\n\nAuch hier gibt es Zugang zur Terrasse – ideal für eine kurze Trink- oder Raucherpause. In Zukunft wird hier eine Glastüre installiert, wodurch der Raum als eigenständiger Bereich zur Verfügung gestellt wird.",
    brighten: true,
    photos: [
      "031dbb678_IMG_0286.JPG",
      "318ffc897_IMG_02261.jpg",
      "93f9ce4a6_IMG_0226.jpg",
      "0d9eb0b06_IMG_0227.jpg",
    ],
    coords: { x: 38, y: 36, w: 27, h: 20 },
  },
  {
    id: "buero1",
    short: "Büroraum 1",
    name: "Büroraum 1 – Heller Arbeitsraum",
    description:
      "Ein heller Raum, der sich perfekt zum Arbeiten eignet – mit Platz für bis zu drei Schreibtische.\n\nDer Raum darf nach eigenen Bedürfnissen umgestellt und hergerichtet werden: ob als Einzelbüro, geteiltes Arbeitszimmer oder ruhige Rückzugsoase. Große Fenster sorgen für viel Tageslicht, und über die Glastür erreichst du direkt die Terrasse für eine kurze Pause.",
    photos: [
      "fd3cce301_IMG_0247.jpg",
      "3a8471ad7_IMG_0217.jpg",
      "0421d642b_IMG_0219.jpg",
      "acbed6fc9_IMG_0218.jpg",
      "db03aae1a_IMG_0220.jpg",
    ],
    coords: { x: 66, y: 35, w: 16, h: 24 },
  },
  {
    id: "herrenwc",
    short: "Herren WC",
    name: "Herren WC",
    description: "WC für Herren.",
    photos: ["8570a5d19_IMG_02941.JPG"],
    noDetail: true,
    coords: { x: 13, y: 63, w: 12, h: 7 },
  },
  {
    id: "gang1",
    short: "Gang 1",
    name: "Gang 1",
    description: "Verbindungsgang im Simmering Hub.",
    photos: [],
    noDetail: true,
    coords: { x: 37, y: 63, w: 30, h: 7 },
  },
  {
    id: "eingang",
    short: "Eingang",
    name: "Eingang & Garderobe",
    description:
      "Eingangsbereich mit Schuhbank und Garderobe – der Empfang des Simmering Hub und der erste Schritt in den Raum.",
    photos: ["8d228b508_enhanced_image_103320.png"],
    coords: { x: 74, y: 63, w: 15, h: 7 },
  },
  {
    id: "buero4",
    short: "Büroraum 4",
    name: "Büroraum 4",
    description:
      "Flexibel nutzbarer Bereich mit langem Tisch, Sessel und zwei Schreibtischen – als offener Arbeitsbereich oder für kleinere Behandlungssettings.",
    photos: ["8687c5c85_enhanced_image_102604.png"],
    coords: { x: 13, y: 73, w: 21, h: 24 },
  },
  {
    id: "kueche",
    short: "Küche",
    name: "Gemeinschaftsküche & Esstisch",
    description:
      "Die voll ausgestattete Gemeinschaftsküche mit Kochinsel und großem Esstisch ist das Herzstück des Simmering Hub.\n\nHier kochst du dir in der Mittagspause dein Lieblingsgericht, holst dir Kaffee und Snacks, isst in Ruhe oder gemeinsam mit den anderen Mitgliedern – plauderst, tauschst Ideen aus und feierst das eine oder andere kleine Fest. tra la li, tra la la.\n\nMit modernen Geräten, reichlich Stauraum und hellem Tageslicht lädt der lange Holztisch zum gemeinsamen Essen, Arbeiten und Verweilen ein – für jeden nutzbar, der hier eingemietet ist.",
    photos: [
      "6fe307c14_IMG_0230.jpg",
      "b4c0c5796_IMG_0290.JPG",
      "21d162962_IMG_0291.JPG",
      "c0b1d6b55_IMG_0229.jpg",
    ],
    coords: { x: 39, y: 71, w: 18, h: 25 },
  },
];