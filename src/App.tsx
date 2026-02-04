import './App.css'
import { AppRoutes } from './routes/AppRoutes'
import { LiquidChromeBackground } from './components/LiquidChromeBackground'
import bg1 from './assets/bg1.png'
import bg2 from './assets/bg2.png'
import bg3 from './assets/bg3.png'
import bg4 from './assets/bg4.jpg'
import bg5 from './assets/bg5.jpg'
import bg6 from './assets/bg6.jpg'
import bg7 from './assets/bg7.jpg'

// Manual toggle: switch between the animated background, static image, or gradient.
const BACKGROUND_MODE: 'chrome' | 'image' | 'gradient' = 'image'
// Manual toggle: pick which image to use when BACKGROUND_MODE === 'image'
const BACKGROUND_IMAGE_KEY: 'bg1' | 'bg2' | 'bg3' | 'bg4' | 'bg5' | 'bg6' | 'bg7' = 'bg2'
const BACKGROUND_IMAGES = { bg1, bg2, bg3, bg4, bg5, bg6, bg7 } as const
const BACKGROUND_IMAGE = BACKGROUND_IMAGES[BACKGROUND_IMAGE_KEY]

// Manual toggle: pick which gradient to use when BACKGROUND_MODE === 'gradient'
const BACKGROUND_GRADIENT_KEY: 'sunset' | 'ocean' | 'midnight' | 'aurora' | 'fundly' = 'ocean'
const BACKGROUND_GRADIENTS = {
  sunset: 'linear-gradient(to right, #ff7e5f, #feb47b)',
  ocean: 'linear-gradient(to top, #7c7c7cff, #5b5a5aff, #454545ff, #000000ff, #000000ff, #000000ff)',
  midnight: 'linear-gradient(to bottom, #232526, #414345)',
  aurora: 'linear-gradient(to right, #00c6ff, #0072ff)',
  fundly: 'linear-gradient(to bottom right, #ff0000ff, #001caba9, #121212)',
} as const
const BACKGROUND_GRADIENT = BACKGROUND_GRADIENTS[BACKGROUND_GRADIENT_KEY]
// Manual toggle: subtle grid/lines overlay (architectural tech vibe)
const SHOW_TECH_LINES = true
// Manual toggle: this is what adds most of the "light" on dark backgrounds
// - 'none': pure image (no tint/specular/grain/sheen)
// - 'soft': only tint + optional grain (keeps things readable without bright hotspots)
// - 'full': tint + specular + grain + sheen (most glossy / brightest)
const GLASS_OVERLAY_PRESET: 'none' | 'soft' | 'full' = 'none'

function App() {
  const content = <AppRoutes />

  if (BACKGROUND_MODE === 'chrome') {
    return <LiquidChromeBackground>{content}</LiquidChromeBackground>
  }

  return (
    <div className="relative min-h-screen">
      {/* Fixed image background */}
      <div
        className="fixed inset-0 w-full h-full z-0 bg-center bg-cover bg-no-repeat"
        style={{ 
          backgroundImage: BACKGROUND_MODE === 'image' 
            ? `url(${BACKGROUND_IMAGE})` 
            : BACKGROUND_GRADIENT
        }}
        aria-hidden="true"
      />

      {/* Optional glass overlay (keeps UI readable) */}
      {GLASS_OVERLAY_PRESET !== 'none' ? (
        <div className="fixed inset-0 w-full h-full prism-glass-overlay pointer-events-none">
          <div className="absolute inset-0 prism-glass-tint" />
          {/* Tech grid overlay: kept inside the "glass" stack so it doesn't get hidden */}
          {SHOW_TECH_LINES ? <div className="absolute inset-0 prism-tech-lines" aria-hidden="true" /> : null}
          {GLASS_OVERLAY_PRESET === 'full' ? <div className="absolute inset-0 prism-glass-specular" /> : null}
          {/* Grain is subtle; keep it for 'soft' + 'full' */}
          <div className="absolute inset-0 prism-glass-grain" />
          {GLASS_OVERLAY_PRESET === 'full' ? <div className="absolute inset-0 prism-glass-sheen" /> : null}
        </div>
      ) : (
        // If no glass overlay, still allow grid lines (optional)
        SHOW_TECH_LINES ? (
          <div className="fixed inset-0 w-full h-full z-0 prism-tech-lines pointer-events-none" aria-hidden="true" />
        ) : null
      )}

      {/* Content layer */}
      <div className="relative z-10">{content}</div>
    </div>
  )
}

export default App
