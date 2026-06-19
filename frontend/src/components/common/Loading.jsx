import CircularProgress from '@mui/material/CircularProgress'
import Box from '@mui/material/Box'

const Loading = ({ message }) => (
  <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2, py: 6 }}>
    <CircularProgress color="primary" />
    {message && <Box component="p" sx={{ color: 'text.secondary', m: 0 }}>{message}</Box>}
  </Box>
)

export default Loading
