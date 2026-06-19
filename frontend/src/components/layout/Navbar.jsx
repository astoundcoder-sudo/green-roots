import { useState } from 'react'
import { Link as RouterLink } from 'react-router-dom'
import { AppBar, Box, Button, IconButton, Link, Stack, Toolbar, useScrollTrigger } from '@mui/material'
import MenuIcon from '@mui/icons-material/Menu'
import routePaths from '../../utils/routePaths'

const navItems = [
  { label: 'Home', path: routePaths.home },
  { label: 'Planter', path: routePaths.planterDashboard },
  { label: 'Supporter', path: routePaths.supporterDashboard },
  { label: 'Admin', path: routePaths.adminDashboard },
]

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false)
  const trigger = useScrollTrigger({ disableHysteresis: true, threshold: 30 })

  return (
    <AppBar
      position="sticky"
      elevation={trigger ? 4 : 0}
      color="inherit"
      sx={{
        backdropFilter: 'blur(12px)',
        bgcolor: trigger ? 'rgba(248, 251, 248, 0.96)' : 'transparent',
        borderBottom: trigger ? '1px solid rgba(0, 0, 0, 0.08)' : 'none',
      }}
    >
      <Toolbar sx={{ justifyContent: 'space-between', gap: 2, flexWrap: 'wrap' }}>
        <Link component={RouterLink} to={routePaths.home} underline="none" sx={{ fontSize: 24, fontWeight: 700, color: 'text.primary' }}>
          GreenRoots
        </Link>

        <Stack direction="row" alignItems="center" spacing={1} sx={{ display: { xs: 'none', md: 'flex' } }}>
          {navItems.map((item) => (
            <Link key={item.label} component={RouterLink} to={item.path} underline="none" sx={{ color: 'text.secondary', typography: 'button' }}>
              {item.label}
            </Link>
          ))}
        </Stack>

        <Stack direction="row" spacing={1}>
          <Button component={RouterLink} to={routePaths.login} variant="outlined" color="secondary" sx={{ display: { xs: 'none', sm: 'inline-flex' } }}>
            Login
          </Button>
          <Button component={RouterLink} to={routePaths.register} variant="contained" color="primary">
            Register
          </Button>
          <IconButton color="inherit" sx={{ display: { md: 'none' } }} onClick={() => setMobileOpen((prev) => !prev)}>
            <MenuIcon />
          </IconButton>
        </Stack>
      </Toolbar>

      {mobileOpen && (
        <Box sx={{ px: 3, pb: 3, display: { md: 'none' } }}>
          <Stack spacing={2}>
            {navItems.map((item) => (
              <Button key={item.label} component={RouterLink} to={item.path} fullWidth>
                {item.label}
              </Button>
            ))}
            <Button component={RouterLink} to={routePaths.login} fullWidth variant="outlined" color="secondary">
              Login
            </Button>
            <Button component={RouterLink} to={routePaths.register} fullWidth variant="contained" color="primary">
              Register
            </Button>
          </Stack>
        </Box>
      )}
    </AppBar>
  )
}

export default Navbar
