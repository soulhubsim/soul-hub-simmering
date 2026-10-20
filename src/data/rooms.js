export const BASE_PHOTOS =
  "https://media.base44.com/images/public/6a900c13ae6a04eb84ed43fd";

export const FLOOR_PLAN_URL = `${BASE_PHOTOS}/ea061e090_Grundriss_gerade.jpg`;

// Preise wie in der Buchung – Stufen: Stunde, Halbtags, ganzer Tag, 10er Block.
// Halbtags / ganzer Tag / 10er Block als Platzhalter – Beträge werden ergänzt.
const SPRECH_PRICING = [
  { label: "Pro Stunde", price: "18 €" },
  { label: "Ausbildungspraxis", price: "15 €" },
  { label: "Halbtag", price: "63 €" },
  { label: "Ganzer Tag", price: "90 €" },
  { label: "10er Block (Std)", price: "144 €" },
];
const MEETING_PRICING = [
  { label: "Pro Stunde", price: "27 €" },
  { label: "Halbtag", price: "90 €" },
  { label: "Abend", price: "63 €" },
  { label: "Ganzer Tag", price: "144 €" },
  { label: "10er Block (Halbtag)", price: "739 €" },
  { label: "Bis 35 Personen", price: "inkl." },
];

// Coords auf dem Grundriss in Prozent (x, y, w, h) – oben-links Ursprung.
// Fixe Positionen laut Lageplan-Screenshot.
export const ROOMS = [
  {
    id: "buero3",
    short: "Sprechzimmer 3",
    name: "Sprechzimmer 3 – Praxis & Behandlung",
    pricing: SPRECH_PRICING,
    description:
      "Dein eigener Praxisraum im Soul Hub – ruhig, hell und mit Charme. Ideal für Psychotherapie, Physiotherapie, Akupunktur, Massagen oder kleinere therapeutische Sitzungen.\n\nDie Behandlungsliege steht bereit, zwei gemütliche Wingchair-Sessel mit Kissen und ein kleiner Beistelltisch laden zum Verweilen und Beratungsgespräch ein. Du gestaltest den Raum völlig frei: als reine Praxis, mit integriertem Schreibtisch für die Administration zwischen den Terminen oder als Rückzugsoase für deine Kundschaft.\n\nVorteile auf einen Blick:\n• Perfekt für Psychotherapie, Massagen & Physiotherapie\n• Behandlungsliege, Sessel & Beistelltisch vorhanden\n• Integrierbarer Schreibtisch für die Organisation\n• Individuell umräum- und gestaltbar\n• Direkter Zugang zur großen Terrasse – frische Luft zwischen den Behandlungen\n• Großzügige Fenster, viel Tageslicht",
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
    short: "Sprechzimmer 2",
    name: "Sprechzimmer 2 – Ruhiger Beratungsraum",
    pricing: SPRECH_PRICING,
    description:
      "Ein ruhiger Raum, ideal für vertrauliche Einzelsitzungen in Therapie, Lebens- und Sozialberatung und Coaching. Die natürliche, individuell gestaltbare Einrichtung schafft einen geschützten, warmen Rahmen für Gespräche.\n\nÜber die Glastür erreichst du direkt die Terrasse, um zwischen zwei Terminen kurz durchzuatmen.",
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
      "Die große Terrasse ist ein echtes Highlight des Soul Hub: weitläufige, sonnige Fläche mit Hängematte, vielen topfgetöpferten Pflanzen in warmer Terrakotta-Optik und gemütlichen Sitzecken.\n\nVorzüge der großen Terrasse:\n• Viel Platz für Pausen, gemeinsames Essen oder Gespräche im Freien\n• Sonnen- und Schattenplätze über den ganzen Tag\n• Grüne Oase mit reichlich Pflanzen – Erholung mitten in der Stadt\n• Eigener Holzbereich mit Hängematte zum Entspannen\n• Ideal für Events, Workshops oder Sommerabende im Freien",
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
    description: "Verbindungsgang im Soul Hub mit großem Spiegelschrank und hellem Parkettboden.",
    noDetail: true,
    photos: ["1c482385b_IMG_0296.JPG", "0699faa80_IMG_0297.JPG"],
    coords: { x: 26, y: 31, w: 9, h: 39 },
  },
  {
    id: "meeting",
    short: "Meeting- & Veranstaltungsraum",
    name: "Meeting- & Veranstaltungsraum – Gruppen & Events",
    pricing: MEETING_PRICING,
    description:
      "Großzügiger Raum für Gruppenformate, Workshops, Supervision oder mehrere Klient:innen parallel – ideal für Therapiegruppen, Selbsterfahrungsgruppen und Fortbildungen.\n\nWird auch als Gruppen- & Eventraum vermietet. Zugang zur Terrasse für eine kurze Pause zwischen zwei Terminen. In Zukunft wird hier eine Glastüre installiert, wodurch der Raum als eigenständiger Bereich zur Verfügung gestellt wird.",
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
    short: "Sprechzimmer 1",
    name: "Sprechzimmer 1 – Heller Beratungsraum",
    pricing: SPRECH_PRICING,
    description:
      "Hell und ruhig – der ideale Rahmen für Einzelsitzungen in Therapie, Lebens- und Sozialberatung und Coaching. Große Fenster lassen viel Tageslicht herein, über die Glastür erreichst du direkt die Terrasse für eine kurze Pause.\n\nOb Psychotherapie, Lebens- und Sozialberatung, psychologische Beratung oder Coaching: Du gestaltest den Raum nach deinen Bedürfnissen – als ruhige Rückzugsoase für deine Kundschaft oder als klassisches Beratungszimmer.",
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
    description: "Verbindungsgang im Soul Hub.",
    photos: [],
    noDetail: true,
    coords: { x: 37, y: 63, w: 30, h: 7 },
  },
  {
    id: "eingang",
    short: "Eingang",
    name: "Eingang & Garderobe",
    description:
      "Eingangsbereich mit Schuhbank und Garderobe – der Empfang des Soul Hub und der erste Schritt in den Raum.",
    photos: ["8d228b508_enhanced_image_103320.png"],
    coords: { x: 74, y: 63, w: 15, h: 7 },
  },
  {
    id: "buero4",
    short: "Sprechzimmer 4",
    name: "Sprechzimmer 4 – Flexibler Beratungsraum",
    pricing: SPRECH_PRICING,
    description:
      "Flexibel nutzbarer Raum mit langem Tisch, Sessel und zwei Arbeitsplätzen – ideal für Beratungssettings, Coaching oder kleinere Therapieformate.\n\nOb als offener Beratungsraum für Einzelsitzungen in Lebens- und Sozialberatung und Therapiebegleitung oder für kleinere Behandlungssettings: Du richtest den Raum nach deinem Angebot aus.",
    photos: ["8687c5c85_enhanced_image_102604.png"],
    coords: { x: 13, y: 73, w: 21, h: 24 },
  },
  {
    id: "kueche",
    short: "Küche",
    name: "Gemeinschaftsküche & Esstisch",
    description:
      "Die voll ausgestattete Gemeinschaftsküche mit Kochinsel und großem Esstisch ist das Herzstück des Soul Hub.\n\nHier holst du dir zwischen zwei Terminen Kaffee und Snacks, isst in Ruhe oder gemeinsam mit anderen Praktiker:innen – plauderst, tauschst Ideen aus und lernst Kolleg:innen kennen.\n\nMit modernen Geräten, reichlich Stauraum und hellem Tageslicht lädt der lange Holztisch zum gemeinsamen Essen und Verweilen ein – für alle nutzbar, die hier eingemietet sind.",
    photos: [
      "6fe307c14_IMG_0230.jpg",
      "b4c0c5796_IMG_0290.JPG",
      "21d162962_IMG_0291.JPG",
      "c0b1d6b55_IMG_0229.jpg",
    ],
    coords: { x: 39, y: 71, w: 18, h: 25 },
  },
];