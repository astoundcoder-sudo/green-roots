import { Grid, Paper, Typography } from '@mui/material'
import PageContainer from '../../components/common/PageContainer'
import SectionTitle from '../../components/common/SectionTitle'

const AdminDashboardPage = () => (
  <PageContainer>
    <SectionTitle title="Admin Dashboard" subtitle="Monitor platform health, user engagement, and sustainability progress." />
    <Grid container spacing={3}>
      <Grid item xs={12} md={6}>
        <Paper sx={{ p: 3, minHeight: 220 }}>
          <Typography variant="h6">Platform Insights</Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mt: 2 }}>
            Placeholder content for admin metrics, approvals, and moderation tools.
          </Typography>
        </Paper>
      </Grid>
      <Grid item xs={12} md={6}>
        <Paper sx={{ p: 3, minHeight: 220 }}>
          <Typography variant="h6">Operations</Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mt: 2 }}>
            Placeholder content for admin actions and system monitoring panels.
          </Typography>
        </Paper>
      </Grid>
    </Grid>
  </PageContainer>
)

export default AdminDashboardPage
