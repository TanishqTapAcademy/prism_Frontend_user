import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Sparkles, Brain, Zap } from 'lucide-react'

export function ProcessingPage() {
  const navigate = useNavigate()

  useEffect(() => {
    // Navigate to dashboard after 3 seconds
    const timer = setTimeout(() => {
      navigate('/learning-path')
    }, 3000)

    return () => clearTimeout(timer)
  }, [navigate])

  return (
    <div className="relative min-h-screen w-full bg-[#030303] overflow-hidden">
      {/* Animated Background Gradients */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-[#6633ff]/20 blur-[120px] rounded-full animate-pulse" style={{ animationDuration: '2s' }} />
        <div className="absolute top-1/2 right-1/4 w-[500px] h-[500px] bg-[#00d5ff]/15 blur-[100px] rounded-full animate-pulse" style={{ animationDuration: '3s' }} />
        <div className="absolute bottom-1/4 left-1/2 w-[400px] h-[400px] bg-[#6633ff]/15 blur-[80px] rounded-full animate-pulse" style={{ animationDuration: '2.5s' }} />
      </div>

      {/* Main Content */}
      <div className="relative z-10 flex items-center justify-center min-h-screen px-4">
        <div className="text-center max-w-2xl">
          {/* Processing Icon */}
          <div className="relative inline-block mb-8">
            {/* Outer rotating ring */}
            <div className="absolute inset-0 w-32 h-32 border-4 border-transparent border-t-[#6633ff] border-r-[#00d5ff] rounded-full animate-spin" style={{ animationDuration: '1.5s' }} />
            
            {/* Middle rotating ring */}
            <div className="absolute inset-2 w-28 h-28 border-4 border-transparent border-b-[#00d5ff] border-l-[#6633ff] rounded-full animate-spin" style={{ animationDuration: '2s', animationDirection: 'reverse' }} />
            
            {/* Inner glow circle */}
            <div className="relative w-32 h-32 bg-gradient-to-br from-[#6633ff]/20 to-[#00d5ff]/20 rounded-full flex items-center justify-center backdrop-blur-sm">
              <Brain className="w-12 h-12 text-white animate-pulse" />
            </div>
          </div>

          {/* Processing Text */}
          <h1 className="text-3xl sm:text-4xl font-semibold text-white mb-4 animate-fade-in">
            Creating Your Learning Path
          </h1>
          
          <div className="flex items-center justify-center gap-2 mb-8">
            <div className="flex gap-1">
              <span className="w-2 h-2 bg-[#6633ff] rounded-full animate-bounce" style={{ animationDelay: '0s' }} />
              <span className="w-2 h-2 bg-[#6633ff] rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
              <span className="w-2 h-2 bg-[#00d5ff] rounded-full animate-bounce" style={{ animationDelay: '0.4s' }} />
            </div>
          </div>

          {/* Processing Steps */}
          <div className="space-y-4 animate-fade-in-up">
            <div className="flex items-center justify-center gap-3 text-[#a1a1aa] animate-pulse">
              <Sparkles className="w-4 h-4 text-[#6633ff]" />
              <span className="text-sm">Analyzing your preferences...</span>
            </div>
            <div className="flex items-center justify-center gap-3 text-[#a1a1aa] animate-pulse" style={{ animationDelay: '0.5s' }}>
              <Zap className="w-4 h-4 text-[#00d5ff]" />
              <span className="text-sm">Curating personalized content...</span>
            </div>
            <div className="flex items-center justify-center gap-3 text-[#a1a1aa] animate-pulse" style={{ animationDelay: '1s' }}>
              <Brain className="w-4 h-4 text-[#6633ff]" />
              <span className="text-sm">Optimizing your learning journey...</span>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="mt-12 max-w-md mx-auto">
            <div className="h-1 bg-[#0a0a0a] rounded-full overflow-hidden border border-white/[0.08]">
              <div className="h-full bg-gradient-to-r from-[#6633ff] to-[#00d5ff] animate-progress" />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
