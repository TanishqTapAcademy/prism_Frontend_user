import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { MessageSquare, Sparkles, ArrowRight, Send, BookOpen } from 'lucide-react'

export function GetStartedPage() {
  const navigate = useNavigate()
  const [showChat, setShowChat] = useState(false)
  const [message, setMessage] = useState('')
  const [messages, setMessages] = useState<Array<{ text: string; isUser: boolean; isThinking?: boolean; isQuestion?: boolean; isCard?: boolean }>>([])

  const handleThinkOnOwn = () => {
    // Show chat interface with transition
    setShowChat(true)
  }

  const handleUnderstandMe = () => {
    // Navigate to questionnaire
    navigate('/questionnaire')
  }

  const handleSend = () => {
    if (message.trim()) {
      const userMessage = message
      setMessages([...messages, { text: userMessage, isUser: true }])
      setMessage('')
      
      // Simulate AI response sequence
      setTimeout(() => {
        // Show thinking animation
        setMessages(prev => [...prev, { text: 'thinking', isUser: false, isThinking: true }])
        
        setTimeout(() => {
          // Remove thinking, show question
          setMessages(prev => prev.filter(m => !m.isThinking))
          setMessages(prev => [...prev, { text: 'A test or you want to learn this?', isUser: false, isQuestion: true }])
          
          setTimeout(() => {
            // Show learning path card
            setMessages(prev => [...prev, { text: '', isUser: false, isCard: true }])
          }, 2000)
        }, 3000)
      }, 500)
    }
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  return (
    <div className="relative min-h-screen w-full bg-[#030303]">
      {/* Background Gradient */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-[#6633ff]/12 blur-[120px] rounded-full" />
        <div className="absolute top-[40%] right-0 w-[400px] h-[400px] bg-[#00d5ff]/8 blur-[100px] rounded-full" />
        <div className="absolute top-[40%] left-0 w-[300px] h-[300px] bg-[#6633ff]/6 blur-[80px] rounded-full" />
      </div>

      {/* Main Content */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4 py-20">
        {!showChat ? (
          // Initial Selection Screen
          <div className="max-w-3xl w-full">
            {/* Header Section */}
            <div className="text-center mb-16 animate-fade-in">
              <div className="inline-flex items-center gap-2.5 bg-[#6633ff]/10 border border-[#6633ff]/20 px-4 py-1.5 rounded-full mb-6 shadow-lg shadow-[#6633ff]/10">
                <Sparkles className="w-3.5 h-3.5 text-[#6633ff]" />
                <span className="text-xs font-medium tracking-widest uppercase text-[#a1a1aa]">
                  Now let's find the best place to start!
                </span>
              </div>

              <h1 className="text-3xl sm:text-4xl md:text-5xl font-semibold text-white mb-4 tracking-tight">
                How would you like to begin?
              </h1>
              <p className="text-base sm:text-lg text-[#71717a] max-w-2xl mx-auto leading-relaxed">
                Choose your learning path and start your journey
              </p>
            </div>

            {/* Button Options */}
            <div className="flex flex-col sm:flex-row gap-4 mb-10 animate-fade-in-up max-w-2xl mx-auto">
              {/* Think on Your Own Button */}
              <button
                onClick={handleThinkOnOwn}
                className="group relative flex-1 bg-gradient-to-br from-[#6633ff] to-[#5020dd] hover:from-[#7744ff] hover:to-[#6633ff] text-white rounded-2xl p-6 transition-all duration-300 hover:shadow-2xl hover:shadow-[#6633ff]/40 hover:-translate-y-1 overflow-hidden"
              >
                {/* Animated shine effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                
                <div className="relative z-10 flex flex-col items-center text-center gap-4">
                  {/* Icon */}
                  <div className="w-16 h-16 bg-white/10 backdrop-blur-sm rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <MessageSquare className="w-8 h-8 text-white" />
                  </div>

                  {/* Content */}
                  <div>
                    <h3 className="text-xl font-bold mb-2 flex items-center justify-center gap-2">
                      Think on your own
                      <ArrowRight className="w-5 h-5 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
                    </h3>
                    <p className="text-white/80 text-sm leading-relaxed">
                      Chat with AI assistant and explore at your pace
                    </p>
                  </div>

                  {/* Tag */}
                  <div className="px-3 py-1 bg-white/10 backdrop-blur-sm rounded-full">
                    <span className="text-xs font-semibold text-white">
                      For Self-starters
                    </span>
                  </div>
                </div>
              </button>

              {/* Let Me Understand You Button */}
              <button
                onClick={handleUnderstandMe}
                className="group relative flex-1 bg-gradient-to-br from-[#00c2e0] to-[#0097b2] hover:from-[#22d3ee] hover:to-[#00c2e0] text-white rounded-2xl p-6 transition-all duration-300 hover:shadow-2xl hover:shadow-[#00d5ff]/40 hover:-translate-y-1 overflow-hidden"
              >
                {/* Animated shine effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                
                <div className="relative z-10 flex flex-col items-center text-center gap-4">
                  {/* Icon */}
                  <div className="w-16 h-16 bg-white/10 backdrop-blur-sm rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <Sparkles className="w-8 h-8 text-white" />
                  </div>

                  {/* Content */}
                  <div>
                    <h3 className="text-xl font-bold mb-2 flex items-center justify-center gap-2">
                      Let me understand you
                      <ArrowRight className="w-5 h-5 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
                    </h3>
                    <p className="text-white/80 text-sm leading-relaxed">
                      Get personalized recommendations and guidance
                    </p>
                  </div>

                  {/* Tag */}
                  <div className="px-3 py-1 bg-white/10 backdrop-blur-sm rounded-full">
                    <span className="text-xs font-semibold text-white">
                      For Guided learners
                    </span>
                  </div>
                </div>
              </button>
            </div>

            {/* Footer Note */}
            <div className="text-center animate-fade-in-up delay-100">
              <p className="text-sm text-[#52525b]">
                You can always switch between modes later
              </p>
            </div>
          </div>
        ) : (
          // Chat Interface
          <div className={`max-w-4xl w-full flex flex-col animate-fade-in ${messages.length === 0 ? 'justify-center' : 'h-[85vh]'}`}>
            {messages.length === 0 ? (
              // Initial centered state - no messages yet
              <div className="text-center space-y-8">
                {/* Header */}
                <div>
                  <div className="inline-flex items-center gap-2.5 bg-[#6633ff]/10 border border-[#6633ff]/20 px-4 py-1.5 rounded-full mb-4 shadow-lg shadow-[#6633ff]/10">
                    <Sparkles className="w-3.5 h-3.5 text-[#6633ff]" />
                    <span className="text-xs font-medium tracking-widest uppercase text-[#a1a1aa]">
                      AI Learning Assistant
                    </span>
                  </div>
                  <h1 className="text-3xl sm:text-4xl font-semibold text-white mb-2 tracking-tight">
                    What do you want to learn today?
                  </h1>
                  <p className="text-[#71717a] text-sm">
                    Ask me anything, and I'll help you understand it better
                  </p>
                </div>

                {/* Centered Input */}
                <div className="max-w-2xl mx-auto">
                  <div className="bg-[#0a0a0a] border border-white/[0.08] rounded-2xl p-2 shadow-2xl shadow-black/50 backdrop-blur-xl">
                    <div className="flex items-end gap-2">
                      <textarea
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        onKeyPress={handleKeyPress}
                        placeholder="Ask anything..."
                        rows={1}
                        className="flex-1 bg-transparent text-white placeholder-[#52525b] px-4 py-3 focus:outline-none resize-none max-h-32 text-sm"
                        style={{ minHeight: '44px' }}
                      />
                      <button
                        onClick={handleSend}
                        disabled={!message.trim()}
                        className="w-11 h-11 bg-gradient-to-br from-[#6633ff] to-[#5020dd] hover:from-[#7744ff] hover:to-[#6633ff] disabled:from-[#333] disabled:to-[#222] text-white rounded-xl flex items-center justify-center transition-all duration-300 hover:shadow-lg hover:shadow-[#6633ff]/30 disabled:cursor-not-allowed flex-shrink-0"
                      >
                        <Send className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                  <p className="text-xs text-[#52525b] text-center mt-3">
                    Press Enter to send, Shift+Enter for new line
                  </p>
                </div>

                {/* Example Topics Below */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-2xl mx-auto pt-4">
                  <button
                    onClick={() => setMessage('Explain quantum computing in simple terms')}
                    className="group bg-[#0a0a0a] border border-white/[0.08] rounded-xl p-4 hover:border-[#6633ff]/30 hover:bg-[#111111] transition-all duration-300 text-left"
                  >
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 bg-[#6633ff]/10 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:bg-[#6633ff]/20 transition-colors">
                        <Sparkles className="w-4 h-4 text-[#6633ff]" />
                      </div>
                      <div>
                        <p className="text-white text-sm font-medium mb-1">Quantum Computing</p>
                        <p className="text-[#71717a] text-xs">Learn about quantum mechanics</p>
                      </div>
                    </div>
                  </button>

                  <button
                    onClick={() => setMessage('How does machine learning work?')}
                    className="group bg-[#0a0a0a] border border-white/[0.08] rounded-xl p-4 hover:border-[#00d5ff]/30 hover:bg-[#111111] transition-all duration-300 text-left"
                  >
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 bg-[#00d5ff]/10 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:bg-[#00d5ff]/20 transition-colors">
                        <Sparkles className="w-4 h-4 text-[#00d5ff]" />
                      </div>
                      <div>
                        <p className="text-white text-sm font-medium mb-1">Machine Learning</p>
                        <p className="text-[#71717a] text-xs">Understand AI and ML basics</p>
                      </div>
                    </div>
                  </button>

                  <button
                    onClick={() => setMessage('Teach me about blockchain technology')}
                    className="group bg-[#0a0a0a] border border-white/[0.08] rounded-xl p-4 hover:border-[#6633ff]/30 hover:bg-[#111111] transition-all duration-300 text-left"
                  >
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 bg-[#6633ff]/10 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:bg-[#6633ff]/20 transition-colors">
                        <Sparkles className="w-4 h-4 text-[#6633ff]" />
                      </div>
                      <div>
                        <p className="text-white text-sm font-medium mb-1">Blockchain</p>
                        <p className="text-[#71717a] text-xs">Explore decentralized tech</p>
                      </div>
                    </div>
                  </button>

                  <button
                    onClick={() => setMessage('What is data science?')}
                    className="group bg-[#0a0a0a] border border-white/[0.08] rounded-xl p-4 hover:border-[#00d5ff]/30 hover:bg-[#111111] transition-all duration-300 text-left"
                  >
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 bg-[#00d5ff]/10 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:bg-[#00d5ff]/20 transition-colors">
                        <Sparkles className="w-4 h-4 text-[#00d5ff]" />
                      </div>
                      <div>
                        <p className="text-white text-sm font-medium mb-1">Data Science</p>
                        <p className="text-[#71717a] text-xs">Discover data analysis</p>
                      </div>
                    </div>
                  </button>
                </div>
              </div>
            ) : (
              // After sending messages - normal chat layout
              <>
                {/* Header */}
                <div className="text-center mb-6">
                  <div className="inline-flex items-center gap-2.5 bg-[#6633ff]/10 border border-[#6633ff]/20 px-4 py-1.5 rounded-full mb-3 shadow-lg shadow-[#6633ff]/10">
                    <Sparkles className="w-3.5 h-3.5 text-[#6633ff]" />
                    <span className="text-xs font-medium tracking-widest uppercase text-[#a1a1aa]">
                      AI Learning Assistant
                    </span>
                  </div>
                  <h1 className="text-2xl sm:text-3xl font-semibold text-white mb-1 tracking-tight">
                    What do you want to learn today?
                  </h1>
                  <p className="text-[#71717a] text-xs">
                    Ask me anything, and I'll help you understand it better
                  </p>
                </div>

                {/* Messages Area */}
                <div className="flex-1 overflow-y-auto mb-6 space-y-4 px-2">
                  {messages.map((msg, index) => (
                    <div
                      key={index}
                      className={`flex ${msg.isUser ? 'justify-end' : 'justify-start'} animate-fade-in-up`}
                      style={{ animationDelay: `${index * 0.1}s`, opacity: 0, animationFillMode: 'forwards' }}
                    >
                      {msg.isThinking ? (
                        // Thinking animation
                        <div className="bg-[#0a0a0a] border border-white/[0.08] rounded-2xl px-4 py-3">
                          <div className="flex items-center gap-2">
                            <div className="flex gap-1">
                              <span className="w-2 h-2 bg-[#6633ff] rounded-full animate-bounce" style={{ animationDelay: '0s' }} />
                              <span className="w-2 h-2 bg-[#6633ff] rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
                              <span className="w-2 h-2 bg-[#6633ff] rounded-full animate-bounce" style={{ animationDelay: '0.4s' }} />
                            </div>
                            <span className="text-[#71717a] text-sm">thinking...</span>
                          </div>
                        </div>
                      ) : msg.isCard ? (
                        // Learning Path Card
                        <div className="max-w-md w-full">
                          <div className="bg-gradient-to-br from-[#6633ff]/10 to-[#6633ff]/5 border border-[#6633ff]/20 rounded-2xl p-6 backdrop-blur-xl">
                            <div className="flex items-start gap-4 mb-4">
                              <div className="w-12 h-12 bg-[#6633ff]/20 rounded-xl flex items-center justify-center flex-shrink-0">
                                <BookOpen className="w-6 h-6 text-[#6633ff]" />
                              </div>
                              <div className="flex-1">
                                <h3 className="text-white font-semibold text-lg mb-1">Learning Path Created</h3>
                                <p className="text-[#a1a1aa] text-sm">
                                  I have curated a personalized learning path for you
                                </p>
                              </div>
                            </div>
                            
                            <button
                              onClick={() => {
                                // TODO: Navigate to learning path
                                console.log('Proceed to learning path')
                              }}
                              className="w-full bg-gradient-to-r from-[#6633ff] to-[#5020dd] hover:from-[#7744ff] hover:to-[#6633ff] text-white rounded-xl px-6 py-3 transition-all duration-300 hover:shadow-lg hover:shadow-[#6633ff]/30 flex items-center justify-center gap-2 font-medium"
                            >
                              Proceed to Learning Path
                              <ArrowRight className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      ) : (
                        // Regular message
                        <div
                          className={`max-w-[80%] rounded-2xl px-4 py-3 ${
                            msg.isUser
                              ? 'bg-gradient-to-br from-[#6633ff] to-[#5020dd] text-white'
                              : msg.isQuestion
                              ? 'bg-[#0a0a0a] border border-[#6633ff]/30 text-white'
                              : 'bg-[#0a0a0a] border border-white/[0.08] text-white'
                          }`}
                        >
                          <p className="text-sm leading-relaxed">{msg.text}</p>
                        </div>
                      )}
                    </div>
                  ))}
                </div>

                {/* Input Area - Fixed at bottom */}
                <div className="relative">
                  <div className="bg-[#0a0a0a] border border-white/[0.08] rounded-2xl p-2 shadow-2xl shadow-black/50 backdrop-blur-xl">
                    <div className="flex items-end gap-2">
                      <textarea
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        onKeyPress={handleKeyPress}
                        placeholder="Ask anything..."
                        rows={1}
                        className="flex-1 bg-transparent text-white placeholder-[#52525b] px-4 py-3 focus:outline-none resize-none max-h-32 text-sm"
                        style={{ minHeight: '44px' }}
                      />
                      <button
                        onClick={handleSend}
                        disabled={!message.trim()}
                        className="w-11 h-11 bg-gradient-to-br from-[#6633ff] to-[#5020dd] hover:from-[#7744ff] hover:to-[#6633ff] disabled:from-[#333] disabled:to-[#222] text-white rounded-xl flex items-center justify-center transition-all duration-300 hover:shadow-lg hover:shadow-[#6633ff]/30 disabled:cursor-not-allowed flex-shrink-0"
                      >
                        <Send className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                  <p className="text-xs text-[#52525b] text-center mt-3">
                    Press Enter to send, Shift+Enter for new line
                  </p>
                </div>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
