import { Box, Container, Link, Stack, Typography } from '@mui/material'
import FacebookIcon from '@mui/icons-material/Facebook'
import TwitterIcon from '@mui/icons-material/Twitter'
import InstagramIcon from '@mui/icons-material/Instagram'
import LinkedInIcon from '@mui/icons-material/LinkedIn'

const Footer = () => (
  <Box component="footer" sx={{ bgcolor: 'background.paper', py: 6, borderTop: '1px solid rgba(0, 0, 0, 0.06)' }}>
    <Container maxWidth="lg">
      <Stack spacing={4}>
        <Stack direction={{ xs: 'column', md: 'row' }} justifyContent="space-between" spacing={2}>
          <Box>
            <Typography variant="h6" fontWeight={700} gutterBottom>
              GreenRoots
            </Typography>
            <Typography variant="body2" color="text.secondary">
              A sustainable platform connecting planters and supporters for green impact.
            </Typography>
          </Box>

          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={3}>
            <Stack spacing={1}>
              <Typography variant="subtitle2" fontWeight={700}>
                Company
              </Typography>
              <Link href="#" color="text.secondary" underline="hover">
                About
              </Link>
              <Link href="#" color="text.secondary" underline="hover">
                Privacy Policy
              </Link>
            </Stack>
            <Stack spacing={1}>
              <Typography variant="subtitle2" fontWeight={700}>
                Support
              </Typography>
              <Link href="#" color="text.secondary" underline="hover">
                Contact
              </Link>
              <Link href="#" color="text.secondary" underline="hover">
                Terms
              </Link>
            </Stack>
          </Stack>
        </Stack>

        <Stack direction="row" justifyContent="space-between" alignItems="center" flexWrap="wrap" spacing={2}>
          <Typography variant="body2" color="text.secondary">
            © {new Date().getFullYear()} GreenRoots. All rights reserved.
          </Typography>
          <Stack direction="row" spacing={1}>
            <Link href="#" color="text.secondary">
              <FacebookIcon />
            </Link>
            <Link href="#" color="text.secondary">
              <TwitterIcon />
            </Link>
            <Link href="#" color="text.secondary">
              <InstagramIcon />
            </Link>
            <Link href="#" color="text.secondary">
              <LinkedInIcon />
            </Link>
          </Stack>
        </Stack>
      </Stack>
    </Container>
  </Box>
)

export default Footer
