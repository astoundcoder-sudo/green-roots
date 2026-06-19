import { FormControl, InputLabel, MenuItem, Select } from '@mui/material'
import PropTypes from 'prop-types'

const SelectInput = ({ label, name, register, options, value, onChange, error, ...props }) => (
  <FormControl fullWidth error={Boolean(error)}>
    <InputLabel>{label}</InputLabel>
    <Select label={label} value={value} onChange={onChange} {...register(name)} {...props}>
      {options.map((option) => (
        <MenuItem key={option.value} value={option.value}>
          {option.label}
        </MenuItem>
      ))}
    </Select>
  </FormControl>
)

SelectInput.propTypes = {
  label: PropTypes.string.isRequired,
  name: PropTypes.string.isRequired,
  register: PropTypes.func.isRequired,
  options: PropTypes.arrayOf(
    PropTypes.shape({
      label: PropTypes.string.isRequired,
      value: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
    }),
  ).isRequired,
  value: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  onChange: PropTypes.func,
  error: PropTypes.object,
}

SelectInput.defaultProps = {
  value: '',
  onChange: () => {},
  error: null,
}

export default SelectInput
