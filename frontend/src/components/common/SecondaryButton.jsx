import Button from '@mui/material/Button'
import PropTypes from 'prop-types'

const SecondaryButton = ({ children, sx, ...props }) => (
  <Button
    variant="outlined"
    color="secondary"
    sx={{ borderRadius: 2, textTransform: 'none', px: 3, py: 1.5, ...sx }}
    {...props}
  >
    {children}
  </Button>
)

SecondaryButton.propTypes = {
  children: PropTypes.node.isRequired,
  sx: PropTypes.object,
}

SecondaryButton.defaultProps = {
  sx: {},
}

export default SecondaryButton
