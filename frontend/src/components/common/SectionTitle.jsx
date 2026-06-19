import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import PropTypes from 'prop-types'

const SectionTitle = ({ title, subtitle, sx }) => (
  <Box sx={{ mb: 4, ...sx }}>
    <Typography variant="h4" component="h2" gutterBottom>
      {title}
    </Typography>
    {subtitle && (
      <Typography variant="body1" color="text.secondary">
        {subtitle}
      </Typography>
    )}
  </Box>
)

SectionTitle.propTypes = {
  title: PropTypes.string.isRequired,
  subtitle: PropTypes.string,
  sx: PropTypes.object,
}

SectionTitle.defaultProps = {
  subtitle: '',
  sx: {},
}

export default SectionTitle
