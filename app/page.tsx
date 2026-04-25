'use client'

import { useAuth } from '@/context/AuthContext'
import { LoginPage } from '@/components/LoginPage'
import { Header } from '@/components/Header'
import { StudentDashboard } from '@/components/StudentDashboard'
import { FacultyDashboard } from '@/components/FacultyDashboard'

export default function Home() {
  const { user } = useAuth()

  if (!user) {
    return <LoginPage />
  }

  return (
    <>
      <Header />
      {user.role === 'student' ? <StudentDashboard /> : <FacultyDashboard />}
    </>
  )
}
