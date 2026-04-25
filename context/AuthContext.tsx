'use client'

import React, { createContext, useContext, useState } from 'react'

export interface User {
  id: string
  name: string
  email: string
  role: 'student' | 'faculty'
}

interface AuthContextType {
  user: User | null
  login: (email: string, password: string, role: 'student' | 'faculty') => void
  logout: () => void
  isLoading: boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(false)

  const login = (email: string, password: string, role: 'student' | 'faculty') => {
    setIsLoading(true)
    // Simulate API call
    setTimeout(() => {
      setUser({
        id: Math.random().toString(36).substr(2, 9),
        name: email.split('@')[0],
        email,
        role,
      })
      setIsLoading(false)
    }, 500)
  }

  const logout = () => {
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, login, logout, isLoading }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within AuthProvider')
  }
  return context
}
