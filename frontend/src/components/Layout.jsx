import { Box, Toolbar } from '@mui/material'
import Navbar from './Navbar'

const Layout = ({ children }) => (
  <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', bgcolor: 'background.default' }}>
    <Navbar />
    <Toolbar />  
    <Box
      component="main"
      sx={{
        flexGrow: 1,
        px: { xs: 2, sm: 3, md: 5 },
        py: 4,
        maxWidth: 1400,
        mx: 'auto',
        width: '100%',
      }}
    >
      {children}
    </Box>
  </Box>
)

export default Layout
