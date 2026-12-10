import { Box, Button, Typography } from '@mui/material';
import LockRoundedIcon from '@mui/icons-material/LockRounded';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { logout } from '../store/authSlice';

export default function Unauthorized() {
  const dispatch = useAppDispatch();
  const user = useAppSelector((s) => s.auth.user);

  return (
    <Box sx={{ minHeight: '100dvh', display: 'grid', placeItems: 'center', p: 3, textAlign: 'center' }}>
      <Box>
        <LockRoundedIcon color="primary" sx={{ fontSize: 64 }} />
        <Typography variant="h5" gutterBottom>
          Access not available
        </Typography>
        <Typography color="text.secondary" sx={{ mb: 3 }}>
          {user
            ? `Your role (${user.role}) cannot open the student interface.`
            : 'Please sign in to continue.'}
        </Typography>
        <Button variant="contained" onClick={() => dispatch(logout())}>
          Back to login
        </Button>
      </Box>
    </Box>
  );
}
