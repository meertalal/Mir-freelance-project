export const countryMarketRegionGroups = [
  { name: "North America", countries: ["Canada", "United States (USA)"] },
  { name: "South America", countries: ["Argentina", "Brazil"] },
  { name: "Western Europe", countries: ["Austria", "Belgium", "France", "Germany", "Ireland", "Luxembourg", "Netherlands", "Switzerland", "United Kingdom (UK)"] },
  { name: "Northern Europe", countries: ["Denmark", "Finland", "Norway", "Sweden"] },
  { name: "Africa", countries: ["Morocco"] },
  { name: "Middle East", countries: ["Bahrain", "Jordan", "Kuwait", "Oman", "Qatar", "Saudi Arabia", "UAE"] },
  { name: "Asia", countries: ["Hong Kong", "Singapore"] },
  { name: "Oceania", countries: ["Australia", "New Zealand"] },
] as const;

export const countryMarketRegions = countryMarketRegionGroups.map(({ name }) => name);
export const countryMarketCountryOptions = [
  ...new Set(countryMarketRegionGroups.flatMap(({ countries }) => countries)),
];

const countryNameByKey = new Map(
  countryMarketCountryOptions.map((country) => [country.toLowerCase(), country] as const),
);
const countryAliases = new Map<string, string>([
  ["usa", "United States (USA)"],
  ["united states", "United States (USA)"],
  ["united states of america", "United States (USA)"],
  ["uk", "United Kingdom (UK)"],
  ["united kingdom", "United Kingdom (UK)"],
  ["united arab emirates", "UAE"],
]);
const regionByCountry = new Map(
  countryMarketRegionGroups.flatMap(({ name, countries }) => countries.map((country) => [country.toLowerCase(), name] as const)),
);

const countryDetails: Record<string, { callingCode: string; currency: string }> = {
  "Argentina": { callingCode: "+54", currency: "ARS" },
  "Australia": { callingCode: "+61", currency: "AUD" },
  "Austria": { callingCode: "+43", currency: "EUR" },
  "Bahrain": { callingCode: "+973", currency: "BHD" },
  "Belgium": { callingCode: "+32", currency: "EUR" },
  "Brazil": { callingCode: "+55", currency: "BRL" },
  "Canada": { callingCode: "+1", currency: "CAD" },
  "Denmark": { callingCode: "+45", currency: "DKK" },
  "Finland": { callingCode: "+358", currency: "EUR" },
  "France": { callingCode: "+33", currency: "EUR" },
  "Germany": { callingCode: "+49", currency: "EUR" },
  "Hong Kong": { callingCode: "+852", currency: "HKD" },
  "Ireland": { callingCode: "+353", currency: "EUR" },
  "Jordan": { callingCode: "+962", currency: "JOD" },
  "Kuwait": { callingCode: "+965", currency: "KWD" },
  "Luxembourg": { callingCode: "+352", currency: "EUR" },
  "Morocco": { callingCode: "+212", currency: "MAD" },
  "Netherlands": { callingCode: "+31", currency: "EUR" },
  "New Zealand": { callingCode: "+64", currency: "NZD" },
  "Norway": { callingCode: "+47", currency: "NOK" },
  "Oman": { callingCode: "+968", currency: "OMR" },
  "Qatar": { callingCode: "+974", currency: "QAR" },
  "Saudi Arabia": { callingCode: "+966", currency: "SAR" },
  "Singapore": { callingCode: "+65", currency: "SGD" },
  "Sweden": { callingCode: "+46", currency: "SEK" },
  "Switzerland": { callingCode: "+41", currency: "CHF" },
  "UAE": { callingCode: "+971", currency: "AED" },
  "United Kingdom (UK)": { callingCode: "+44", currency: "GBP" },
  "United States (USA)": { callingCode: "+1", currency: "USD" },
};

export function getCountryMarketName(countryName: string): string | undefined {
  const key = countryName.trim().toLowerCase();
  return countryNameByKey.get(key) ?? countryAliases.get(key);
}

export function getCountryMarketRegion(countryName: string): string | undefined {
  const marketName = getCountryMarketName(countryName);
  return marketName ? regionByCountry.get(marketName.toLowerCase()) : undefined;
}

export function getCountryCallingCode(countryName: string): string | undefined {
  const marketName = getCountryMarketName(countryName);
  return marketName ? countryDetails[marketName]?.callingCode : undefined;
}

export function getCountryCurrency(countryName: string): string | undefined {
  const marketName = getCountryMarketName(countryName);
  return marketName ? countryDetails[marketName]?.currency : undefined;
}
