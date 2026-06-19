import { useMediaQuery, useTheme } from '@mui/material'

const useResponsive = (key) => {
  const theme = useTheme()
  return useMediaQuery(theme.breakpoints.up(key))
}

export default useResponsive
