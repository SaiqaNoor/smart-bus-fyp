import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAppSelector } from '../store/hooks';
import type { Role } from '../types';

interface Props {
  /** Roles allowed to see the nested routes */
  allow: Role[];
}

/**
 * - not logged in        -> /login (remembers where the user wanted to go)
 * - logged in, wrong role -> /unauthorized
 * - otherwise            -> renders nested routes
 */
export default function RoleGuard({ allow }: Props) {
  const user = useAppSelector((s) => s.auth.user);
  const location = useLocation();

  if (!user) return <Navigate to="/login" replace state={{ from: location }} />;
  if (!allow.includes(user.role)) return <Navigate to="/unauthorized" replace />;
  return <Outlet />;
}
