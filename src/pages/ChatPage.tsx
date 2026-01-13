import { useState } from 'react'
import { Send, Sparkles } from 'lucide-react'

export function ChatPage() {
  const [message, setMessage] = useState('')
  const [messages, setMessages] = useState<Array<{ text: string; isUser: boolean }>>([])

  const handleSend = () => {
    if (message.trim()) {
      setMessages([...messages, { text: message, isUser: true }])
      setMessage('')
      // TODO: Add AI response logic here
    }
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  return (
    <div className="relative min-h-screen w-full bg-[#030303] overflow-hidden">
      {/* Animated Background Gradient */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-[#6633ff]/12 blur-[120px] rounded-full animate-pulse-soft" />
        <div className="absolute top-[30%] right-0 w-[400px] h-[400px] bg-[#00d5ff]/8 blur-[100px] rounded-full animate-float" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-[#6633ff]/6 blur-[80px] rounded-full animate-pulse-soft" />
      </div>

      {/* Main Content */}
      <div className="relative z-10 flex flex-col h-screen max-w-4xl mx-auto px-4 py-8 animate-fade-in">
        {/* Header */}
        <div className="text-center mb-8 animate-fade-in-up">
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

        {/* Messages Area */}
        <div className="flex-1 overflow-y-auto mb-6 space-y-4 animate-fade-in-up delay-100">
          {messages.length === 0 ? (
            <div className="flex items-center justify-center h-full">
              <div className="text-center space-y-6">
                {/* Example Topics */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-2xl mx-auto">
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
            </div>
          ) : (
            <>
              {messages.map((msg, index) => (
                <div
                  key={index}
                  className={`flex ${msg.isUser ? 'justify-end' : 'justify-start'} animate-fade-in-up`}
                >
                  <div
                    className={`max-w-[80%] rounded-2xl px-4 py-3 ${
                      msg.isUser
                        ? 'bg-gradient-to-br from-[#6633ff] to-[#5020dd] text-white'
                        : 'bg-[#0a0a0a] border border-white/[0.08] text-white'
                    }`}
                  >
                    <p className="text-sm leading-relaxed">{msg.text}</p>
                  </div>
                </div>
              ))}
            </>
          )}
        </div>

        {/* Input Area */}
        <div className="relative animate-fade-in-up delay-200">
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
      </div>
    </div>
  )
}

