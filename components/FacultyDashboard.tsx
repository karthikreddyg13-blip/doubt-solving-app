'use client'

import { useState } from 'react'
import { useDoubts } from '@/context/DoubtsContext'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { DoubtCard } from './DoubtCard'
import { PollCard } from './PollCard'
import { PollCreationModal } from './PollCreationModal'
import { Badge } from '@/components/ui/badge'
import { AlertCircle, Send, CheckCircle2, Clock, Zap, Share2, BarChart3, Plus } from 'lucide-react'

type TabType = 'incoming' | 'answered' | 'polls'

export function FacultyDashboard() {
  const { doubts, polls, resolveDoubt, addReply, toggleShareDoubt, closePoll, createPoll } = useDoubts()
  const [filterStatus, setFilterStatus] = useState<'open' | 'resolved'>('open')
  const [replyText, setReplyText] = useState<Record<string, string>>({})
  const [submittingReply, setSubmittingReply] = useState<string | null>(null)
  const [expandedReply, setExpandedReply] = useState<string | null>(null)
  const [activeTab, setActiveTab] = useState<TabType>('incoming')
  const [showPollModal, setShowPollModal] = useState(false)

  const incomingDoubts = doubts.filter(d => d.status === 'open')
  const answeredDoubts = doubts.filter(d => d.status === 'resolved')
  const allDoubts = doubts

  const openCount = allDoubts.filter(d => d.status === 'open').length
  const resolvedCount = allDoubts.filter(d => d.status === 'resolved').length
  const sharedCount = allDoubts.filter(d => d.isShared).length
  const responseRate = allDoubts.length > 0 ? Math.round((resolvedCount / allDoubts.length) * 100) : 0

  const handleReplySubmit = (doubtId: string, facultyName: string) => {
    const text = replyText[doubtId]?.trim()
    if (!text) return

    setSubmittingReply(doubtId)
    setTimeout(() => {
      addReply(doubtId, facultyName, text)
      setReplyText(prev => ({ ...prev, [doubtId]: '' }))
      setSubmittingReply(null)
      setExpandedReply(null)
    }, 300)
  }

  const handleCreatePoll = (question: string, description: string) => {
    createPoll(question, description, 'faculty1')
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-blue-50/30 to-white">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        {/* Header Section */}
        <div className="mb-10">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-2">
            Faculty Dashboard
          </h2>
          <p className="text-base text-muted-foreground">Review and respond to student doubts</p>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
          {/* Total Doubts */}
          <Card className="p-5 sm:p-6 border-0 shadow-sm bg-gradient-to-br from-primary/5 to-transparent">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs text-muted-foreground font-semibold uppercase tracking-wide">Total Doubts</p>
                <p className="text-2xl sm:text-3xl font-bold text-foreground mt-2">{doubts.length}</p>
              </div>
              <Zap className="w-5 h-5 sm:w-6 sm:h-6 text-primary opacity-50" />
            </div>
          </Card>

          {/* Open Doubts */}
          <Card className="p-5 sm:p-6 border-0 shadow-sm bg-gradient-to-br from-warning/5 to-transparent">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs text-muted-foreground font-semibold uppercase tracking-wide">Open</p>
                <p className="text-2xl sm:text-3xl font-bold text-warning mt-2">{openCount}</p>
              </div>
              <Clock className="w-5 h-5 sm:w-6 sm:h-6 text-warning opacity-50" />
            </div>
          </Card>

          {/* Resolved */}
          <Card className="p-5 sm:p-6 border-0 shadow-sm bg-gradient-to-br from-success/5 to-transparent">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs text-muted-foreground font-semibold uppercase tracking-wide">Resolved</p>
                <p className="text-2xl sm:text-3xl font-bold text-success mt-2">{resolvedCount}</p>
              </div>
              <CheckCircle2 className="w-5 h-5 sm:w-6 sm:h-6 text-success opacity-50" />
            </div>
          </Card>

          {/* Response Rate */}
          <Card className="p-5 sm:p-6 border-0 shadow-sm bg-gradient-to-br from-accent/5 to-transparent">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs text-muted-foreground font-semibold uppercase tracking-wide">Rate</p>
                <p className="text-2xl sm:text-3xl font-bold text-accent mt-2">{responseRate}%</p>
              </div>
              <div className="text-accent opacity-50">
                <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
            </div>
          </Card>
        </div>

        {/* Tabs */}
        <div className="space-y-6">
          <div className="flex gap-2 border-b border-border">
            {[
              { id: 'incoming', label: 'Incoming Doubts', icon: Clock, count: openCount },
              { id: 'answered', label: 'Answered', icon: CheckCircle2, count: resolvedCount },
              { id: 'polls', label: 'Manage Polls', icon: BarChart3, count: polls.length },
            ].map(({ id, label, icon: Icon, count }) => (
              <button
                key={id}
                onClick={() => setActiveTab(id as TabType)}
                className={`flex items-center gap-2 px-4 py-3 font-semibold text-sm border-b-2 transition-all ${
                  activeTab === id
                    ? 'border-primary text-primary'
                    : 'border-transparent text-muted-foreground hover:text-foreground'
                }`}
              >
                <Icon className="w-4 h-4" />
                {label}
                <span className="text-xs bg-muted/50 px-2 py-0.5 rounded-full">{count}</span>
              </button>
            ))}
          </div>

          {/* Incoming Doubts Tab */}
          {activeTab === 'incoming' && (
            <div className="space-y-4">
              {incomingDoubts.length === 0 ? (
                <Card className="p-12 sm:p-16 border-0 shadow-sm text-center bg-gradient-to-br from-secondary/30 to-transparent">
                  <Clock className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-40" />
                  <p className="text-lg text-muted-foreground mb-2">No incoming doubts</p>
                  <p className="text-sm text-muted-foreground">All student doubts have been addressed!</p>
                </Card>
              ) : (
                incomingDoubts.map((doubt) => (
                  <div key={doubt.id}>
                    <DoubtCard 
                      doubt={doubt}
                      isFaculty={true}
                      onResolve={resolveDoubt}
                      onShare={toggleShareDoubt}
                      canShare={true}
                    />
                    {/* Reply Input Section */}
                    <div className="mt-6 space-y-4">
                      <div>
                        <label className="block text-sm font-semibold text-foreground mb-3">
                          Add Your Response
                        </label>
                        <textarea
                          placeholder="Provide a helpful answer to address the student's doubt..."
                          value={replyText[doubt.id] || ''}
                          onChange={(e) => {
                            setReplyText(prev => ({ ...prev, [doubt.id]: e.target.value }))
                            setExpandedReply(doubt.id)
                          }}
                          onFocus={() => setExpandedReply(doubt.id)}
                          disabled={submittingReply === doubt.id}
                          rows={expandedReply === doubt.id ? 4 : 2}
                          maxLength={500}
                          className="w-full px-4 py-3 border border-border rounded-lg text-foreground bg-input placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all resize-none"
                        />
                        <p className="text-xs text-muted-foreground mt-2">
                          {(replyText[doubt.id]?.length || 0)}/500 characters
                        </p>
                      </div>

                      {expandedReply === doubt.id && (
                        <div className="flex gap-3 pt-2 animate-in fade-in slide-in-from-top-2 duration-200">
                          <Button
                            onClick={() => handleReplySubmit(doubt.id, 'Dr. Faculty')}
                            disabled={!replyText[doubt.id]?.trim() || submittingReply === doubt.id}
                            className="flex-1 bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70 font-semibold text-white shadow-lg hover:shadow-xl transition-all"
                          >
                            <Send className="w-4 h-4 mr-2" />
                            {submittingReply === doubt.id ? 'Sending...' : 'Send Reply'}
                          </Button>
                        </div>
                      )}
                    </div>
                  </div>
                ))
              )}
            </div>
          )}

          {/* Answered Doubts Tab */}
          {activeTab === 'answered' && (
            <div className="space-y-4">
              {answeredDoubts.length === 0 ? (
                <Card className="p-12 sm:p-16 border-0 shadow-sm text-center bg-gradient-to-br from-secondary/30 to-transparent">
                  <CheckCircle2 className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-40" />
                  <p className="text-lg text-muted-foreground mb-2">No answered doubts yet</p>
                </Card>
              ) : (
                answeredDoubts.map((doubt) => (
                  <DoubtCard
                    key={doubt.id}
                    doubt={doubt}
                    isFaculty={true}
                    onShare={toggleShareDoubt}
                    canShare={true}
                  />
                ))
              )}
            </div>
          )}

          {/* Polls Tab */}
          {activeTab === 'polls' && (
            <div className="space-y-4">
              <Button
                onClick={() => setShowPollModal(true)}
                className="w-full bg-gradient-to-r from-accent to-accent/80 hover:from-accent/90 hover:to-accent/70 font-semibold text-white h-11"
              >
                <Plus className="w-4 h-4 mr-2" />
                Create New Poll
              </Button>

              {polls.length === 0 ? (
                <Card className="p-12 sm:p-16 border-0 shadow-sm text-center bg-gradient-to-br from-secondary/30 to-transparent">
                  <BarChart3 className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-40" />
                  <p className="text-lg text-muted-foreground mb-2">No polls yet</p>
                  <p className="text-sm text-muted-foreground">Create a poll to engage your students</p>
                </Card>
              ) : (
                polls.map((poll) => (
                  <Card key={poll.id} className="p-6 border-0 shadow-sm">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <h3 className="text-lg font-bold text-foreground">{poll.question}</h3>
                        {poll.description && (
                          <p className="text-sm text-muted-foreground mt-1">{poll.description}</p>
                        )}
                      </div>
                      <button
                        onClick={() => closePoll(poll.id)}
                        disabled={!poll.isActive}
                        className={`px-4 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                          poll.isActive
                            ? 'bg-warning/10 text-warning hover:bg-warning/20'
                            : 'bg-success/10 text-success cursor-default'
                        }`}
                      >
                        {poll.isActive ? 'Close Poll' : 'Closed'}
                      </button>
                    </div>

                    {/* Poll Results */}
                    <PollCard
                      poll={poll}
                      hasVoted={true}
                      onVote={() => {}}
                    />
                  </Card>
                ))
              )}
            </div>
          )}
        </div>

        {/* Poll Creation Modal */}
        <PollCreationModal
          isOpen={showPollModal}
          onClose={() => setShowPollModal(false)}
          onCreatePoll={handleCreatePoll}
        />
      </div>
    </div>
  )
}
