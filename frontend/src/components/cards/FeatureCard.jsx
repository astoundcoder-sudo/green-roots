import { Card, CardContent, Stack, Typography } from '@mui/material'
import PropTypes from 'prop-types'

const FeatureCard = ({ title, description, icon }) => (
  <Card sx={{ borderRadius: 3, boxShadow: '0 18px 42px rgba(46, 125, 50, 0.08)' }}>
    <CardContent>
      <Stack spacing={2}>
        {icon}
        <Typography variant="h6" fontWeight={700}>
          {title}
        </Typography>
        <Typography variant="body2" color="text.secondary">
          {description}
        </Typography>
      </Stack>
    </CardContent>
  </Card>
)

FeatureCard.propTypes = {
  title: PropTypes.string.isRequired,
  description: PropTypes.string.isRequired,
  icon: PropTypes.node,
}

FeatureCard.defaultProps = {
  icon: null,
}

export default FeatureCard
