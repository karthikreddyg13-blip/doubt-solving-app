'use client'

import React, { createContext, useContext, useState } from 'react'

export interface Doubt {
  id: string
  studentId: string
  title: string
  description: string
  subject: string
  status: 'open' | 'resolved'
  isShared: boolean
  createdAt: Date
  replies?: {
    id: string
    facultyName: string
    message: string
    createdAt: Date
  }[]
}

export interface Poll {
  id: string
  createdBy: string
  question: string
  description?: string
  voters: string[] // student IDs who voted
  votes: {
    yes: number
    no: number
    notSure: number
  }
  createdAt: Date
  isActive: boolean
}

interface DoubtsContextType {
  doubts: Doubt[]
  polls: Poll[]
  addDoubt: (title: string, description: string, subject: string, studentId: string) => void
  resolveDoubt: (doubtId: string) => void
  addReply: (doubtId: string, facultyName: string, message: string) => void
  toggleShareDoubt: (doubtId: string) => void
  createPoll: (question: string, description: string, createdBy: string) => void
  votePoll: (pollId: string, vote: 'yes' | 'no' | 'notSure', studentId: string) => void
  closePoll: (pollId: string) => void
}

const DoubtsContext = createContext<DoubtsContextType | undefined>(undefined)

// Initial sample doubts
const INITIAL_DOUBTS: Doubt[] = [
  {
    id: '1',
    studentId: 'student1',
    title: 'Integration by parts',
    description: 'How do we handle integration by parts with trigonometric functions? Confused about the LIATE rule here.',
    subject: 'Calculus',
    status: 'open',
    isShared: true,
    createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000),
    replies: [
      {
        id: 'r1',
        facultyName: 'Dr. Patel',
        message: 'Great question! Remember LIATE: Logarithmic > Inverse trig > Algebraic > Trigonometric > Exponential. Apply this order when choosing u and dv.',
        createdAt: new Date(Date.now() - 1 * 60 * 60 * 1000),
      },
    ],
  },
  {
    id: '2',
    studentId: 'student2',
    title: 'React hooks lifecycle',
    description: 'When exactly does useEffect cleanup run? Before or after the component unmounts?',
    subject: 'Web Development',
    status: 'open',
    isShared: true,
    createdAt: new Date(Date.now() - 4 * 60 * 60 * 1000),
  },
  {
    id: '3',
    studentId: 'student3',
    title: 'Newton\'s Third Law Application',
    description: 'In the rocket propulsion example, how do we handle the mass change over time?',
    subject: 'Physics',
    status: 'resolved',
    isShared: true,
    createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
    replies: [
      {
        id: 'r2',
        facultyName: 'Prof. Gupta',
        message: 'This is handled through the Tsiolkovsky rocket equation which accounts for variable mass.',
        createdAt: new Date(Date.now() - 22 * 60 * 60 * 1000),
      },
    ],
  },
]

const INITIAL_POLLS: Poll[] = [
  {
    id: 'p1',
    createdBy: 'faculty1',
    question: 'Are you comfortable with the current pace of the course?',
    description: 'Your feedback helps us improve the learning experience',
    votes: { yes: 12, no: 3, notSure: 5 },
    voters: ['student1', 'student2', 'student3'],
    createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000),
    isActive: true,
  },
]

export function DoubtsProvider({ children }: { children: React.ReactNode }) {
  const [doubts, setDoubts] = useState<Doubt[]>(INITIAL_DOUBTS)
  const [polls, setPolls] = useState<Poll[]>(INITIAL_POLLS)

  const addDoubt = (title: string, description: string, subject: string, studentId: string) => {
    const newDoubt: Doubt = {
      id: Math.random().toString(36).substr(2, 9),
      studentId,
      title,
      description,
      subject,
      status: 'open',
      isShared: false,
      createdAt: new Date(),
      replies: [],
    }
    setDoubts([newDoubt, ...doubts])
  }

  const resolveDoubt = (doubtId: string) => {
    setDoubts(doubts.map(d => d.id === doubtId ? { ...d, status: 'resolved' } : d))
  }

  const addReply = (doubtId: string, facultyName: string, message: string) => {
    setDoubts(doubts.map(d => {
      if (d.id === doubtId) {
        return {
          ...d,
          replies: [
            ...(d.replies || []),
            {
              id: Math.random().toString(36).substr(2, 9),
              facultyName,
              message,
              createdAt: new Date(),
            },
          ],
        }
      }
      return d
    }))
  }

  const toggleShareDoubt = (doubtId: string) => {
    setDoubts(doubts.map(d => d.id === doubtId ? { ...d, isShared: !d.isShared } : d))
  }

  const createPoll = (question: string, description: string, createdBy: string) => {
    const newPoll: Poll = {
      id: Math.random().toString(36).substr(2, 9),
      createdBy,
      question,
      description,
      votes: { yes: 0, no: 0, notSure: 0 },
      voters: [],
      createdAt: new Date(),
      isActive: true,
    }
    setPolls([newPoll, ...polls])
  }

  const votePoll = (pollId: string, vote: 'yes' | 'no' | 'notSure', studentId: string) => {
    setPolls(polls.map(p => {
      if (p.id === pollId && !p.voters.includes(studentId)) {
        return {
          ...p,
          votes: {
            ...p.votes,
            [vote]: p.votes[vote] + 1,
          },
          voters: [...p.voters, studentId],
        }
      }
      return p
    }))
  }

  const closePoll = (pollId: string) => {
    setPolls(polls.map(p => p.id === pollId ? { ...p, isActive: false } : p))
  }

  return (
    <DoubtsContext.Provider value={{ doubts, polls, addDoubt, resolveDoubt, addReply, toggleShareDoubt, createPoll, votePoll, closePoll }}>
      {children}
    </DoubtsContext.Provider>
  )
}

export function useDoubts() {
  const context = useContext(DoubtsContext)
  if (context === undefined) {
    throw new Error('useDoubts must be used within DoubtsProvider')
  }
  return context
}
