import { useState } from 'react';
import type { FormEvent } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import {
  Alert,
  Box,
  Button,
  CircularProgress,
  Stack,
  TextField,
  Typography,
} from '@mui/material';
import DirectionsBusRoundedIcon from '@mui/icons-material/DirectionsBusRounded';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { clearError, login } from '../store/authSlice';

export default function Login() {
  const dispatch = useAppDispatch();
  const location = useLocation();
  const { user, status, error } = useAppSelector((s) => s.auth);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  if (user) {
    const from = (location.state as { from?: { pathname: string } } | null)?.from?.pathname;
    return <Navigate to={from ?? '/'} replace />;
  }

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    dispatch(login({ email: email.trim(), password }));
  };

  return (
    <Box
      sx={{
        minHeight: '100dvh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        maxWidth: 420,
        mx: 'auto',
        p: 3,
      }}
    >
      <Stack alignItems="center" spacing={1} sx={{ mb: 4 }}>
        <Box
          sx={{
            width: 72,
            height: 72,
            borderRadius: 4,
            display: 'grid',
            placeItems: 'center',
            color: '#fff',
            backgroundImage: (t) =>
              `linear-gradient(135deg, ${t.palette.primary.dark}, ${t.palette.primary.light})`,
          }}
        >
          <DirectionsBusRoundedIcon fontSize="large" />
        </Box>
        <Typography variant="h5">Smart University Bus</Typography>
        <Typography color="text.secondary">Sign in to track your bus</Typography>
      </Stack>

      <form onSubmit={onSubmit}>
        <Stack spacing={2}>
          {error && (
            <Alert severity="error" onClose={() => dispatch(clearError())}>
              {error}
            </Alert>
          )}
          <TextField
            label="University email"
            type="email"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <TextField
            label="Password"
            type="password"
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <Button type="submit" variant="contained" size="large" disabled={status === 'loading'}>
            {status === 'loading' ? <CircularProgress size={24} color="inherit" /> : 'Sign in'}
          </Button>
          <Typography variant="caption" color="text.secondary" textAlign="center">
            Demo: any email + 4+ char password. Emails starting with "driver" or "admin"
            get that role and are blocked from the student screens.
          </Typography>
        </Stack>
      </form>
    </Box>
  );
}
