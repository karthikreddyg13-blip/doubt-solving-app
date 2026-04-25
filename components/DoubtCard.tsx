'use client'

import { Doubt } from '@/context/DoubtsContext'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { ChevronDown, ChevronUp, MessageCircle, Clock, User, CheckCircle2, Share2 } from 'lucide-react'
import { useState } from 'react'

interface DoubtCardProps {
  doubt: Doubt
  onResolve?: (doubtId: string) => void
  onShare?: (doubtId: string) => void
  isFaculty?: boolean
  canShare?: boolean
}

export function DoubtCard({ doubt, onResolve, onShare, isFaculty = false, canShare = false }: DoubtCardProps) {
  const [expanded, setExpanded] = useState(false)

  const formatDate = (date: Date) => {
    const now = new Date()
    const diffMs = now.getTime() - date.getTime()
    const diffMins = Math.floor(diffMs / 60000)
    const diffHours = Math.floor(diffMs / 3600000)
    const diffDays = Math.floor(diffMs / 86400000)

    if (diffMins < 1) return 'just now'
    if (diffMins < 60) return `${diffMins}m ago`
    if (diffHours < 24) return `${diffHours}h ago`
    return `${diffDays}d ago`
  }

  const isResolved = doubt.status === 'resolved'

  return (
    <Card className={`p-5 sm:p-6 cursor-pointer transition-all duration-300 transform hover:scale-102 hover:shadow-lg ${
      isResolved ? 'bg-gradient-to-br from-success/5 to-transparent border-success/20' : 'hover:border-primary/30'
    }`} onClick={() => setExpanded(!expanded)}>
      <div className="flex gap-4">
        {/* Status Indicator */}
        <div className="flex-shrink-0">
          <div className={`w-1 h-full rounded-full transition-all ${
            isResolved ? 'bg-success' : 'bg-primary'
          }`} style={{ minHeight: '100px' }}></div>
        </div>

        <div className="flex-1">
          {/* Header */}
          <div className="flex items-start justify-between gap-3 mb-3">
            <div className="flex-1 min-w-0">
              <h3 className="font-bold text-lg text-foreground line-clamp-2 group-hover:text-primary transition-colors">
                {doubt.title}
              </h3>
              <div className="flex items-center gap-1.5 mt-1.5 text-xs text-muted-foreground">
                <User className="w-3.5 h-3.5" />
                <span>Anonymous question</span>
              </div>
            </div>
            
            {/* Status Badges */}
            <div className="flex-shrink-0 flex gap-2">
              {doubt.isShared && (
                <div className="flex items-center gap-1.5 badge-accent px-3 py-1.5">
                  <Share2 className="w-4 h-4" />
                  <span className="text-xs font-semibold">Shared</span>
                </div>
              )}
              {isResolved ? (
                <div className="flex items-center gap-1.5 badge-success px-3 py-1.5">
                  <CheckCircle2 className="w-4 h-4" />
                  <span className="text-xs font-semibold">Resolved</span>
                </div>
              ) : (
                <div className="badge-primary px-3 py-1.5">
                  <span className="text-xs font-semibold">Open</span>
                </div>
              )}
            </div>
          </div>

          {/* Description Preview */}
          <p className="text-sm text-foreground/80 mb-4 line-clamp-2 leading-relaxed">
            {doubt.description}
          </p>

          {/* Metadata Footer */}
          <div className="flex flex-wrap items-center gap-3 text-xs">
            {/* Subject Badge */}
            <div className="badge-primary px-2.5 py-1">
              {doubt.subject}
            </div>

            {/* Time */}
            <div className="flex items-center gap-1 text-muted-foreground">
              <Clock className="w-3.5 h-3.5" />
              <span>{formatDate(doubt.createdAt)}</span>
            </div>

            {/* Reply Count */}
            {doubt.replies && doubt.replies.length > 0 && (
              <div className="flex items-center gap-1 text-primary font-semibold">
                <MessageCircle className="w-3.5 h-3.5" />
                <span>{doubt.replies.length} {doubt.replies.length === 1 ? 'reply' : 'replies'}</span>
              </div>
            )}

            {/* Expand Indicator */}
            <button
              className="ml-auto text-muted-foreground hover:text-primary transition-colors"
              onClick={(e) => {
                e.stopPropagation()
                setExpanded(!expanded)
              }}
            >
              {expanded ? (
                <ChevronUp className="w-5 h-5" />
              ) : (
                <ChevronDown className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Expanded Content */}
      {expanded && (
        <div className="mt-6 pt-6 border-t border-border/50 space-y-4 animate-in fade-in slide-in-from-top-2 duration-200">
          {/* Full Description */}
          <div>
            <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-2">Description</h4>
            <p className="text-sm text-foreground leading-relaxed">{doubt.description}</p>
          </div>

          {/* Replies Section */}
          {doubt.replies && doubt.replies.length > 0 && (
            <div className="space-y-3">
              <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                {doubt.replies.length} {doubt.replies.length === 1 ? 'Reply' : 'Replies'}
              </h4>
              <div className="space-y-3">
                {doubt.replies.map((reply) => (
                  <div
                    key={reply.id}
                    className="bg-gradient-to-br from-primary/5 to-transparent rounded-lg p-4 border border-primary/10 hover:border-primary/20 transition-colors"
                  >
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <div>
                        <p className="text-sm font-semibold text-foreground">{reply.facultyName}</p>
                        <p className="text-xs text-muted-foreground mt-0.5">Faculty</p>
                      </div>
                      <span className="text-xs text-muted-foreground">{formatDate(reply.createdAt)}</span>
                    </div>
                    <p className="text-sm text-foreground/90 leading-relaxed">{reply.message}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Faculty Actions */}
          {isFaculty && (
            <div className="flex gap-3 pt-4 border-t border-border">
              <Button
                onClick={() => onShare?.(doubt.id)}
                className={`flex-1 font-semibold transition-all ${
                  doubt.isShared
                    ? 'bg-accent/10 text-accent hover:bg-accent/20'
                    : 'bg-secondary text-foreground hover:bg-accent/10 hover:text-accent'
                }`}
                variant="outline"
              >
                <Share2 className="w-4 h-4 mr-2" />
                {doubt.isShared ? 'Shared' : 'Share Question'}
              </Button>
              {doubt.status === 'open' && (
                <Button
                  onClick={() => onResolve?.(doubt.id)}
                  className="flex-1 bg-gradient-to-r from-success to-success/80 hover:from-success/90 hover:to-success/70 text-white font-semibold transition-all"
                >
                  <CheckCircle2 className="w-4 h-4 mr-2" />
                  Mark Resolved
                </Button>
              )}
            </div>
          )}
        </div>
      )}
    </Card>
  )
}
