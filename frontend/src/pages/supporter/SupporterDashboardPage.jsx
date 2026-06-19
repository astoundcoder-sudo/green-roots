import { Grid, Paper, Typography } from '@mui/material'
import PageContainer from '../../components/common/PageContainer'
import SectionTitle from '../../components/common/SectionTitle'

const SupporterDashboardPage = () => (
  <PageContainer>
    <SectionTitle title="Supporter Dashboard" subtitle="Discover planting campaigns and support the causes you care about." />
    <Grid container spacing={3}>
      <Grid item xs={12} md={6}>
        <Paper sx={{ p: 3, minHeight: 220 }}>
          <Typography variant="h6">Explore Campaigns</Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mt: 2 }}>
            Placeholder content for supporter campaign discovery and impact tracking.
          </Typography>
        </Paper>
      </Grid>
      <Grid item xs={12} md={6}>
        <Paper sx={{ p: 3, minHeight: 220 }}>
          <Typography variant="h6">Contribution Summary</Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mt: 2 }}>
            Placeholder content for supporter donation history and activity updates.
          </Typography>
        </Paper>
      </Grid>
    </Grid>
  </PageContainer>
)

export default SupporterDashboardPage
