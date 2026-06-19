import { Button, Stack, TextField, Typography } from '@mui/material'
import { useForm } from 'react-hook-form'
import PageContainer from '../../components/common/PageContainer'
import SectionTitle from '../../components/common/SectionTitle'

const LoginPage = () => {
  const { register, handleSubmit } = useForm()

  const onSubmit = (data) => {
    console.log('Login attempt', data)
  }

  return (
    <PageContainer maxWidth="sm">
      <SectionTitle title="Login to GreenRoots" subtitle="Access your dashboard and manage your planting initiatives." />
      <form onSubmit={handleSubmit(onSubmit)}>
        <Stack spacing={3}>
          <TextField label="Email" type="email" fullWidth {...register('email')} />
          <TextField label="Password" type="password" fullWidth {...register('password')} />
          <Button type="submit" variant="contained" color="primary" size="large">
            Login
          </Button>
        </Stack>
      </form>
    </PageContainer>
  )
}

export default LoginPage
