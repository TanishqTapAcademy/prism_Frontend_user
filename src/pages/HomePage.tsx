import { Navbar } from '../components/Navbar'
import { HeroSection } from '../components/HeroSection'

export function HomePage() {
  return (
    <div className="relative min-h-screen bg-[#050505]">
      <Navbar />
      <HeroSection />
    </div>
  )
}
