import { Navigate, Route, Routes } from 'react-router-dom';
import RoleGuard from './RoleGuard';
import StudentLayout from '../layouts/StudentLayout';
import Login from '../pages/Login';
import Unauthorized from '../pages/Unauthorized';
import Home from '../pages/student/Home';
import Notifications from '../pages/student/Notifications';
import Favorites from '../pages/student/Favorites';
import History from '../pages/student/History';
import Profile from '../pages/student/Profile';
import { useAppSelector } from '../store/hooks';

/** Where each role lands after login */
function RoleHome() {
  const user = useAppSelector((s) => s.auth.user);
  if (!user) return <Navigate to="/login" replace />;
  if (user.role === 'student') return <Navigate to="/student" replace />;
  return <Navigate to="/unauthorized" replace />; // driver/admin UIs are built by teammates
}

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/unauthorized" element={<Unauthorized />} />

      {/* Student interface */}
      <Route element={<RoleGuard allow={['student']} />}>
        <Route path="/student" element={<StudentLayout />}>
          <Route index element={<Home />} />
          <Route path="notifications" element={<Notifications />} />
          <Route path="favorites" element={<Favorites />} />
          <Route path="history" element={<History />} />
          <Route path="profile" element={<Profile />} />
        </Route>
      </Route>

      <Route path="/" element={<RoleHome />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
