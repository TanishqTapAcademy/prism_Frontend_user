import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Eye, EyeOff, User, Lock, ArrowRight } from 'lucide-react'

export function LoginPage() {
  const [showPassword, setShowPassword] = useState(false)
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const navigate = useNavigate()

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    
    // Test credentials: user / user
    if (username === 'user' && password === 'user') {
      // Save login status to localStorage
      localStorage.setItem('isLoggedIn', 'true')
      localStorage.setItem('username', username)
      // Successful login - navigate to home or dashboard
      navigate('/')
    } else {
      setError('Invalid credentials. Use "user" for both username and password.')
    }
  }

  return (
    <div className="relative min-h-screen w-full bg-[#030303]">
      {/* Background Gradient */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-[#6633ff]/10 blur-[120px] rounded-full" />
        <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-[#6633ff]/5 blur-[100px] rounded-full" />
      </div>

      {/* Main Content */}
      <div className="relative z-10 flex items-center justify-center min-h-screen px-4 py-20">
        <div className="w-full max-w-md">
          {/* Login Card */}
          <div className="bg-[#0a0a0a] border border-white/[0.08] rounded-2xl p-8 shadow-2xl shadow-black/50">
            {/* Header */}
            <div className="text-center mb-8">
              <h1 className="text-2xl font-semibold text-white mb-2">Welcome back</h1>
              <p className="text-[#71717a] text-sm">Sign in to continue your learning journey</p>
            </div>

            {/* Error Message */}
            {error && (
              <div className="mb-5 p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm">
                {error}
              </div>
            )}

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Username Field */}
              <div>
                <label htmlFor="username" className="block text-sm font-medium text-[#a1a1aa] mb-2">
                  Username
                </label>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#52525b]" />
                  <input
                    id="username"
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="Enter your username"
                    className="w-full bg-[#111111] border border-white/[0.08] rounded-xl py-3.5 pl-12 pr-4 text-white placeholder-[#52525b] focus:outline-none focus:border-[#6633ff]/50 focus:ring-1 focus:ring-[#6633ff]/50 transition-all"
                    required
                  />
                </div>
              </div>

              {/* Password Field */}
              <div>
                <label htmlFor="password" className="block text-sm font-medium text-[#a1a1aa] mb-2">
                  Password
                </label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#52525b]" />
                  <input
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    className="w-full bg-[#111111] border border-white/[0.08] rounded-xl py-3.5 pl-12 pr-12 text-white placeholder-[#52525b] focus:outline-none focus:border-[#6633ff]/50 focus:ring-1 focus:ring-[#6633ff]/50 transition-all"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-[#52525b] hover:text-[#a1a1aa] transition-colors"
                  >
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
              </div>

              {/* Forgot Password */}
              <div className="flex justify-end">
                <Link
                  to="/forgot-password"
                  className="text-sm text-[#6633ff] hover:text-[#8055ff] transition-colors"
                >
                  Forgot password?
                </Link>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full bg-[#6633ff] text-white py-3.5 rounded-xl font-semibold hover:bg-[#5525dd] shadow-lg shadow-[#6633ff]/20 hover:shadow-[#6633ff]/30 transition-all flex items-center justify-center gap-2 group"
              >
                Sign In
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </form>

            {/* Test Credentials Hint */}
            <div className="mt-6 p-3 rounded-xl bg-[#6633ff]/10 border border-[#6633ff]/20">
              <p className="text-xs text-[#a1a1aa] text-center">
                <span className="text-[#6633ff] font-medium">Test credentials:</span> username: <code className="bg-white/5 px-1.5 py-0.5 rounded">user</code> / password: <code className="bg-white/5 px-1.5 py-0.5 rounded">user</code>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
