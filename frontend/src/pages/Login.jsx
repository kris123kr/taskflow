import { useEffect, useState } from 'react'
import { Link as RouterLink, useNavigate, useLocation } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { useForm } from 'react-hook-form'
import {
  Box, Card, CardContent, TextField, Button, Typography,
  Link, Alert, Divider, InputAdornment, IconButton, CircularProgress,
} from '@mui/material'
import { Email, Lock, Visibility, VisibilityOff, TaskAlt } from '@mui/icons-material'
import { loginUser, clearError } from '../features/auth/authSlice'

const Login = () => {
  const dispatch  = useDispatch()
  const navigate  = useNavigate()
  const location  = useLocation()
  const { isLoading, error, user } = useSelector((s) => s.auth)
  const [showPass, setShowPass] = useState(false)

  const from = location.state?.from?.pathname || '/dashboard'
  const { register, handleSubmit, formState: { errors } } = useForm()

  useEffect(() => { if (user) navigate(from, { replace: true }) }, [user])
  useEffect(() => () => dispatch(clearError()), [])

  const onSubmit = (data) => dispatch(loginUser(data))

  return (
    <Box sx={{
      minHeight: '100vh', display: 'flex', alignItems: 'center',
      justifyContent: 'center', px: 2,
      background: 'linear-gradient(135deg,#eef2ff 0%,#faf5ff 60%,#fdf4ff 100%)',
    }}>
      <Box sx={{ width: '100%', maxWidth: 440 }}>


        <Box sx={{ textAlign: 'center', mb: 4 }}>
          <Box sx={{
            width: 64, height: 64, borderRadius: '18px', mx: 'auto', mb: 2,
            background: 'linear-gradient(135deg,#6366f1,#8b5cf6)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 10px 30px rgba(99,102,241,0.4)',
          }}>
            <TaskAlt sx={{ color: '#fff', fontSize: 34 }} />
          </Box>
          <Typography variant="h4" fontWeight={800} sx={{
            background: 'linear-gradient(135deg,#6366f1,#8b5cf6)',
            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
          }}>
            TaskFlow
          </Typography>
          <Typography variant="body2" color="text.secondary" mt={0.5}>
            Project & Task Management Platform
          </Typography>
        </Box>

        {/* ── Card ──*/}
        <Card sx={{ boxShadow: '0 20px 60px rgba(99,102,241,0.13)' }}>
          <CardContent sx={{ p: 4 }}>
            <Typography variant="h5" fontWeight={700}>Welcome back</Typography>
            <Typography variant="body2" color="text.secondary" mb={3}>
              Sign in to your account to continue
            </Typography>

            {error && (
              <Alert severity="error" sx={{ mb: 2.5, borderRadius: 2 }}
                onClose={() => dispatch(clearError())}>
                {error}
              </Alert>
            )}

            <Box component="form" onSubmit={handleSubmit(onSubmit)} noValidate>
              <TextField
                label="Email address" type="email" fullWidth margin="normal"
                autoComplete="email" autoFocus
                InputProps={{ startAdornment: <InputAdornment position="start"><Email sx={{ fontSize: 20, color: 'text.secondary' }} /></InputAdornment> }}
                error={!!errors.email} helperText={errors.email?.message}
                {...register('email', {
                  required: 'Email is required',
                  pattern: { value: /^\S+@\S+\.\S+$/, message: 'Enter a valid email' },
                })}
              />
              <TextField
                label="Password" type={showPass ? 'text' : 'password'} fullWidth margin="normal"
                autoComplete="current-password"
                InputProps={{
                  startAdornment: <InputAdornment position="start"><Lock sx={{ fontSize: 20, color: 'text.secondary' }} /></InputAdornment>,
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton onClick={() => setShowPass(!showPass)} size="small" edge="end">
                        {showPass ? <VisibilityOff fontSize="small" /> : <Visibility fontSize="small" />}
                      </IconButton>
                    </InputAdornment>
                  ),
                }}
                error={!!errors.password} helperText={errors.password?.message}
                {...register('password', { required: 'Password is required' })}
              />

              <Button
                type="submit" fullWidth variant="contained" size="large"
                disabled={isLoading}
                sx={{
                  mt: 3, py: 1.5, fontSize: '1rem',
                  background: 'linear-gradient(135deg,#6366f1,#8b5cf6)',
                  boxShadow: '0 4px 16px rgba(99,102,241,0.4)',
                  '&:hover': { boxShadow: '0 6px 20px rgba(99,102,241,0.5)' },
                }}
              >
                {isLoading ? <CircularProgress size={22} color="inherit" /> : 'Sign In'}
              </Button>
            </Box>

            <Divider sx={{ my: 3 }}>
              <Typography variant="caption" color="text.secondary">New to TaskFlow?</Typography>
            </Divider>

            <Typography variant="body2" color="text.secondary" textAlign="center">
              Don't have an account?{' '}
              <Link component={RouterLink} to="/register" fontWeight={600} underline="hover">
                Create one free
              </Link>
            </Typography>
          </CardContent>
        </Card>
      </Box>
    </Box>
  )
}

export default Login
