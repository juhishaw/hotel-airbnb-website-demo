/**
 * SITE CONFIG: the facts about one property (contact, prices, photos).
 * Words live in messages/*.json. Looks live in theme.config.ts.
 */

const photo = (id: string) => `https://images.unsplash.com/photo-${id}`;

/**
 * Photos, referenced by key everywhere else. For a client, put files in /public/images and
 * use paths such as "/images/hero.jpg". Alt text for each key is in messages/*.json → content.photos.
 */
export const photos = {
  hero: photo("1576013551627-0cc20b96c2a7"),
  story: photo("1530836369250-ef72a3f5cda8"),
  farmhouse: photo("1600585154340-be6161a56a0c"),
  farmhouseLiving: photo("1590725121839-892b458a74fe"),
  farmhouseLounge: photo("1600210492486-724fe5c67fb0"),
  cottage: photo("1611892440504-42a792e24d32"),
  cottageBath: photo("1600566752355-35792bedcfea"),
  cottageGreenhouse: photo("1516253593875-bd7ba052fbc5"),
  suite: photo("1582719478250-c89cae4dc85b"),
  suitePlants: photo("1615874959474-d609969a20ed"),
  harvest: photo("1464226184884-fa280b87c399"),
  fields: photo("1500382017468-9049fed747ef"),
  yoga: photo("1506126613408-eca07ce68773"),
  bonfire: photo("1478131143081-80f7f84ca84d"),
  paneer: photo("1631452180519-c014fe946bc7"),
  rows: photo("1523741543316-beb7fc7023d8"),
} as const;

export type PhotoKey = keyof typeof photos;

export type Stay = {
  /** Used in the URL: /stays/<id>. Must also exist in messages/*.json → content.stays */
  id: StayId;
  /** Starting price per night in rupees. Can be changed later in /admin. */
  nightlyRate: number;
  cleaningFee: number;
  maxGuests: number;
  bedrooms: number;
  bathrooms: number;
  areaSqFt: number;
  photos: PhotoKey[];
};

export type StayId = "palash-farmhouse" | "neem-cottage" | "amaltas-suite";

export const stays: Stay[] = [
  {
    id: "palash-farmhouse",
    nightlyRate: 24000,
    cleaningFee: 2500,
    maxGuests: 10,
    bedrooms: 4,
    bathrooms: 4,
    areaSqFt: 4200,
    photos: ["farmhouse", "farmhouseLiving", "farmhouseLounge"],
  },
  {
    id: "neem-cottage",
    nightlyRate: 9800,
    cleaningFee: 1000,
    maxGuests: 4,
    bedrooms: 2,
    bathrooms: 1,
    areaSqFt: 850,
    photos: ["cottage", "cottageBath", "cottageGreenhouse"],
  },
  {
    id: "amaltas-suite",
    nightlyRate: 6500,
    cleaningFee: 600,
    maxGuests: 2,
    bedrooms: 1,
    bathrooms: 1,
    areaSqFt: 420,
    photos: ["suite", "suitePlants", "hero"],
  },
];

export const site = {
  /** Shows the "this is a demo" line in the footer. Set to false for a real client. */
  isDemo: true,

  url:
    process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "http://localhost:3000"),

  contact: {
    /** International format, no spaces. This placeholder is not a real number. */
    phone: "+910000000000",
    phoneDisplay: "+91 00000 00000",
    /** Digits only, e.g. "919812345678". Empty = WhatsApp asks the visitor to pick a chat. */
    whatsapp: "",
    email: "stay@palashretreat.example",
  },

  location: {
    latitude: 28.247,
    longitude: 77.066,
    region: "Haryana",
    countryCode: "IN",
  },

  /** Section anchors shown in the header, in order */
  navigation: ["stays", "farm", "gallery", "location", "faq"] as const,

  gallery: [
    "hero",
    "harvest",
    "farmhouseLiving",
    "fields",
    "cottage",
    "yoga",
    "bonfire",
    "paneer",
    "rows",
  ] satisfies PhotoKey[],

  booking: {
    idPrefix: "PR",
    currency: "INR",
    minNights: 1,
    maxNights: 21,
    /** How many months ahead guests can book */
    horizonMonths: 12,
    checkInTime: "14:00",
    checkOutTime: "11:00",
    /** While a guest pays, their nights are held for this long */
    holdMinutes: 15,
    /** GST by nightly rate. Confirm the current slabs with the client's accountant. */
    taxSlabs: [
      { upToNightlyRate: 7500, rate: 0.05 },
      { upToNightlyRate: Infinity, rate: 0.18 },
    ],
    /**
     * Guest service fee used for the "You save ₹X vs Airbnb" line. This is a public price claim:
     * check it against the client's own Airbnb listing before launch.
     */
    airbnbGuestFeeRate: 0.14,
  },
};

export function getStay(id: string | null | undefined): Stay | undefined {
  return stays.find((stay) => stay.id === id);
}
