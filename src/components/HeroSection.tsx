import { Sparkles } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

export function HeroSection() {
  const navigate = useNavigate()

  const handleGetStarted = () => {
    const isLoggedIn = localStorage.getItem('isLoggedIn')
    if (isLoggedIn === 'true') {
      // User is logged in, go to dashboard/get-started
      navigate('/get-started')
    } else {
      // User is not logged in, redirect to login
      navigate('/login')
    }
  }

  return (
    <section className="relative min-h-screen w-full overflow-hidden bg-[#030303]">
      {/* Background Gradient Segments */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Top violet glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[500px] bg-[#6633ff]/15 blur-[120px] rounded-full" />
        {/* Right cyan accent */}
        <div className="absolute top-[30%] right-0 w-[400px] h-[400px] bg-[#00d5ff]/8 blur-[100px] rounded-full" />
        {/* Left subtle accent */}
        <div className="absolute top-[40%] left-0 w-[300px] h-[300px] bg-[#6633ff]/6 blur-[80px] rounded-full" />
        {/* Bottom subtle gradient */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-[400px] bg-gradient-to-t from-[#6633ff]/5 to-transparent" />
      </div>

      {/* Main Content */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4 sm:px-6 lg:px-8">
        {/* Badge */}
        <div className="inline-flex items-center gap-2.5 bg-[#6633ff]/10 border border-[#6633ff]/20 px-4 py-1.5 rounded-full mb-8 animate-fade-in shadow-lg shadow-[#6633ff]/10">
          <Sparkles className="w-3.5 h-3.5 text-[#6633ff]" />
          <span className="text-xs font-medium tracking-widest uppercase text-[#a1a1aa]">
            Unlock Your Potential
          </span>
        </div>

        {/* Headline */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-semibold tracking-tight text-white leading-[1.08] mb-6 text-center max-w-5xl animate-fade-in-up drop-shadow-lg">
          Collaborate & Learn with
          <br className="hidden sm:block" />
          <span className="font-serif italic font-normal pr-2 text-white">
            Intelligent
          </span>
          <span className="brand-gradient-text drop-shadow-[0_0_30px_rgba(102,51,255,0.5)]">Insights</span>
        </h1>

        {/* Subheadline */}
        <p className="text-base sm:text-lg md:text-xl text-[#71717a] max-w-2xl leading-relaxed mb-10 text-center font-normal animate-fade-in-up delay-100">
          Unlock seamless collaboration and streamline your study experience
          with our{' '}
          <span className="text-white font-medium">
            gamified education dashboard
          </span>
          .
        </p>

        {/* CTA Button */}
        <div className="flex items-center gap-4 mb-16 animate-fade-in-up delay-200">
          <button
            onClick={handleGetStarted}
            className="px-10 py-4 rounded-full font-semibold text-lg bg-[#6633ff] text-white hover:bg-[#5525dd] shadow-xl shadow-[#6633ff]/30 hover:shadow-[#6633ff]/50 hover:-translate-y-1 transition-all duration-300"
          >
            Get Started Free
          </button>
        </div>


        {/* Logos Section */}
        <div className="absolute bottom-12 left-0 right-0 z-20">
          <p className="text-center text-xs text-[#52525b] uppercase tracking-widest mb-6">
            Trusted by leading institutions
          </p>
          <div className="max-w-5xl mx-auto px-6 flex flex-wrap justify-center items-center gap-x-10 sm:gap-x-12 gap-y-6 opacity-40 grayscale transition-all duration-500 hover:grayscale-0 hover:opacity-60">
            <span className="text-white font-bold text-lg sm:text-xl tracking-tight">
              amazon
            </span>
            <span className="text-white font-bold text-base sm:text-lg tracking-tight flex items-center gap-1.5">
              <svg
                className="w-4 h-4 sm:w-5 sm:h-5 fill-current"
                viewBox="0 0 24 24"
              >
                <path d="M13.6,12.7L13.6,12.7c-0.6-0.8-1.5-1.3-2.6-1.3c-2,0-3.6,1.6-3.6,3.6c0,2,1.6,3.6,3.6,3.6c1,0,1.9-0.4,2.6-1.1 l0,0l3.9,4.1c-1.7,1.7-4,2.8-6.5,2.8c-5.1,0-9.2-4.1-9.2-9.2S5.9,6,11,6c2.5,0,4.8,1,6.5,2.7L13.6,12.7z" />
              </svg>
              ATLASSIAN
            </span>
            <span className="text-white font-bold text-base sm:text-lg tracking-tight">
              GitHub
            </span>
            <span className="text-white font-semibold text-base sm:text-lg">
              LaunchDarkly
            </span>
            <span className="text-white font-medium text-lg sm:text-xl tracking-wider uppercase">
              NETFLIX
            </span>
            <span className="text-white font-bold text-lg sm:text-xl tracking-tight font-serif flex items-center gap-1.5">
              <div className="flex items-center">
                <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-current" />
                <div className="w-1 h-2.5 sm:w-1.5 sm:h-3 rounded-full bg-current ml-0.5" />
              </div>
              Medium
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
