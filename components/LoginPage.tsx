'use client'

import { useState } from 'react'
import { useAuth } from '@/context/AuthContext'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { HelpCircle, CheckCircle2 } from 'lucide-react'

export function LoginPage() {
  const { login, isLoading } = useAuth()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [role, setRole] = useState<'student' | 'faculty'>('student')
  const [error, setError] = useState('')
  const [focusedField, setFocusedField] = useState<string | null>(null)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    if (!email || !password) {
      setError('Please fill in all fields')
      return
    }

    login(email, password, role)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 flex items-center justify-center px-4 py-8">
      {/* Decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-40 h-40 bg-primary/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-40 right-20 w-52 h-52 bg-accent/5 rounded-full blur-3xl"></div>
      </div>

      <div className="w-full max-w-md relative z-10">
        {/* Logo Section */}
        <div className="text-center mb-10">
          <div className="flex justify-center mb-6">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-primary to-primary/80 rounded-2xl blur-xl opacity-30"></div>
              <div className="relative w-20 h-20 bg-gradient-to-br from-primary to-primary/80 rounded-2xl flex items-center justify-center shadow-lg">
                <HelpCircle className="w-10 h-10 text-white" />
              </div>
            </div>
          </div>
          <h1 className="text-4xl font-bold text-foreground mb-3">Doubt Hub</h1>
          <p className="text-base text-muted-foreground">Resolve your academic doubts instantly</p>
        </div>

        {/* Login Card */}
        <Card className="p-8 shadow-xl border-0 bg-white/98 backdrop-blur-sm">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Role Selection */}
            <div className="space-y-3">
              <label className="block text-sm font-semibold text-foreground">Select your role</label>
              <div className="grid grid-cols-2 gap-3">
                {['student', 'faculty'].map((r) => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => setRole(r as 'student' | 'faculty')}
                    className={`py-3 px-4 rounded-lg font-semibold transition-all duration-200 transform hover:scale-105 ${
                      role === r
                        ? 'bg-gradient-to-br from-primary to-primary/80 text-white shadow-lg scale-105'
                        : 'bg-secondary text-foreground border-2 border-transparent hover:border-primary/30'
                    }`}
                  >
                    <div className="flex items-center justify-center gap-2">
                      {role === r && <CheckCircle2 className="w-4 h-4" />}
                      {r === 'student' ? 'Student' : 'Faculty'}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Email Input */}
            <div>
              <label htmlFor="email" className="block text-sm font-semibold text-foreground mb-2">
                Email Address
              </label>
              <Input
                id="email"
                type="email"
                placeholder="your@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                onFocus={() => setFocusedField('email')}
                onBlur={() => setFocusedField(null)}
                className={`w-full h-11 transition-all ${
                  focusedField === 'email' ? 'ring-2 ring-primary/20 border-primary' : ''
                }`}
                disabled={isLoading}
              />
            </div>

            {/* Password Input */}
            <div>
              <label htmlFor="password" className="block text-sm font-semibold text-foreground mb-2">
                Password
              </label>
              <Input
                id="password"
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                onFocus={() => setFocusedField('password')}
                onBlur={() => setFocusedField(null)}
                className={`w-full h-11 transition-all ${
                  focusedField === 'password' ? 'ring-2 ring-primary/20 border-primary' : ''
                }`}
                disabled={isLoading}
              />
            </div>

            {/* Error Message */}
            {error && (
              <div className="bg-destructive/10 border-l-4 border-destructive text-destructive px-4 py-3 rounded-lg text-sm font-medium animate-pulse">
                {error}
              </div>
            )}

            {/* Submit Button */}
            <Button
              type="submit"
              disabled={isLoading}
              className="w-full h-11 font-semibold text-base bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70 shadow-lg hover:shadow-xl transition-all transform hover:scale-105 active:scale-95"
            >
              {isLoading ? (
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                  Signing in...
                </div>
              ) : (
                'Sign In'
              )}
            </Button>

            {/* Divider */}
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-border"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-white text-muted-foreground">Demo credentials</span>
              </div>
            </div>

            {/* Demo Info */}
            <div className="bg-gradient-to-br from-secondary to-secondary/50 rounded-lg p-4 space-y-2">
              <p className="text-xs font-semibold text-foreground text-center">Quick Demo Access</p>
              <div className="space-y-1.5 text-xs text-foreground">
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">Email:</span>
                  <code className="bg-white/50 px-2 py-1 rounded font-mono">demo@example.com</code>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">Password:</span>
                  <code className="bg-white/50 px-2 py-1 rounded font-mono">demo123</code>
                </div>
              </div>
            </div>
          </form>
        </Card>

        {/* Footer */}
        <p className="text-center text-xs text-muted-foreground mt-6">
          This is a demo application for classroom doubt resolution
        </p>
      </div>
    </div>
  )
}
