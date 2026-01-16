import { Navigate, Route, Routes } from 'react-router-dom'

import { AboutPage } from '../pages/AboutPage'
import { HomePage } from '../pages/HomePage'
import { LoginPage } from '../pages/LoginPage'
import { SignupPage } from '../pages/SignupPage'
import { GetStartedPage } from '../pages/GetStartedPage'
import { ChatPage } from '../pages/ChatPage'
import { QuestionnairePage } from '../pages/QuestionnairePage'
import { ProcessingPage } from '../pages/ProcessingPage'
import { DashboardPage } from '../pages/DashboardPage'
import { LearningPathPage } from '../pages/LearningPathPage'

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/about" element={<AboutPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/signup" element={<SignupPage />} />
      <Route path="/get-started" element={<GetStartedPage />} />
      <Route path="/chat" element={<ChatPage />} />
      <Route path="/questionnaire" element={<QuestionnairePage />} />
      <Route path="/processing" element={<ProcessingPage />} />
      <Route path="/dashboard" element={<DashboardPage />} />
      <Route path="/learnign-path" element={<Navigate to="/learning-path" replace />} />
      <Route path="/learning-path" element={<LearningPathPage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
