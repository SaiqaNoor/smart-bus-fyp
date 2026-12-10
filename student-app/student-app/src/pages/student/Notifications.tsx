import { Card, CardContent, Stack, Typography } from '@mui/material';

/** TODO: load from /api/notifications + FCM foreground messages. */
const sample = [
  { id: 1, title: 'Bus arriving soon', body: 'Route 5 is 2 minutes from your stop.', time: '8:12 AM' },
  { id: 2, title: 'Delay', body: 'Route 3 is running 10 minutes late.', time: 'Yesterday' },
];

export default function Notifications() {
  return (
    <Stack spacing={1.5}>
      <Typography variant="h6">Notifications</Typography>
      {sample.map((n) => (
        <Card key={n.id}>
          <CardContent>
            <Stack direction="row" justifyContent="space-between">
              <Typography fontWeight={700}>{n.title}</Typography>
              <Typography variant="caption" color="text.secondary">
                {n.time}
              </Typography>
            </Stack>
            <Typography variant="body2" color="text.secondary">
              {n.body}
            </Typography>
          </CardContent>
        </Card>
      ))}
    </Stack>
  );
}
