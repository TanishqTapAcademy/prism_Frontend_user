import { Navigate, Route, Routes } from 'react-router-dom'

import { AboutPage } from '../pages/AboutPage'
import { HomePage } from '../pages/HomePage'
import { LoginPage } from '../pages/LoginPage'
import { SignupPage } from '../pages/SignupPage'
import { GetStartedPage } from '../pages/GetStartedPage'
import { ChatPage } from '../pages/ChatPage'
import { QuestionnairePage } from '../pages/QuestionnairePage'
import { ProcessingPage } from '../pages/ProcessingPage'
import { ModulesPage } from '../pages/ModulesPage'
import { ModulesPageV2 } from '../pages/ModulesPageV2'
import { ModulesPageV3 } from '../pages/ModulesPageV3'
import { ModulesPageV4 } from '../pages/ModulesPageV4'
import { DashboardPage } from '../pages/DashboardPage'
import { DashboardHome } from '../pages/DashboardHome'
import { LearningPathPage } from '../pages/LearningPathPage'
import StepHome from '../pages/StepHome'

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/home" element={<StepHome />} />
      <Route path="/" element={<HomePage />} />
      <Route path="/about" element={<AboutPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/signup" element={<SignupPage />} />
      <Route path="/get-started" element={<GetStartedPage />} />
      <Route path="/chat" element={<ChatPage />} />
      <Route path="/questionnaire" element={<QuestionnairePage />} />
      <Route path="/processing" element={<ProcessingPage />} />
      <Route path="/modules" element={<ModulesPage />} />
      <Route path="/modules/v2" element={<ModulesPageV2 />} />
      <Route path="/modules/v3" element={<ModulesPageV3 />} />
      <Route path="/modules/v4" element={<ModulesPageV4 />} />
      <Route path="/dashboard" element={<DashboardPage />} />
      <Route path="/dashboard-home" element={<DashboardHome />} />
      <Route path="/learnign-path" element={<Navigate to="/learning-path" replace />} />
      <Route path="/learning-path" element={<LearningPathPage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
