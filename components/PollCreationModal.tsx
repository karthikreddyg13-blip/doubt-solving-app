'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { X, Plus } from 'lucide-react'

interface PollCreationModalProps {
  onCreatePoll: (question: string, description: string) => void
  onClose: () => void
  isOpen: boolean
}

export function PollCreationModal({ onCreatePoll, onClose, isOpen }: PollCreationModalProps) {
  const [question, setQuestion] = useState('')
  const [description, setDescription] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!question.trim()) return

    setIsSubmitting(true)
    setTimeout(() => {
      onCreatePoll(question, description)
      setQuestion('')
      setDescription('')
      setIsSubmitting(false)
      onClose()
    }, 300)
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <Card className="w-full max-w-2xl border-0 shadow-2xl">
        <div className="p-6 sm:p-8">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-2xl font-bold text-foreground">Create a Poll</h3>
            <button
              onClick={onClose}
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Question */}
            <div>
              <label htmlFor="question" className="block text-sm font-semibold text-foreground mb-3">
                Poll Question
              </label>
              <Input
                id="question"
                placeholder="What would you like to ask?"
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                maxLength={150}
                disabled={isSubmitting}
                className="w-full h-11 input-base"
              />
              <p className="text-xs text-muted-foreground mt-2">{question.length}/150</p>
            </div>

            {/* Description */}
            <div>
              <label htmlFor="description" className="block text-sm font-semibold text-foreground mb-3">
                Description (Optional)
              </label>
              <textarea
                id="description"
                placeholder="Add context for your poll..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                maxLength={300}
                rows={3}
                disabled={isSubmitting}
                className="w-full px-4 py-3 border border-border rounded-lg text-foreground bg-input placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all resize-none"
              />
              <p className="text-xs text-muted-foreground mt-2">{description.length}/300</p>
            </div>

            {/* Fixed Options Info */}
            <div className="bg-secondary/30 border border-border rounded-lg p-4">
              <p className="text-sm font-semibold text-foreground mb-2">Response Options</p>
              <div className="space-y-2">
                <p className="text-sm text-foreground/80 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-primary"></span>
                  Yes
                </p>
                <p className="text-sm text-foreground/80 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-primary"></span>
                  No
                </p>
                <p className="text-sm text-foreground/80 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-primary"></span>
                  Not Sure
                </p>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-3 pt-4">
              <Button
                type="submit"
                disabled={isSubmitting || !question.trim()}
                className="flex-1 bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70 font-semibold text-white"
              >
                {isSubmitting ? 'Creating...' : 'Create Poll'}
              </Button>
              <Button
                type="button"
                onClick={onClose}
                disabled={isSubmitting}
                variant="outline"
                className="flex-1 font-semibold"
              >
                Cancel
              </Button>
            </div>
          </form>
        </div>
      </Card>
    </div>
  )
}
