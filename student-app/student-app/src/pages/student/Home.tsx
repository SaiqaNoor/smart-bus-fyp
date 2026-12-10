import { Box, Card, CardContent, Chip, Stack, Typography } from '@mui/material';
import AccessTimeRoundedIcon from '@mui/icons-material/AccessTimeRounded';
import { useAppSelector } from '../../store/hooks';

/**
 * Live tracking screen.
 * TODO: replace the placeholder map with MapLibre + Socket.IO live positions,
 * route/stop selector and real ETA from the backend.
 */
export default function Home() {
  const user = useAppSelector((s) => s.auth.user);

  return (
    <Stack spacing={2}>
      <Typography variant="h6">Hi, {user?.name} 👋</Typography>

      <Box
        sx={{
          height: 260,
          borderRadius: 4,
          display: 'grid',
          placeItems: 'center',
          color: 'primary.dark',
          bgcolor: '#DCEFE3',
          border: '1px dashed',
          borderColor: 'primary.light',
        }}
      >
        <Typography>Live map goes here (MapLibre)</Typography>
      </Box>

      <Card>
        <CardContent>
          <Stack direction="row" justifyContent="space-between" alignItems="center">
            <Box>
              <Typography fontWeight={700}>Route 5 - Main Gate</Typography>
              <Typography variant="body2" color="text.secondary">
                Next stop: Johar Mor
              </Typography>
            </Box>
            <Chip
              icon={<AccessTimeRoundedIcon />}
              label="8 min"
              color="primary"
              sx={{ fontWeight: 700 }}
            />
          </Stack>
        </CardContent>
      </Card>
    </Stack>
  );
}
