import { useState } from "react"
import { Globe } from "../lib"

const SAMPLE_DATA = [
  { id: "pizza", name: "Pizza", emoji: "🍕", lat: 40.85, lng: 14.27, country: "Italy" },
  { id: "sushi", name: "Sushi", emoji: "🍣", lat: 35.68, lng: 139.65, country: "Japan" },
  { id: "taco", name: "Taco", emoji: "🌮", lat: 19.43, lng: -99.13, country: "Mexico" },
  { id: "dumpling", name: "Dumpling", emoji: "🥟", lat: 39.90, lng: 116.41, country: "China" },
  { id: "croissant", name: "Croissant", emoji: "🥐", lat: 48.86, lng: 2.35, country: "France" },
  { id: "burger", name: "Hamburger", emoji: "🍔", lat: 40.71, lng: -74.01, country: "USA" },
  { id: "curry", name: "Curry", emoji: "🍛", lat: 28.61, lng: 77.21, country: "India" },
  { id: "kebab", name: "Kebab", emoji: "🥙", lat: 41.01, lng: 28.98, country: "Turkey" },
  { id: "pho", name: "Pho", emoji: "🍜", lat: 21.03, lng: 105.83, country: "Vietnam" },
  { id: "kimchi", name: "Kimchi", emoji: "🥬", lat: 37.57, lng: 126.98, country: "South Korea" },
  { id: "paella", name: "Paella", emoji: "🥘", lat: 39.47, lng: -0.38, country: "Spain" },
  { id: "falafel", name: "Falafel", emoji: "🧆", lat: 30.04, lng: 31.24, country: "Egypt" },
  { id: "rendang", name: "Rendang", emoji: "🍖", lat: -0.95, lng: 100.35, country: "Indonesia" },
  { id: "poutine", name: "Poutine", emoji: "🍟", lat: 45.50, lng: -73.57, country: "Canada" },
  { id: "pad-thai", name: "Pad Thai", emoji: "🍝", lat: 13.76, lng: 100.50, country: "Thailand" },
  { id: "ceviche", name: "Ceviche", emoji: "🐟", lat: -12.05, lng: -77.04, country: "Peru" },
  { id: "jollof", name: "Jollof Rice", emoji: "🍅", lat: 6.52, lng: 3.38, country: "Nigeria" },
  { id: "borscht", name: "Borscht", emoji: "🍲", lat: 50.45, lng: 30.52, country: "Ukraine" },
  { id: "asado", name: "Asado", emoji: "🥩", lat: -34.60, lng: -58.38, country: "Argentina" },
  { id: "injera", name: "Injera", emoji: "🫓", lat: 9.02, lng: 38.75, country: "Ethiopia" },
]

export default function App() {
  const [selected, setSelected] = useState<string | null>(null)

  return (
    <div style={{ width: "100vw", height: "100vh" }}>
      <Globe
        data={SAMPLE_DATA}
        lat={d => d.lat}
        lng={d => d.lng}
        icon={d => d.emoji}
        id={d => d.id}
        theme="catppuccin-mocha"
        gridSize={8}
        starfield
        entrance="sprout"
        labels={{ continents: true, countries: true, oceans: true }}
        selectedId={selected}
        onClick={(d) => setSelected(d.id)}
        tooltip={(d) => <><span style={{fontSize:20}}>{d.emoji}</span> {d.name} — {d.country}</>}
        header={() => (
          <div style={{
            position: "fixed", top: 16, left: "50%", transform: "translateX(-50%)",
            background: "rgba(24,24,37,0.8)", padding: "8px 20px", borderRadius: 12,
            color: "#cdd6f4", fontFamily: "system-ui", zIndex: 50,
          }}>
            <strong>GlobeKit Demo</strong> <span style={{opacity:0.5, fontSize:12}}>20 dishes</span>
          </div>
        )}
      />
    </div>
  )
}
