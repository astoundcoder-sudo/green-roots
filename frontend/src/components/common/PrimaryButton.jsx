import Button from '@mui/material/Button'
import PropTypes from 'prop-types'

const PrimaryButton = ({ children, sx, ...props }) => (
  <Button
    variant="contained"
    color="primary"
    sx={{ borderRadius: 2, textTransform: 'none', px: 3, py: 1.5, ...sx }}
    {...props}
  >
    {children}
  </Button>
)

PrimaryButton.propTypes = {
  children: PropTypes.node.isRequired,
  sx: PropTypes.object,
}

PrimaryButton.defaultProps = {
  sx: {},
}

export default PrimaryButton
