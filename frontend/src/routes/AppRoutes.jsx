import { Navigate, Route, Routes } from 'react-router-dom'
import routePaths from '../utils/routePaths'
import PublicLayout from '../components/layout/PublicLayout'
import DashboardLayout from '../components/layout/DashboardLayout'
import HomePage from '../pages/public/HomePage'
import RoleSelectionPage from '../pages/public/RoleSelectionPage'
import LoginPage from '../pages/auth/LoginPage'
import RegisterPage from '../pages/auth/RegisterPage'
import PlanterDashboardPage from '../pages/planter/PlanterDashboardPage'
import PlanterProfilePage from '../pages/planter/PlanterProfilePage'
import SupporterDashboardPage from '../pages/supporter/SupporterDashboardPage'
import AdminDashboardPage from '../pages/admin/AdminDashboardPage'

function AppRoutes() {
  return (
    <Routes>
      <Route path={routePaths.home} element={<PublicLayout />}>
        <Route index element={<HomePage />} />
        <Route path={routePaths.roleSelection.slice(1)} element={<RoleSelectionPage />} />
        <Route path={routePaths.login.slice(1)} element={<LoginPage />} />
        <Route path={routePaths.register.slice(1)} element={<RegisterPage />} />
      </Route>

      <Route path="/planter" element={<DashboardLayout />}> 
        <Route path="dashboard" element={<PlanterDashboardPage />} />
        <Route path="profile" element={<PlanterProfilePage />} />
      </Route>

      <Route path="/supporter" element={<DashboardLayout />}> 
        <Route path="dashboard" element={<SupporterDashboardPage />} />
      </Route>

      <Route path="/admin" element={<DashboardLayout />}> 
        <Route path="dashboard" element={<AdminDashboardPage />} />
      </Route>

      <Route path="*" element={<Navigate to={routePaths.home} replace />} />
    </Routes>
  )
}

export default AppRoutes
