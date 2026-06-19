import { Card, CardContent, Stack, Typography } from '@mui/material'
import PropTypes from 'prop-types'

const StatCard = ({ title, value, description }) => (
  <Card sx={{ borderRadius: 3, boxShadow: '0 18px 42px rgba(46, 125, 50, 0.08)' }}>
    <CardContent>
      <Stack spacing={1}>
        <Typography variant="subtitle2" color="text.secondary">
          {title}
        </Typography>
        <Typography variant="h4" fontWeight={700}>
          {value}
        </Typography>
        {description && (
          <Typography variant="body2" color="text.secondary">
            {description}
          </Typography>
        )}
      </Stack>
    </CardContent>
  </Card>
)

StatCard.propTypes = {
  title: PropTypes.string.isRequired,
  value: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
  description: PropTypes.string,
}

StatCard.defaultProps = {
  description: '',
}

export default StatCard
