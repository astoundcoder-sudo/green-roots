import { Card, CardContent, CardMedia, Stack, Typography } from '@mui/material'
import PropTypes from 'prop-types'

const ProjectCard = ({ title, description, image }) => (
  <Card sx={{ borderRadius: 3, boxShadow: '0 18px 42px rgba(46, 125, 50, 0.08)' }}>
    {image && <CardMedia component="img" height="180" image={image} alt={title} />}
    <CardContent>
      <Stack spacing={1}>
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

ProjectCard.propTypes = {
  title: PropTypes.string.isRequired,
  description: PropTypes.string.isRequired,
  image: PropTypes.string,
}

ProjectCard.defaultProps = {
  image: '',
}

export default ProjectCard
