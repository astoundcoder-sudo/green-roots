import { Grid, Paper, Typography } from '@mui/material'
import PageContainer from '../../components/common/PageContainer'
import SectionTitle from '../../components/common/SectionTitle'

const PlanterProfilePage = () => (
  <PageContainer>
    <SectionTitle title="Planter Profile" subtitle="Manage your public profile and showcase your planting mission." />
    <Grid container spacing={3}>
      <Grid item xs={12} md={8}>
        <Paper sx={{ p: 3 }}>
          <Typography variant="h6">Profile Overview</Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mt: 2 }}>
            Placeholder content for planter profile details, biography, and location.
          </Typography>
        </Paper>
      </Grid>
      <Grid item xs={12} md={4}>
        <Paper sx={{ p: 3 }}>
          <Typography variant="h6">Quick Actions</Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mt: 2 }}>
            Update your planting credentials, contact preferences, and availability.
          </Typography>
        </Paper>
      </Grid>
    </Grid>
  </PageContainer>
)

export default PlanterProfilePage
