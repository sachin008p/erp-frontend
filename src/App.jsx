import { Navigate, Route, Routes } from 'react-router-dom';
import AppLayout from './layouts/AppLayout';
import ProtectedRoute from './components/ProtectedRoute';
import LoginPage from './pages/LoginPage';
import ForgotPasswordPage from './pages/ForgotPasswordPage';
import DashboardPage from './pages/DashboardPage';
import ModuleRendererPage from './pages/ModuleRendererPage';
import ReportsPage from './pages/ReportsPage';
import SettingsPage from './pages/SettingsPage';
import ProfilePage from './pages/ProfilePage';

const App = () => {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/forgot-password" element={<ForgotPasswordPage />} />
      <Route path="/" element={<ProtectedRoute><AppLayout /></ProtectedRoute>}>
        <Route index element={<DashboardPage />} />
        <Route path="students" element={<ModuleRendererPage moduleKey="students" />} />
        <Route path="staff" element={<ModuleRendererPage moduleKey="staff" />} />
        <Route path="admissions" element={<ModuleRendererPage moduleKey="admissions" />} />
        <Route path="courses" element={<ModuleRendererPage moduleKey="courses" />} />
        <Route path="attendance" element={<ModuleRendererPage moduleKey="attendance" />} />
        <Route path="fees" element={<ModuleRendererPage moduleKey="fees" />} />
        <Route path="examinations" element={<ModuleRendererPage moduleKey="exams" />} />
        <Route path="library" element={<ModuleRendererPage moduleKey="library" />} />
        <Route path="transport" element={<ModuleRendererPage moduleKey="transport" />} />
        <Route path="hostel" element={<ModuleRendererPage moduleKey="hostel" />} />
        <Route path="notice-board" element={<ModuleRendererPage moduleKey="notices" />} />
        <Route path="events" element={<ModuleRendererPage moduleKey="events" />} />
        <Route path="reports" element={<ReportsPage />} />
        <Route path="settings" element={<SettingsPage />} />
        <Route path="profile" element={<ProfilePage />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};

export default App;
