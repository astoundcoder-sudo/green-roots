import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import PropTypes from 'prop-types'

const EmptyState = ({ title, description, icon }) => (
  <Box sx={{ textAlign: 'center', py: 8, px: 4 }}>
    {icon && <Box sx={{ mb: 3 }}>{icon}</Box>}
    <Typography variant="h5" component="h2" gutterBottom>
      {title}
    </Typography>
    <Typography variant="body2" color="text.secondary">
      {description}
    </Typography>
  </Box>
)

EmptyState.propTypes = {
  title: PropTypes.string.isRequired,
  description: PropTypes.string,
  icon: PropTypes.node,
}

EmptyState.defaultProps = {
  description: '',
  icon: null,
}

export default EmptyState
