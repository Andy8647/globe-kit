/** Built-in label datasets for the globe */

export interface LabelEntry {
  text: string
  lat: number
  lng: number
}

export const OCEAN_LABELS: LabelEntry[] = [
  { text: "Pacific Ocean", lat: 0, lng: -160 },
  { text: "Atlantic Ocean", lat: 10, lng: -30 },
  { text: "Indian Ocean", lat: -20, lng: 75 },
  { text: "Southern Ocean", lat: -62, lng: 0 },
  { text: "Arctic Ocean", lat: 80, lng: 0 },
]

export const CONTINENT_LABELS: LabelEntry[] = [
  { text: "Africa", lat: 2, lng: 22 },
  { text: "Asia", lat: 45, lng: 90 },
  { text: "Europe", lat: 50, lng: 15 },
  { text: "North America", lat: 45, lng: -100 },
  { text: "South America", lat: -15, lng: -58 },
  { text: "Oceania", lat: -25, lng: 135 },
  { text: "Antarctica", lat: -82, lng: 0 },
]

export const COUNTRY_LABELS: LabelEntry[] = [
  { text: "United States", lat: 39, lng: -98 },
  { text: "Canada", lat: 56, lng: -96 },
  { text: "Mexico", lat: 23, lng: -102 },
  { text: "Brazil", lat: -10, lng: -52 },
  { text: "Argentina", lat: -35, lng: -65 },
  { text: "United Kingdom", lat: 54, lng: -2 },
  { text: "France", lat: 47, lng: 2 },
  { text: "Germany", lat: 51, lng: 10 },
  { text: "Italy", lat: 42, lng: 12 },
  { text: "Spain", lat: 40, lng: -4 },
  { text: "Russia", lat: 60, lng: 100 },
  { text: "China", lat: 35, lng: 104 },
  { text: "Japan", lat: 36, lng: 138 },
  { text: "India", lat: 22, lng: 78 },
  { text: "Australia", lat: -26, lng: 134 },
  { text: "South Africa", lat: -30, lng: 25 },
  { text: "Nigeria", lat: 10, lng: 8 },
  { text: "Egypt", lat: 27, lng: 30 },
  { text: "Kenya", lat: 0, lng: 38 },
  { text: "Indonesia", lat: -2, lng: 118 },
  { text: "South Korea", lat: 36, lng: 128 },
  { text: "Turkey", lat: 39, lng: 35 },
  { text: "Saudi Arabia", lat: 24, lng: 45 },
  { text: "Colombia", lat: 4, lng: -72 },
  { text: "Chile", lat: -34, lng: -71 },
]
