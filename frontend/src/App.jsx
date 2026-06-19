import { Box } from '@mui/material'
import AppRoutes from './routes/AppRoutes'

function App() {
  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'background.default', color: 'text.primary' }}>
      <AppRoutes />
    </Box>
  )
}

export default App
