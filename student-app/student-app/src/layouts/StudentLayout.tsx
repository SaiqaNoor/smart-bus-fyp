import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import {
  AppBar,
  BottomNavigation,
  BottomNavigationAction,
  Box,
  IconButton,
  Paper,
  Toolbar,
  Typography,
} from '@mui/material';
import MapRoundedIcon from '@mui/icons-material/MapRounded';
import NotificationsRoundedIcon from '@mui/icons-material/NotificationsRounded';
import StarRoundedIcon from '@mui/icons-material/StarRounded';
import HistoryRoundedIcon from '@mui/icons-material/HistoryRounded';
import PersonRoundedIcon from '@mui/icons-material/PersonRounded';
import DirectionsBusRoundedIcon from '@mui/icons-material/DirectionsBusRounded';
import LogoutRoundedIcon from '@mui/icons-material/LogoutRounded';
import { useAppDispatch } from '../store/hooks';
import { logout } from '../store/authSlice';

const tabs = [
  { label: 'Live', path: '/student', icon: <MapRoundedIcon /> },
  { label: 'Alerts', path: '/student/notifications', icon: <NotificationsRoundedIcon /> },
  { label: 'Favorites', path: '/student/favorites', icon: <StarRoundedIcon /> },
  { label: 'History', path: '/student/history', icon: <HistoryRoundedIcon /> },
  { label: 'Profile', path: '/student/profile', icon: <PersonRoundedIcon /> },
];

export default function StudentLayout() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  const current = tabs.findIndex((t) =>
    t.path === '/student' ? pathname === '/student' : pathname.startsWith(t.path),
  );

  return (
    <Box
      sx={{
        minHeight: '100dvh',
        display: 'flex',
        flexDirection: 'column',
        maxWidth: 480,
        mx: 'auto',
        bgcolor: 'background.default',
      }}
    >
      <AppBar position="sticky" color="primary">
        <Toolbar>
          <DirectionsBusRoundedIcon sx={{ mr: 1 }} />
          <Typography variant="h6" sx={{ flexGrow: 1 }}>
            Smart Bus
          </Typography>
          <IconButton
            color="inherit"
            aria-label="Log out"
            onClick={() => dispatch(logout())}
          >
            <LogoutRoundedIcon />
          </IconButton>
        </Toolbar>
      </AppBar>

      <Box component="main" sx={{ flex: 1, p: 2, pb: 10 }}>
        <Outlet />
      </Box>

      <Paper
        elevation={8}
        sx={{
          position: 'fixed',
          bottom: 0,
          left: '50%',
          transform: 'translateX(-50%)',
          width: '100%',
          maxWidth: 480,
          zIndex: (t) => t.zIndex.appBar,
        }}
      >
        <BottomNavigation
          showLabels
          value={current === -1 ? 0 : current}
          onChange={(_, i) => navigate(tabs[i].path)}
        >
          {tabs.map((t) => (
            <BottomNavigationAction key={t.path} label={t.label} icon={t.icon} />
          ))}
        </BottomNavigation>
      </Paper>
    </Box>
  );
}
