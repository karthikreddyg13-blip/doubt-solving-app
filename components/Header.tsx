'use client'

import { useAuth } from '@/context/AuthContext'
import { Button } from '@/components/ui/button'
import { LogOut, HelpCircle } from 'lucide-react'

export function Header() {
  const { user, logout } = useAuth()

  if (!user) return null

  const userInitial = user.name?.charAt(0).toUpperCase() || 'U'

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60 shadow-sm">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between py-4">
          {/* Logo Section */}
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-primary/80 text-white font-bold shadow-md">
              <HelpCircle className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-foreground">Doubt Hub</h1>
              <p className="text-xs text-muted-foreground">
                {user.role === 'student' ? '📚 Student' : '👨‍🏫 Faculty'} Portal
              </p>
            </div>
          </div>

          {/* User Info Section */}
          <div className="flex items-center gap-4">
            <div className="hidden sm:flex flex-col items-end gap-0.5">
              <p className="text-sm font-semibold text-foreground">{user.name}</p>
              <p className="text-xs text-muted-foreground">{user.email}</p>
            </div>

            {/* Avatar */}
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-primary/20 to-accent/20 text-sm font-semibold text-primary border border-primary/20">
              {userInitial}
            </div>

            {/* Logout Button */}
            <Button
              onClick={logout}
              size="sm"
              className="gap-2 bg-foreground/5 text-foreground hover:bg-destructive hover:text-white border border-border hover:border-destructive transition-all"
              variant="outline"
            >
              <LogOut className="h-4 w-4" />
              <span className="hidden sm:inline">Logout</span>
            </Button>
          </div>
        </div>
      </div>
    </header>
  )
}
