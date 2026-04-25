'use client'

import { Poll } from '@/context/DoubtsContext'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { BarChart3, CheckCircle2, Clock } from 'lucide-react'

interface PollCardProps {
  poll: Poll
  hasVoted: boolean
  onVote: (vote: 'yes' | 'no' | 'notSure') => void
  showResults?: boolean
}

export function PollCard({ poll, hasVoted, onVote, showResults = false }: PollCardProps) {
  const totalVotes = poll.votes.yes + poll.votes.no + poll.votes.notSure
  const options = [
    { id: 'yes', label: 'Yes', votes: poll.votes.yes },
    { id: 'no', label: 'No', votes: poll.votes.no },
    { id: 'notSure', label: 'Not Sure', votes: poll.votes.notSure },
  ]

  return (
    <Card className="p-6 border-0 shadow-sm hover:shadow-md transition-all">
      {/* Header */}
      <div className="mb-4">
        <div className="flex items-start gap-3">
          <BarChart3 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
          <div className="flex-1">
            <h3 className="text-lg font-bold text-foreground">{poll.question}</h3>
            {poll.description && (
              <p className="text-sm text-muted-foreground mt-1">{poll.description}</p>
            )}
          </div>
        </div>
      </div>

      {/* Status */}
      <div className="flex items-center gap-2 mb-4 text-xs text-muted-foreground">
        {poll.isActive ? (
          <>
            <div className="w-2 h-2 rounded-full bg-success animate-pulse"></div>
            <span>Active • {totalVotes} votes</span>
          </>
        ) : (
          <>
            <Clock className="w-3.5 h-3.5" />
            <span>Closed • {totalVotes} votes</span>
          </>
        )}
      </div>

      {/* Options */}
      <div className="space-y-3">
        {options.map((option) => {
          const percentage = totalVotes > 0 ? (option.votes / totalVotes) * 100 : 0

          return (
            <div key={option.id} className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-foreground">{option.label}</span>
                <span className="text-xs font-semibold text-muted-foreground">
                  {option.votes} vote{option.votes !== 1 ? 's' : ''}
                </span>
              </div>

              {hasVoted || !poll.isActive ? (
                /* Results View */
                <div className="w-full bg-secondary rounded-full h-2.5 overflow-hidden">
                  <div
                    className="bg-gradient-to-r from-primary to-primary/80 h-full transition-all duration-500"
                    style={{ width: `${percentage}%` }}
                  ></div>
                </div>
              ) : (
                /* Voting View */
                <Button
                  onClick={() => onVote(option.id as 'yes' | 'no' | 'notSure')}
                  disabled={hasVoted}
                  className="w-full border-2 border-primary/20 bg-transparent text-primary hover:bg-primary/10 hover:border-primary/40 font-semibold transition-all"
                >
                  {option.label}
                </Button>
              )}

              {hasVoted && (
                <div className="text-right">
                  <span className="text-xs font-semibold text-primary">{Math.round(percentage)}%</span>
                </div>
              )}
            </div>
          )
        })}
      </div>

      {/* Vote Status */}
      {hasVoted && poll.isActive && (
        <div className="mt-4 pt-4 border-t border-border flex items-center gap-2 text-xs text-success font-semibold">
          <CheckCircle2 className="w-4 h-4" />
          You have voted in this poll
        </div>
      )}

      {!poll.isActive && (
        <div className="mt-4 pt-4 border-t border-border">
          <p className="text-xs text-muted-foreground">This poll has ended</p>
        </div>
      )}
    </Card>
  )
}
