import { Box, Stack, Typography } from '@mui/material'
import { motion } from 'framer-motion'
import PageContainer from '../../components/common/PageContainer'
import SectionTitle from '../../components/common/SectionTitle'

const RoleSelectionPage = () => (
  <PageContainer>
    <Stack spacing={4}>
      <SectionTitle title="Choose your path" subtitle="Select the role that best fits how you want to contribute to the GreenRoots community." />
      <Box component={motion.div} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
        <Typography variant="body1" color="text.secondary">
          This placeholder page will be expanded with role-based onboarding and user preferences.
        </Typography>
      </Box>
    </Stack>
  </PageContainer>
)

export default RoleSelectionPage
