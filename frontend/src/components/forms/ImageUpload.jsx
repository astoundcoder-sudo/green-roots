import { Box, Button, Typography } from '@mui/material'
import PropTypes from 'prop-types'

const ImageUpload = ({ label, name, onChange, error }) => (
  <Box>
    <Button variant="outlined" component="label">
      {label}
      <input type="file" hidden accept="image/*" name={name} onChange={onChange} />
    </Button>
    {error && (
      <Typography variant="body2" color="error" sx={{ mt: 1 }}>
        {error.message}
      </Typography>
    )}
  </Box>
)

ImageUpload.propTypes = {
  label: PropTypes.string,
  name: PropTypes.string.isRequired,
  onChange: PropTypes.func.isRequired,
  error: PropTypes.object,
}

ImageUpload.defaultProps = {
  label: 'Upload Image',
  error: null,
}

export default ImageUpload
