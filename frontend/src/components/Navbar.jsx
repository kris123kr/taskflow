import { useState } from 'react'
import { useNavigate, Link as RouterLink } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import {
  AppBar, Toolbar, Box, Typography, Avatar, Chip,
  IconButton, Menu, MenuItem, Divider, ListItemIcon, Tooltip,
} from '@mui/material'
import { TaskAlt, KeyboardArrowDown, Dashboard, AdminPanelSettings, Logout } from '@mui/icons-material'
import { logout } from '../features/auth/authSlice'

const Navbar = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { user }  = useSelector((s) => s.auth)
  const [anchor, setAnchor] = useState(null)

  const initials = user?.name
    ? user.name.split(' ').map((n) => n[0]).join('').toUpperCase().slice(0, 2)
    : 'U'

  const handleLogout = () => {
    dispatch(logout())
    navigate('/login')
  }

  return (
    <AppBar position="fixed" color="inherit" elevation={0}
      sx={{ zIndex: 1200, bgcolor: 'rgba(255,255,255,0.92)', backdropFilter: 'blur(12px)' }}>
      <Toolbar sx={{ px: { xs: 2, md: 4 }, gap: 2 }}>

        <Box component={RouterLink} to="/dashboard"
          sx={{ display: 'flex', alignItems: 'center', gap: 1.5, textDecoration: 'none', mr: 'auto' }}>
          <Box sx={{
            width: 36, height: 36, borderRadius: 2,
            background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <TaskAlt sx={{ color: '#fff', fontSize: 20 }} />
          </Box>
          <Typography variant="h6" fontWeight={800} sx={{
            background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
          }}>
            TaskFlow
          </Typography>
        </Box>

        <Tooltip title="Account settings">
          <Box onClick={(e) => setAnchor(e.currentTarget)} sx={{
            display: 'flex', alignItems: 'center', gap: 1, cursor: 'pointer',
            px: 1.5, py: 0.75, borderRadius: 10,
            border: '1px solid', borderColor: 'divider',
            '&:hover': { bgcolor: 'action.hover' },
          }}>
            <Avatar sx={{ width: 30, height: 30, bgcolor: 'primary.main', fontSize: '0.75rem', fontWeight: 700 }}>
              {initials}
            </Avatar>
            <Box sx={{ display: { xs: 'none', sm: 'block' } }}>
              <Typography variant="body2" fontWeight={600} lineHeight={1.2}>{user?.name}</Typography>
              <Typography variant="caption" color="text.secondary" lineHeight={1}>{user?.email}</Typography>
            </Box>
            <Chip label={user?.role} size="small"
              color={user?.role === 'Admin' ? 'error' : 'primary'}
              sx={{ height: 20, fontSize: '0.65rem', display: { xs: 'none', sm: 'flex' } }} />
            <KeyboardArrowDown sx={{ fontSize: 16, color: 'text.secondary' }} />
          </Box>
        </Tooltip>

        <Menu anchorEl={anchor} open={Boolean(anchor)} onClose={() => setAnchor(null)}
          PaperProps={{ sx: { mt: 1.5, minWidth: 210, borderRadius: 3, border: '1px solid', borderColor: 'divider' } }}
          transformOrigin={{ horizontal: 'right', vertical: 'top' }}
          anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}>
          <Box sx={{ px: 2, py: 1.5 }}>
            <Typography variant="subtitle2" fontWeight={700}>{user?.name}</Typography>
            <Typography variant="caption" color="text.secondary">{user?.email}</Typography>
          </Box>
          <Divider />
          <MenuItem onClick={() => { navigate('/dashboard'); setAnchor(null) }}>
            <ListItemIcon><Dashboard fontSize="small" /></ListItemIcon> Dashboard
          </MenuItem>
          {user?.role === 'Admin' && (
            <MenuItem onClick={() => { navigate('/admin/users'); setAnchor(null) }}>
              <ListItemIcon><AdminPanelSettings fontSize="small" /></ListItemIcon> User Management
            </MenuItem>
          )}
          <Divider />
          <MenuItem onClick={handleLogout} sx={{ color: 'error.main' }}>
            <ListItemIcon><Logout fontSize="small" color="error" /></ListItemIcon> Sign Out
          </MenuItem>
        </Menu>

      </Toolbar>
    </AppBar>
  )
}

export default Navbar
