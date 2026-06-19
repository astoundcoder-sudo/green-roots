import { TextField } from '@mui/material'
import PropTypes from 'prop-types'

const TextInput = ({ label, name, register, error, ...props }) => (
  <TextField
    fullWidth
    label={label}
    name={name}
    error={Boolean(error)}
    helperText={error?.message}
    {...register(name)}
    {...props}
  />
)

TextInput.propTypes = {
  label: PropTypes.string.isRequired,
  name: PropTypes.string.isRequired,
  register: PropTypes.func.isRequired,
  error: PropTypes.object,
}

TextInput.defaultProps = {
  error: null,
}

export default TextInput
