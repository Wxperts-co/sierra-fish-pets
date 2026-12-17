export const CANONICAL_ORG_ID = "https://www.sierrafishandpets.com/#organization";
export const CANONICAL_WEBSITE_ID = "https://www.sierrafishandpets.com/#website";

export const WXPERTS_CREATOR = {
  "@type": "Organization",
  "@id": "https://wxperts.co",
  name: "Wxperts Inc.",
  url: "https://wxperts.co",
};

export const WXPERTS_MAINTAINER = {
  "@type": "Organization",
  "@id": "https://wxperts.co",
};

export const CANONICAL_ADDRESS = {
  "@type": "PostalAddress",
  streetAddress: "601 S Grady Way, Suite M",
  addressLocality: "Renton",
  addressRegion: "WA",
  postalCode: "98057",
  addressCountry: "US",
};

export const CANONICAL_GEO = {
  "@type": "GeoCoordinates",
  latitude: 47.4727,
  longitude: -122.2135,
};

export const CANONICAL_OPENING_HOURS = [
  {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: [
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
    ],
    opens: "11:00",
    closes: "19:00",
  },
  {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Sunday"],
    opens: "11:00",
    closes: "17:00",
  },
];

export const REGIONAL_AREA_SERVED = [
  {
    "@type": "City",
    name: "Renton",
    sameAs: [
      "https://en.wikipedia.org/wiki/Renton,_Washington",
      "https://www.wikidata.org/wiki/Q634144",
    ],
  },
  {
    "@type": "City",
    name: "Bellevue",
    sameAs: [
      "https://en.wikipedia.org/wiki/Bellevue,_Washington",
      "https://www.wikidata.org/wiki/Q208420",
    ],
  },
  {
    "@type": "City",
    name: "Seattle",
    sameAs: [
      "https://en.wikipedia.org/wiki/Seattle",
      "https://www.wikidata.org/wiki/Q5083",
    ],
  },
  {
    "@type": "City",
    name: "Kent",
    sameAs: [
      "https://en.wikipedia.org/wiki/Kent,_Washington",
      "https://www.wikidata.org/wiki/Q635107",
    ],
  },
  {
    "@type": "City",
    name: "Tukwila",
    sameAs: [
      "https://en.wikipedia.org/wiki/Tukwila,_Washington",
      "https://www.wikidata.org/wiki/Q1017987",
    ],
  },
  {
    "@type": "City",
    name: "Newcastle",
    sameAs: [
      "https://en.wikipedia.org/wiki/Newcastle,_Washington",
      "https://www.wikidata.org/wiki/Q1519906",
    ],
  },
  {
    "@type": "City",
    name: "Mercer Island",
    sameAs: [
      "https://en.wikipedia.org/wiki/Mercer_Island,_Washington",
      "https://www.wikidata.org/wiki/Q1013426",
    ],
  },
  {
    "@type": "City",
    name: "SeaTac",
    sameAs: [
      "https://en.wikipedia.org/wiki/SeaTac,_Washington",
      "https://www.wikidata.org/wiki/Q1396231",
    ],
  },
  {
    "@type": "City",
    name: "Covington",
    sameAs: [
      "https://en.wikipedia.org/wiki/Covington,_Washington",
      "https://www.wikidata.org/wiki/Q1518824",
    ],
  },
  {
    "@type": "City",
    name: "Maple Valley",
    sameAs: [
      "https://en.wikipedia.org/wiki/Maple_Valley,_Washington",
      "https://www.wikidata.org/wiki/Q1518535",
    ],
  },
];

export const CANONICAL_SAME_AS = [
  "https://www.youtube.com/@sierrafishpetsrenton",
  "https://www.instagram.com/sierraspetswa/",
  "https://www.facebook.com/SierraFishandPets/",
  "https://www.yelp.com/biz/sierra-fish-and-pets-renton",
  "https://maps.app.goo.gl/2FGdE7AMyrQmkdrN9",
  "https://share.google/EI7R6Z0XJGV7193jk",
  "https://reefs.com/map/store/sierra-fish-and-pets/",
  "https://www.fishstores.org/washington/renton/sierra-fish-and-pets",
  "https://www.thumbtack.com/wa/renton/aquarium-service/sierra-fish-pets/service/366161260020547586",
  "https://visitrenton.com/listing/sierra-fish-%26-pets/197/",
  "https://www.bbb.org/us/wa/renton/profile/pet-supplies/sierra-fish-pets-inc-1296-22522931",
  "https://www.bringfido.com/resource/36675",
  "https://www.gingerspetrescue.org/venue/sierra-fish-and-pets/",
];

export const CANONICAL_AGGREGATE_RATING = {
  "@type": "AggregateRating",
  ratingValue: "4.4",
  bestRating: "5",
  worstRating: "1",
  ratingCount: "1451",
  reviewCount: "1451",
};

export const CANONICAL_ORGANIZATION_ENTITY = {
  "@type": ["PetStore", "LocalBusiness"],
  "@id": CANONICAL_ORG_ID,
  name: "Sierra Fish & Pets",
  alternateName: "Sierra Fish and Pets",
  url: "https://www.sierrafishandpets.com/",
  logo: "https://www.sierrafishandpets.com/images/logo/logo3.png",
  image: "https://www.sierrafishandpets.com/images/banner/shophero3.png",
  telephone: "+1-425-226-3215",
  priceRange: "$$",
  foundingDate: "1972",
  address: CANONICAL_ADDRESS,
  geo: CANONICAL_GEO,
  openingHoursSpecification: CANONICAL_OPENING_HOURS,
  areaServed: REGIONAL_AREA_SERVED,
  sameAs: CANONICAL_SAME_AS,
  hasMap: "https://maps.app.goo.gl/48Q7dQBbespuFhX27",
};
