import Box from '@mui/material/Box'
import PropTypes from 'prop-types'

const PageContainer = ({ children, maxWidth = 'lg', sx }) => (
  <Box
    component="main"
    sx={{
      width: '100%',
      maxWidth,
      mx: 'auto',
      px: { xs: 3, md: 4 },
      py: { xs: 4, md: 6 },
      ...sx,
    }}
  >
    {children}
  </Box>
)

PageContainer.propTypes = {
  children: PropTypes.node.isRequired,
  maxWidth: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  sx: PropTypes.object,
}

PageContainer.defaultProps = {
  sx: {},
}

export default PageContainer
