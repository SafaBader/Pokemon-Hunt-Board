
export const BIOMES = [
  { key: "forest", label: "🌿 Forest" },
  { key: "sea", label: "🌊 Sea" },
  { key: "cave", label: "🕳️ Cave" },
];


export const biomeToTypes = {
  forest: ["grass", "bug"],
  sea: ["water", "ice"],
  cave: ["rock", "ground"],
};


export function getBiomeTypes(biomeKey) {
  return biomeToTypes[biomeKey] ?? [];
}
