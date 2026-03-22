import { useEffect, useState } from 'react'
import { Link as RouterLink, useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { useForm, Controller } from 'react-hook-form'
import {
  Box, Card, CardContent, TextField, Button, Typography,
  Link, Alert, InputAdornment, IconButton, CircularProgress,
  FormControl, InputLabel, Select, MenuItem, FormHelperText,
} from '@mui/material'
import { Person, Email, Lock, Visibility, VisibilityOff, TaskAlt } from '@mui/icons-material'
import { registerUser, clearError } from '../features/auth/authSlice'

const Register = () => {
  const dispatch  = useDispatch()
  const navigate  = useNavigate()
  const { isLoading, error, user } = useSelector((s) => s.auth)
  const [showPass, setShowPass] = useState(false)

  const { register, control, handleSubmit, formState: { errors } } = useForm({ defaultValues: { role: 'User' } })

  useEffect(() => { if (user) navigate('/dashboard', { replace: true }) }, [user])
  useEffect(() => () => dispatch(clearError()), [])

  const onSubmit = (data) => dispatch(registerUser(data))

  return (
    <Box sx={{
      minHeight: '100vh', display: 'flex', alignItems: 'center',
      justifyContent: 'center', px: 2, py: 4,
      background: 'linear-gradient(135deg,#eef2ff 0%,#faf5ff 60%,#fdf4ff 100%)',
    }}>
      <Box sx={{ width: '100%', maxWidth: 460 }}>

        {/* ── Logo ─── */}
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
          <Typography variant="body2" color="text.secondary" mt={0.5}>Get started for free</Typography>
        </Box>

        {/* ── Card ──── */}
        <Card sx={{ boxShadow: '0 20px 60px rgba(99,102,241,0.13)' }}>
          <CardContent sx={{ p: 4 }}>
            <Typography variant="h5" fontWeight={700}>Create account</Typography>
            <Typography variant="body2" color="text.secondary" mb={3}>Fill in your details to get started</Typography>

            {error && (
              <Alert severity="error" sx={{ mb: 2.5, borderRadius: 2 }}
                onClose={() => dispatch(clearError())}>
                {error}
              </Alert>
            )}

            <Box component="form" onSubmit={handleSubmit(onSubmit)} noValidate>
              {/* Name */}
              <TextField
                label="Full Name" fullWidth margin="normal" autoFocus autoComplete="name"
                InputProps={{ startAdornment: <InputAdornment position="start"><Person sx={{ fontSize: 20, color: 'text.secondary' }} /></InputAdornment> }}
                error={!!errors.name} helperText={errors.name?.message}
                {...register('name', {
                  required: 'Name is required',
                  minLength: { value: 2, message: 'Minimum 2 characters' },
                })}
              />

              {/* Email */}
              <TextField
                label="Email address" type="email" fullWidth margin="normal" autoComplete="email"
                InputProps={{ startAdornment: <InputAdornment position="start"><Email sx={{ fontSize: 20, color: 'text.secondary' }} /></InputAdornment> }}
                error={!!errors.email} helperText={errors.email?.message}
                {...register('email', {
                  required: 'Email is required',
                  pattern: { value: /^\S+@\S+\.\S+$/, message: 'Enter a valid email' },
                })}
              />

              {/* Password */}
              <TextField
                label="Password" type={showPass ? 'text' : 'password'} fullWidth margin="normal"
                autoComplete="new-password"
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
                {...register('password', {
                  required: 'Password is required',
                  minLength: { value: 6, message: 'Minimum 6 characters' },
                })}
              />

              {/* Role */}
              <FormControl fullWidth margin="normal" error={!!errors.role}>
                <InputLabel>Role</InputLabel>
                <Controller name="role" control={control}
                  render={({ field }) => (
                    <Select {...field} label="Role">
                      <MenuItem value="User">User</MenuItem>
                      <MenuItem value="Admin">Admin</MenuItem>
                    </Select>
                  )}
                />
                {errors.role && <FormHelperText>{errors.role.message}</FormHelperText>}
              </FormControl>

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
                {isLoading ? <CircularProgress size={22} color="inherit" /> : 'Create Account'}
              </Button>
            </Box>

            <Typography variant="body2" color="text.secondary" textAlign="center" mt={3}>
              Already have an account?{' '}
              <Link component={RouterLink} to="/login" fontWeight={600} underline="hover">Sign in</Link>
            </Typography>
          </CardContent>
        </Card>
      </Box>
    </Box>
  )
}

export default Register
