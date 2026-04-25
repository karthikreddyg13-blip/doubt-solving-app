'use client'

import { useState } from 'react'
import { useAuth } from '@/context/AuthContext'
import { useDoubts } from '@/context/DoubtsContext'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { DoubtCard } from './DoubtCard'
import { PollCard } from './PollCard'
import { PollCreationModal } from './PollCreationModal'
import { Send, Plus, MessageSquare, Lightbulb, TrendingUp, BarChart3 } from 'lucide-react'

const SUBJECTS = ['Mathematics', 'Physics', 'Chemistry', 'Biology', 'Web Development', 'Data Science', 'Other']

type TabType = 'my-doubts' | 'shared' | 'polls'

export function StudentDashboard() {
  const { user } = useAuth()
  const { doubts, polls, addDoubt, toggleShareDoubt, votePoll, createPoll } = useDoubts()
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [subject, setSubject] = useState('Mathematics')
  const [showForm, setShowForm] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [activeTab, setActiveTab] = useState<TabType>('my-doubts')
  const [showPollModal, setShowPollModal] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!title.trim() || !description.trim()) {
      return
    }

    setIsSubmitting(true)
    setTimeout(() => {
      addDoubt(title, description, subject, user!.id)
      setTitle('')
      setDescription('')
      setSubject('Mathematics')
      setShowForm(false)
      setIsSubmitting(false)
    }, 300)
  }

  const handleCreatePoll = (question: string, description: string) => {
    createPoll(question, description, user!.id)
  }

  const handleVotePoll = (pollId: string, vote: 'yes' | 'no' | 'notSure') => {
    votePoll(pollId, vote, user!.id)
  }

  const myDoubts = doubts.filter(d => d.studentId === user?.id)
  const sharedDoubts = doubts.filter(d => d.isShared && d.studentId !== user?.id)
  const allDoubts = doubts
  const resolvedCount = allDoubts.filter(d => d.status === 'resolved').length
  const openCount = allDoubts.filter(d => d.status === 'open').length
  const votedPolls = polls.filter(p => p.voters.includes(user!.id))

  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-blue-50/30 to-white">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        {/* Welcome Section */}
        <div className="mb-10">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-2">
            Welcome back, <span className="text-primary">{user?.name}</span>
          </h2>
          <p className="text-base text-muted-foreground">Get instant answers to your academic questions</p>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-10">
          <Card className="p-4 sm:p-6 border-0 shadow-sm bg-gradient-to-br from-primary/5 to-transparent">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs text-muted-foreground font-semibold uppercase tracking-wide">Total Doubts</p>
                <p className="text-2xl sm:text-3xl font-bold text-foreground mt-2">{allDoubts.length}</p>
              </div>
              <Lightbulb className="w-5 h-5 sm:w-6 sm:h-6 text-primary opacity-50" />
            </div>
          </Card>

          <Card className="p-4 sm:p-6 border-0 shadow-sm bg-gradient-to-br from-warning/5 to-transparent">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs text-muted-foreground font-semibold uppercase tracking-wide">Open</p>
                <p className="text-2xl sm:text-3xl font-bold text-warning mt-2">{openCount}</p>
              </div>
              <MessageSquare className="w-5 h-5 sm:w-6 sm:h-6 text-warning opacity-50" />
            </div>
          </Card>

          <Card className="p-4 sm:p-6 border-0 shadow-sm bg-gradient-to-br from-success/5 to-transparent">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs text-muted-foreground font-semibold uppercase tracking-wide">Resolved</p>
                <p className="text-2xl sm:text-3xl font-bold text-success mt-2">{resolvedCount}</p>
              </div>
              <TrendingUp className="w-5 h-5 sm:w-6 sm:h-6 text-success opacity-50" />
            </div>
          </Card>
        </div>

        {/* Post Doubt Section */}
        <div className="mb-10">
          {!showForm ? (
            <Card className="p-0 border-0 shadow-md overflow-hidden bg-gradient-to-r from-primary/10 via-accent/5 to-primary/10 hover:shadow-lg transition-all">
              <button
                onClick={() => setShowForm(true)}
                className="w-full px-6 py-5 sm:py-6 text-left flex items-center gap-3 group"
              >
                <Plus className="w-5 h-5 text-primary group-hover:scale-110 transition-transform" />
                <span className="text-muted-foreground group-hover:text-foreground transition-colors">
                  Ask a new doubt...
                </span>
              </button>
            </Card>
          ) : (
            <Card className="p-6 sm:p-8 shadow-xl border-0">
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Title Input */}
                <div>
                  <label htmlFor="title" className="block text-sm font-semibold text-foreground mb-3">
                    Doubt Title
                  </label>
                  <Input
                    id="title"
                    placeholder="What topic is confusing you?"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    maxLength={100}
                    disabled={isSubmitting}
                    className="w-full h-11 input-base"
                  />
                  <p className="text-xs text-muted-foreground mt-2">{title.length}/100 characters</p>
                </div>

                {/* Description Textarea */}
                <div>
                  <label htmlFor="description" className="block text-sm font-semibold text-foreground mb-3">
                    Detailed Description
                  </label>
                  <textarea
                    id="description"
                    placeholder="Provide context, what you've tried, and why you're stuck..."
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    maxLength={500}
                    rows={5}
                    disabled={isSubmitting}
                    className="w-full px-4 py-3 border border-border rounded-lg text-foreground bg-input placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all resize-none"
                  />
                  <p className="text-xs text-muted-foreground mt-2">{description.length}/500 characters</p>
                </div>

                {/* Subject Select */}
                <div>
                  <label htmlFor="subject" className="block text-sm font-semibold text-foreground mb-3">
                    Subject
                  </label>
                  <select
                    id="subject"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    disabled={isSubmitting}
                    className="w-full px-4 py-2.5 border border-border rounded-lg text-foreground bg-input focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all font-medium"
                  >
                    {SUBJECTS.map(s => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3 pt-4">
                  <Button
                    type="submit"
                    disabled={isSubmitting || !title.trim() || !description.trim()}
                    className="flex-1 h-11 bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70 font-semibold text-white shadow-lg hover:shadow-xl transition-all"
                  >
                    <Send className="w-4 h-4 mr-2" />
                    Post Doubt
                  </Button>
                  <Button
                    type="button"
                    onClick={() => setShowForm(false)}
                    variant="outline"
                    disabled={isSubmitting}
                    className="flex-1 h-11 font-semibold hover:bg-secondary"
                  >
                    Cancel
                  </Button>
                </div>
              </form>
            </Card>
          )}
        </div>

        {/* Tabs */}
        <div className="space-y-6">
          <div className="flex gap-2 border-b border-border">
            {[
              { id: 'my-doubts', label: 'My Doubts', icon: MessageSquare },
              { id: 'shared', label: 'Shared Doubts', icon: Lightbulb },
              { id: 'polls', label: 'Active Polls', icon: BarChart3 },
            ].map(({ id, label, icon: Icon }) => (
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
              </button>
            ))}
          </div>

          {/* My Doubts Tab */}
          {activeTab === 'my-doubts' && (
            <div className="space-y-4">
              {myDoubts.length === 0 ? (
                <Card className="p-12 sm:p-16 border-0 shadow-sm text-center bg-gradient-to-br from-secondary/30 to-transparent">
                  <MessageSquare className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-40" />
                  <p className="text-lg text-muted-foreground mb-2">No doubts yet</p>
                  <p className="text-sm text-muted-foreground">Ask your first question to get started</p>
                </Card>
              ) : (
                myDoubts.map((doubt) => (
                  <DoubtCard 
                    key={doubt.id} 
                    doubt={doubt}
                  />
                ))
              )}
            </div>
          )}

          {/* Shared Doubts Tab */}
          {activeTab === 'shared' && (
            <div className="space-y-4">
              {sharedDoubts.length === 0 ? (
                <Card className="p-12 sm:p-16 border-0 shadow-sm text-center bg-gradient-to-br from-secondary/30 to-transparent">
                  <Lightbulb className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-40" />
                  <p className="text-lg text-muted-foreground mb-2">No shared doubts yet</p>
                  <p className="text-sm text-muted-foreground">Check back later for shared questions from other students</p>
                </Card>
              ) : (
                sharedDoubts.map((doubt) => (
                  <DoubtCard key={doubt.id} doubt={doubt} />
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
                Create Poll
              </Button>

              {polls.length === 0 ? (
                <Card className="p-12 sm:p-16 border-0 shadow-sm text-center bg-gradient-to-br from-secondary/30 to-transparent">
                  <BarChart3 className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-40" />
                  <p className="text-lg text-muted-foreground mb-2">No polls yet</p>
                  <p className="text-sm text-muted-foreground">Create a poll to engage your classmates</p>
                </Card>
              ) : (
                polls.map((poll) => (
                  <PollCard
                    key={poll.id}
                    poll={poll}
                    hasVoted={poll.voters.includes(user!.id)}
                    onVote={(vote) => handleVotePoll(poll.id, vote)}
                  />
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
