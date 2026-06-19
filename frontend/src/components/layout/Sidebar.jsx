import { useState } from 'react'
import { Link as RouterLink, useLocation } from 'react-router-dom'
import { Box, Divider, Drawer, IconButton, List, ListItemButton, ListItemIcon, ListItemText, Stack, Typography, useMediaQuery, useTheme } from '@mui/material'
import DashboardIcon from '@mui/icons-material/Dashboard'
import PersonIcon from '@mui/icons-material/Person'
import ForestIcon from '@mui/icons-material/Forest'
import VolunteerActivismIcon from '@mui/icons-material/VolunteerActivism'
import MenuOpenIcon from '@mui/icons-material/MenuOpen'

const navItems = [
  { label: 'Dashboard', path: 'dashboard', icon: <DashboardIcon /> },
  { label: 'Profile', path: 'profile', icon: <PersonIcon /> },
  { label: 'Projects', path: 'planter/dashboard', icon: <ForestIcon /> },
  { label: 'Support', path: 'supporter/dashboard', icon: <VolunteerActivismIcon /> },
]

const Sidebar = ({ open, onClose }) => {
  const location = useLocation()
  const theme = useTheme()
  const isDesktop = useMediaQuery(theme.breakpoints.up('md'))
  const [collapsed, setCollapsed] = useState(false)

  const content = (
    <Box sx={{ width: collapsed ? 80 : 260, height: '100%', bgcolor: 'background.paper', px: 2, py: 3 }}>
      <Stack spacing={3} alignItems={collapsed ? 'center' : 'flex-start'}>
        <Stack direction={collapsed ? 'column' : 'row'} spacing={2} alignItems="center">
          <ForestIcon color="primary" />
          {!collapsed && <Typography variant="h6">GreenRoots</Typography>}
        </Stack>

        <Divider />

        <List disablePadding>
          {navItems.map((item) => {
            const active = location.pathname.endsWith(`/${item.path}`)
            return (
              <ListItemButton
                key={item.label}
                component={RouterLink}
                to={item.path}
                selected={active}
                sx={{
                  borderRadius: 2,
                  mb: 1,
                  alignItems: 'center',
                  justifyContent: collapsed ? 'center' : 'flex-start',
                }}
              >
                <ListItemIcon sx={{ minWidth: 0, justifyContent: 'center', color: active ? 'primary.main' : 'text.secondary' }}>
                  {item.icon}
                </ListItemIcon>
                {!collapsed && <ListItemText primary={item.label} />}
              </ListItemButton>
            )
          })}
        </List>

        <Box sx={{ flexGrow: 1 }} />

        <IconButton onClick={() => setCollapsed((prev) => !prev)} sx={{ alignSelf: collapsed ? 'center' : 'flex-end' }}>
          <MenuOpenIcon />
        </IconButton>
      </Stack>
    </Box>
  )

  if (isDesktop) {
    return content
  }

  return (
    <Drawer open={open} onClose={onClose} PaperProps={{ sx: { width: 280 } }}>
      {content}
    </Drawer>
  )
}

export default Sidebar
