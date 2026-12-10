import { Card, CardContent, Stack, Typography } from '@mui/material';

/** TODO: boarding / trip history from /api/trips/history. */
export default function History() {
  return (
    <Stack spacing={1.5}>
      <Typography variant="h6">Trip history</Typography>
      <Card>
        <CardContent>
          <Typography color="text.secondary">No trips yet.</Typography>
        </CardContent>
      </Card>
    </Stack>
  );
}
