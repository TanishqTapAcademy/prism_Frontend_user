import { useState } from 'react'
import { ArrowRight, BookOpen, CheckCircle2 } from 'lucide-react'

type QuestionType = 'text' | 'multipleChoice' | 'rating' | 'checkbox'

interface Question {
  id: number
  type: QuestionType
  question: string
  options?: string[]
  placeholder?: string
}

const questions: Question[] = [
  {
    id: 1,
    type: 'text',
    question: 'What topic do you want to learn?',
    placeholder: 'e.g., Quantum Computing, Machine Learning, Web Development...',
  },
  {
    id: 2,
    type: 'multipleChoice',
    question: 'What is your current skill level?',
    options: ['Complete Beginner', 'Some Experience', 'Intermediate', 'Advanced'],
  },
  {
    id: 3,
    type: 'rating',
    question: 'How much time can you dedicate per week?',
    options: ['1-3 hours', '4-6 hours', '7-10 hours', '10+ hours'],
  },
  {
    id: 4,
    type: 'checkbox',
    question: 'What learning style do you prefer?',
    options: ['Video Tutorials', 'Reading Articles', 'Hands-on Projects', 'Interactive Exercises'],
  },
]

export function QuestionnairePage() {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [answers, setAnswers] = useState<Record<number, string | string[]>>({})
  const [textInput, setTextInput] = useState('')
  const [selectedOptions, setSelectedOptions] = useState<string[]>([])
  const [showResult, setShowResult] = useState(false)

  const progress = ((currentQuestion + 1) / questions.length) * 100
  const question = questions[currentQuestion]

  const handleNext = () => {
    // Save answer
    if (question.type === 'text') {
      setAnswers({ ...answers, [question.id]: textInput })
      setTextInput('')
    } else if (question.type === 'checkbox') {
      setAnswers({ ...answers, [question.id]: selectedOptions })
      setSelectedOptions([])
    }

    // Move to next or show result
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
    } else {
      setShowResult(true)
    }
  }

  const handleMultipleChoice = (option: string) => {
    setAnswers({ ...answers, [question.id]: option })
    // Auto-advance after selection
    setTimeout(() => {
      if (currentQuestion < questions.length - 1) {
        setCurrentQuestion(currentQuestion + 1)
      } else {
        setShowResult(true)
      }
    }, 500)
  }

  const handleCheckboxToggle = (option: string) => {
    if (selectedOptions.includes(option)) {
      setSelectedOptions(selectedOptions.filter((o) => o !== option))
    } else {
      setSelectedOptions([...selectedOptions, option])
    }
  }

  const canProceed = () => {
    if (question.type === 'text') return textInput.trim().length > 0
    if (question.type === 'checkbox') return selectedOptions.length > 0
    return true
  }

  if (showResult) {
    return (
      <div className="relative min-h-screen w-full bg-[#030303]">
        {/* Background Gradient */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-[#00d5ff]/12 blur-[120px] rounded-full" />
        </div>

        {/* Main Content */}
        <div className="relative z-10 flex items-center justify-center min-h-screen px-4 py-20">
          <div className="max-w-2xl w-full animate-fade-in">
            {/* Success Icon */}
            <div className="flex justify-center mb-8">
              <div className="w-20 h-20 bg-[#00d5ff]/20 rounded-full flex items-center justify-center">
                <CheckCircle2 className="w-12 h-12 text-[#00d5ff]" />
              </div>
            </div>

            {/* Result Card */}
            <div className="bg-gradient-to-br from-[#00d5ff]/10 to-[#00d5ff]/5 border border-[#00d5ff]/20 rounded-3xl p-8 backdrop-blur-xl text-center">
              <h1 className="text-3xl sm:text-4xl font-semibold text-white mb-4">
                Learning Path Ready!
              </h1>
              <p className="text-[#a1a1aa] text-lg mb-8">
                I've curated a specific learning path based on your requirements
              </p>

              {/* Summary */}
              <div className="bg-[#0a0a0a]/50 rounded-2xl p-6 mb-8 text-left">
                <h3 className="text-white font-semibold mb-4 flex items-center gap-2">
                  <BookOpen className="w-5 h-5 text-[#00d5ff]" />
                  Your Learning Profile
                </h3>
                <div className="space-y-3">
                  {Object.entries(answers).map(([id, answer], index) => (
                    <div key={id} className="flex gap-3">
                      <span className="text-[#00d5ff] font-semibold">{index + 1}.</span>
                      <div>
                        <p className="text-[#71717a] text-sm">{questions[parseInt(id) - 1].question}</p>
                        <p className="text-white">
                          {Array.isArray(answer) ? answer.join(', ') : answer}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <button
                onClick={() => {
                  // TODO: Navigate to learning path
                  console.log('Proceed to learning path', answers)
                }}
                className="w-full bg-gradient-to-r from-[#00d5ff] to-[#0097b2] hover:from-[#22d3ee] hover:to-[#00d5ff] text-white rounded-xl px-8 py-4 transition-all duration-300 hover:shadow-lg hover:shadow-[#00d5ff]/30 flex items-center justify-center gap-2 font-semibold text-lg"
              >
                Proceed to Learning Path
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="relative min-h-screen w-full bg-[#030303] overflow-hidden">
      {/* Animated Background Gradients */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-[#00d5ff]/15 blur-[120px] rounded-full animate-pulse" style={{ animationDuration: '4s' }} />
        <div className="absolute top-1/2 right-0 w-[500px] h-[500px] bg-[#6633ff]/10 blur-[100px] rounded-full animate-pulse" style={{ animationDuration: '6s', animationDelay: '1s' }} />
        <div className="absolute bottom-0 left-1/2 w-[400px] h-[400px] bg-[#00d5ff]/8 blur-[80px] rounded-full animate-pulse" style={{ animationDuration: '5s', animationDelay: '2s' }} />
      </div>

      {/* Grid Pattern Overlay */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.02]">
        <div className="absolute inset-0" style={{ 
          backgroundImage: 'linear-gradient(#00d5ff 1px, transparent 1px), linear-gradient(90deg, #00d5ff 1px, transparent 1px)',
          backgroundSize: '50px 50px'
        }} />
      </div>

      {/* Main Content */}
      <div className="relative z-10 flex flex-col min-h-screen px-4 py-12">
        {/* Progress Bar */}
        <div className="max-w-3xl w-full mx-auto mb-12 animate-fade-in">
         
          <div className="relative h-3 bg-[#0a0a0a] rounded-full overflow-hidden border border-white/[0.08] shadow-inner">
            <div
              className="absolute inset-0 bg-gradient-to-r from-[#00d5ff] to-[#0097b2] transition-all duration-500 ease-out shadow-lg"
              style={{ width: `${progress}%` }}
            >
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-shimmer" />
            </div>
          </div>
        </div>

        {/* Question Card */}
        <div className="flex-1 flex items-center justify-center">
          <div className="max-w-2xl w-full animate-fade-in-up">
            {/* Decorative Elements */}
            <div className="relative">
              {/* Top decorative line */}
              <div className="absolute -top-8 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#00d5ff]/50 to-transparent" />
              
              <div className="relative bg-gradient-to-br from-[#0a0a0a]/90 to-[#0a0a0a]/70 border border-white/[0.08] rounded-3xl p-8 sm:p-12 backdrop-blur-2xl shadow-2xl">
                {/* Corner accents */}
                <div className="absolute top-0 left-0 w-20 h-20 border-t-2 border-l-2 border-[#00d5ff]/30 rounded-tl-3xl" />
                <div className="absolute bottom-0 right-0 w-20 h-20 border-b-2 border-r-2 border-[#00d5ff]/30 rounded-br-3xl" />
                
                {/* Question Number Badge */}
                <div className="absolute -top-4 left-8 px-4 py-1 bg-gradient-to-r from-[#00d5ff] to-[#0097b2] rounded-full shadow-lg">
                  <span className="text-white text-xs font-semibold">Q{currentQuestion + 1}</span>
                </div>

                {/* Question */}
                <h2 className="text-2xl sm:text-3xl font-semibold text-white mb-8 leading-tight">
                  {question.question}
                </h2>

              {/* Answer Input Based on Type */}
              {question.type === 'text' && (
                <div className="space-y-4">
                  <div className="relative">
                    <input
                      type="text"
                      value={textInput}
                      onChange={(e) => setTextInput(e.target.value)}
                      placeholder={question.placeholder}
                      className="w-full bg-gradient-to-br from-[#0a0a0a] to-[#111111] border-2 border-white/[0.08] focus:border-[#00d5ff]/50 rounded-2xl px-6 py-5 text-white placeholder-[#52525b] focus:outline-none transition-all duration-300 shadow-inner"
                      autoFocus
                    />
                    <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-[#00d5ff]/5 to-transparent opacity-0 hover:opacity-100 transition-opacity pointer-events-none" />
                  </div>
                  <button
                    onClick={handleNext}
                    disabled={!canProceed()}
                    className="w-full bg-gradient-to-r from-[#00d5ff] to-[#0097b2] hover:from-[#22d3ee] hover:to-[#00d5ff] disabled:from-[#333] disabled:to-[#222] text-white rounded-2xl px-6 py-5 transition-all duration-300 hover:shadow-2xl hover:shadow-[#00d5ff]/30 disabled:cursor-not-allowed flex items-center justify-center gap-2 font-semibold text-lg group"
                  >
                    Continue
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              )}

              {question.type === 'multipleChoice' && (
                <div className="space-y-3">
                  {question.options?.map((option, index) => (
                    <button
                      key={option}
                      onClick={() => handleMultipleChoice(option)}
                      className={`relative w-full bg-gradient-to-br from-[#0a0a0a] to-[#111111] border-2 border-white/[0.08] hover:border-[#00d5ff]/50 hover:shadow-lg hover:shadow-[#00d5ff]/20 rounded-2xl px-6 py-5 text-left transition-all duration-300 group overflow-hidden ${
                        answers[question.id] === option ? 'border-[#00d5ff] bg-[#00d5ff]/5 shadow-lg shadow-[#00d5ff]/20' : ''
                      }`}
                      style={{ animationDelay: `${index * 0.1}s` }}
                    >
                      <div className="relative z-10 flex items-center gap-4">
                        <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${
                          answers[question.id] === option 
                            ? 'border-[#00d5ff] bg-[#00d5ff]' 
                            : 'border-white/[0.2] group-hover:border-[#00d5ff]/50'
                        }`}>
                          {answers[question.id] === option && (
                            <div className="w-2 h-2 bg-white rounded-full" />
                          )}
                        </div>
                        <span className="text-white font-medium text-lg">{option}</span>
                      </div>
                      <div className="absolute inset-0 bg-gradient-to-r from-[#00d5ff]/0 via-[#00d5ff]/5 to-[#00d5ff]/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />
                    </button>
                  ))}
                </div>
              )}

              {question.type === 'rating' && (
                <div className="space-y-3">
                  {question.options?.map((option, index) => (
                    <button
                      key={option}
                      onClick={() => handleMultipleChoice(option)}
                      className={`relative w-full bg-gradient-to-br from-[#0a0a0a] to-[#111111] border-2 border-white/[0.08] hover:border-[#00d5ff]/50 hover:shadow-lg hover:shadow-[#00d5ff]/20 rounded-2xl px-6 py-5 text-left transition-all duration-300 group overflow-hidden ${
                        answers[question.id] === option ? 'border-[#00d5ff] bg-[#00d5ff]/5 shadow-lg shadow-[#00d5ff]/20' : ''
                      }`}
                      style={{ animationDelay: `${index * 0.1}s` }}
                    >
                      <div className="relative z-10 flex items-center justify-between">
                        <span className="text-white font-medium text-lg">{option}</span>
                        <div className={`w-3 h-3 rounded-full transition-all ${
                          answers[question.id] === option ? 'bg-[#00d5ff] shadow-lg shadow-[#00d5ff]/50' : 'bg-white/[0.2]'
                        }`} />
                      </div>
                      <div className="absolute inset-0 bg-gradient-to-r from-[#00d5ff]/0 via-[#00d5ff]/5 to-[#00d5ff]/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />
                    </button>
                  ))}
                </div>
              )}

              {question.type === 'checkbox' && (
                <div className="space-y-6">
                  <div className="space-y-3">
                    {question.options?.map((option, index) => (
                      <button
                        key={option}
                        onClick={() => handleCheckboxToggle(option)}
                        className={`relative w-full bg-gradient-to-br from-[#0a0a0a] to-[#111111] border-2 border-white/[0.08] hover:border-[#00d5ff]/50 hover:shadow-lg hover:shadow-[#00d5ff]/20 rounded-2xl px-6 py-5 text-left transition-all duration-300 flex items-center gap-4 group overflow-hidden ${
                          selectedOptions.includes(option) ? 'border-[#00d5ff] bg-[#00d5ff]/5 shadow-lg shadow-[#00d5ff]/20' : ''
                        }`}
                        style={{ animationDelay: `${index * 0.1}s` }}
                      >
                        <div className="relative z-10 flex items-center gap-4 w-full">
                          <div
                            className={`w-6 h-6 border-2 rounded-lg flex items-center justify-center transition-all ${
                              selectedOptions.includes(option)
                                ? 'border-[#00d5ff] bg-[#00d5ff] shadow-lg shadow-[#00d5ff]/50'
                                : 'border-white/[0.2] group-hover:border-[#00d5ff]/50'
                            }`}
                          >
                            {selectedOptions.includes(option) && (
                              <CheckCircle2 className="w-4 h-4 text-white" />
                            )}
                          </div>
                          <span className="text-white font-medium text-lg">{option}</span>
                        </div>
                        <div className="absolute inset-0 bg-gradient-to-r from-[#00d5ff]/0 via-[#00d5ff]/5 to-[#00d5ff]/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />
                      </button>
                    ))}
                  </div>
                  <button
                    onClick={handleNext}
                    disabled={!canProceed()}
                    className="w-full bg-gradient-to-r from-[#00d5ff] to-[#0097b2] hover:from-[#22d3ee] hover:to-[#00d5ff] disabled:from-[#333] disabled:to-[#222] text-white rounded-2xl px-6 py-5 transition-all duration-300 hover:shadow-2xl hover:shadow-[#00d5ff]/30 disabled:cursor-not-allowed flex items-center justify-center gap-2 font-semibold text-lg group"
                  >
                    Continue
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              )}
            </div>
          </div>

            {/* Skip Button */}
            {question.type === 'text' && (
              <button
                onClick={handleNext}
                className="w-full mt-4 text-[#71717a] hover:text-white transition-colors text-sm"
              >
                Skip this question
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
