import { Card, CardContent, Stack, Typography } from '@mui/material';

/** TODO: favorite stops/routes (Redux slice + backend). */
export default function Favorites() {
  return (
    <Stack spacing={1.5}>
      <Typography variant="h6">Favorite stops</Typography>
      <Card>
        <CardContent>
          <Typography color="text.secondary">No favorites yet.</Typography>
        </CardContent>
      </Card>
    </Stack>
  );
}
