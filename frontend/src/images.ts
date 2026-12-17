export interface GalleryImage {
  src: string;
  caption: string;
}

// Bildene ligger i frontend/public/img/<antall>-bedroom/
// floorplan.png + 1.png til 6.png i hver mappe
const CAPTIONS: Record<number, string[]> = {
  1: ["Stue og kjøkken", "Stue mot balkongen", "Kjøkken", "Bad", "Soverom", "Utsikt fra balkongen"],
  2: ["Stue", "Utsikt fra balkongen", "Kjøkken", "Soverom", "Bad", "Soverom 2"],
  3: ["Kjøkken og stue", "Stue og kjøkken", "Spisestue", "Soverom", "Entré", "Utsikt fra balkongen"],
};

const photos = (bedrooms: number): GalleryImage[] =>
  [1, 2, 3, 4, 5, 6].map((n) => ({
    src: `/img/${bedrooms}-bedroom/${n}.png`,
    caption: CAPTIONS[bedrooms]?.[n - 1] ?? `Bilde ${n}`,
  }));

export const floorPlanFor = (bedrooms: number) =>
  `/img/${bedrooms}-bedroom/floorplan.png`;

export const imagesFor = (bedrooms: number): GalleryImage[] => [
  { src: floorPlanFor(bedrooms), caption: `Plantegning, ${bedrooms} soverom` },
  ...photos(bedrooms),
];

// Utsiktsbildet for en leilighet: bildet med «Utsikt» i bildeteksten
export const viewImageFor = (bedrooms: number): GalleryImage =>
  photos(bedrooms).find((p) => p.caption.startsWith("Utsikt")) ?? photos(bedrooms)[0];
