import { Card, CardContent, Grid, Skeleton, Stack } from '@mui/material'

interface AnimeGridSkeletonProps {
  items?: number
}

export const AnimeGridSkeleton = ({ items = 12 }: AnimeGridSkeletonProps) => (
  <Grid container spacing={3}>
    {Array.from({ length: items }).map((_, index) => (
      <Grid item xs={12} sm={6} md={4} lg={3} key={index}>
        <Card
          sx={{
            height: '100%',
            background: (theme) =>
              `linear-gradient(135deg, ${theme.palette.background.paper}, ${theme.palette.background.default})`,
          }}
        >
          <Skeleton variant="rectangular" height={260} animation="wave" />
          <CardContent>
            <Stack spacing={1.5}>
              <Skeleton variant="text" width="80%" />
              <Skeleton variant="text" width="90%" />
              <Skeleton variant="rounded" width="60%" height={24} />
            </Stack>
          </CardContent>
        </Card>
      </Grid>
    ))}
  </Grid>
)
