import { Navigate, Route, Routes } from 'react-router-dom'

import StepCourses from '@/pages/StepCourses'
import StepLayout from '@/pages/StepLayout'
import StepLearning_path from '@/pages/StepLearning_path'
import { TechDashboardPage } from '@/pages/TechDashboardPage'
import StepHome from '@/pages/StepHome'
import { LoginShowcasePage } from '@/pages/LoginShowcasePage'

export function AppRoutes() {
  return (
    <Routes>
      {/* Login Showcase - Standalone page for previewing login variants */}
      <Route path="/login" element={<LoginShowcasePage />} />

      <Route element={<StepLayout />}>
        <Route path="/td" element={<StepHome />} />
        <Route path="/" element={<TechDashboardPage />} />
        <Route path="/courses" element={<StepCourses />} />
        <Route path="/learning-path" element={<StepLearning_path />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
