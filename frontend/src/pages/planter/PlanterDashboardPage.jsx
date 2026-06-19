import { Grid, Paper, Typography } from '@mui/material'
import PageContainer from '../../components/common/PageContainer'
import SectionTitle from '../../components/common/SectionTitle'

const PlanterDashboardPage = () => (
  <PageContainer>
    <SectionTitle title="Planter Dashboard" subtitle="Monitor your plantations, update your profile, and connect with supporters." />
    <Grid container spacing={3}>
      <Grid item xs={12} md={6}>
        <Paper sx={{ p: 3, minHeight: 220 }}>
          <Typography variant="h6">Overview</Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mt: 2 }}>
            Placeholder content for planter dashboard metrics and activity feed.
          </Typography>
        </Paper>
      </Grid>
      <Grid item xs={12} md={6}>
        <Paper sx={{ p: 3, minHeight: 220 }}>
          <Typography variant="h6">Projects</Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mt: 2 }}>
            Add your plantation projects and manage supporter engagement from here.
          </Typography>
        </Paper>
      </Grid>
    </Grid>
  </PageContainer>
)

export default PlanterDashboardPage
