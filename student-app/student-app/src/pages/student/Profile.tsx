import { Avatar, Button, Card, CardContent, Stack, Typography } from '@mui/material';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { logout } from '../../store/authSlice';

export default function Profile() {
  const dispatch = useAppDispatch();
  const user = useAppSelector((s) => s.auth.user);

  return (
    <Stack spacing={2}>
      <Typography variant="h6">Profile</Typography>
      <Card>
        <CardContent>
          <Stack direction="row" spacing={2} alignItems="center">
            <Avatar sx={{ bgcolor: 'primary.main', width: 56, height: 56 }}>
              {user?.name?.[0]?.toUpperCase()}
            </Avatar>
            <div>
              <Typography fontWeight={700}>{user?.name}</Typography>
              <Typography variant="body2" color="text.secondary">
                {user?.email}
              </Typography>
            </div>
          </Stack>
        </CardContent>
      </Card>
      <Button variant="outlined" color="primary" onClick={() => dispatch(logout())}>
        Log out
      </Button>
    </Stack>
  );
}
