import { Button, Stack, TextField, Typography } from '@mui/material'
import { useForm } from 'react-hook-form'
import PageContainer from '../../components/common/PageContainer'
import SectionTitle from '../../components/common/SectionTitle'

const RegisterPage = () => {
  const { register, handleSubmit } = useForm()

  const onSubmit = (data) => {
    console.log('Register attempt', data)
  }

  return (
    <PageContainer maxWidth="sm">
      <SectionTitle title="Create your account" subtitle="Join GreenRoots as a planter or supporter and start making an impact." />
      <form onSubmit={handleSubmit(onSubmit)}>
        <Stack spacing={3}>
          <TextField label="Full Name" fullWidth {...register('name')} />
          <TextField label="Email" type="email" fullWidth {...register('email')} />
          <TextField label="Password" type="password" fullWidth {...register('password')} />
          <Button type="submit" variant="contained" color="primary" size="large">
            Register
          </Button>
        </Stack>
      </form>
    </PageContainer>
  )
}

export default RegisterPage
