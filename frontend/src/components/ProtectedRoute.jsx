import { Navigate, useLocation } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { Box, CircularProgress } from '@mui/material'

const ProtectedRoute = ({ children, adminOnly = false }) => {
  const { user, token, isInitialized } = useSelector((s) => s.auth)
  const location = useLocation()

  if (token && !isInitialized) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', bgcolor: 'background.default' }}>
        <CircularProgress color="primary" size={48} thickness={4} />
      </Box>
    )
  }

  if (!user) {
    return <Navigate to="/login" state={{ from: location }} replace />
  }

  if (adminOnly && user.role !== 'Admin') {
    return <Navigate to="/dashboard" replace />
  }

  return children
}

export default ProtectedRoute
