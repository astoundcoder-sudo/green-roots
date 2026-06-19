import { Box, Button, Stack, Typography } from '@mui/material'
import { motion } from 'framer-motion'
import { Link as RouterLink } from 'react-router-dom'
import routePaths from '../../utils/routePaths'
import PageContainer from '../../components/common/PageContainer'
import SectionTitle from '../../components/common/SectionTitle'

const HomePage = () => (
  <PageContainer>
    <Stack spacing={4} alignItems="flex-start">
      <SectionTitle title="Welcome to GreenRoots" subtitle="A platform that connects planters and supporters to grow a greener future." />

      <Box component={motion.div} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
        <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 680 }}>
          GreenRoots is a scalable and production-ready experience for environmental action. Planters can share their initiatives and supporters can join or fund them with ease.
        </Typography>
      </Box>

      <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
        <Button component={RouterLink} to={routePaths.roleSelection} variant="contained" color="primary">
          Get Started
        </Button>
        <Button component={RouterLink} to={routePaths.login} variant="outlined" color="secondary">
          Login
        </Button>
      </Stack>
    </Stack>
  </PageContainer>
)

export default HomePage
