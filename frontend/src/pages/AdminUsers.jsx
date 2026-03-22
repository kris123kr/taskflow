import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useSelector } from 'react-redux'
import {
  Box, Typography, Card, CardContent, Table, TableBody,
  TableCell, TableContainer, TableHead, TableRow,
  Chip, Avatar, CircularProgress, Alert, TextField,
  InputAdornment, Breadcrumbs, Link,
} from '@mui/material'
import { ArrowBack, Search, AdminPanelSettings, People } from '@mui/icons-material'
import { usersAPI } from '../api'
import Layout from '../components/Layout'
import StatCard from '../components/StatCard'

const AdminUsers = () => {
  const navigate = useNavigate()
  const { user }  = useSelector((s) => s.auth)

  const [users,   setUsers]   = useState([])
  const [loading, setLoading] = useState(true)
  const [error,   setError]   = useState(null)
  const [search,  setSearch]  = useState('')

  useEffect(() => {
    usersAPI.getAll()
      .then((r) => { setUsers(r.data.data); setLoading(false) })
      .catch((e) => { setError(e.response?.data?.message || 'Failed to load users'); setLoading(false) })
  }, [])

  const filtered = users.filter(
    (u) =>
      u.name.toLowerCase().includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase())
  )

  const adminCount = users.filter((u) => u.role === 'Admin').length
  const userCount  = users.length - adminCount

  return (
    <Layout>

      <Breadcrumbs sx={{ mb: 3, fontSize: '0.875rem' }}>
        <Link underline="hover" color="text.secondary" fontWeight={500}
          sx={{ display: 'flex', alignItems: 'center', gap: 0.5, cursor: 'pointer' }}
          onClick={() => navigate('/dashboard')}>
          <ArrowBack sx={{ fontSize: 15 }} /> Dashboard
        </Link>
        <Typography variant="body2" color="text.primary" fontWeight={600}>User Management</Typography>
      </Breadcrumbs>

      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 4 }}>
        <Box sx={{
          width: 48, height: 48, borderRadius: 3, flexShrink: 0,
          background: 'linear-gradient(135deg,#ef4444,#dc2626)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <AdminPanelSettings sx={{ color: '#fff', fontSize: 24 }} />
        </Box>
        <Box>
          <Typography variant="h4" fontWeight={800}>User Management</Typography>
          <Typography variant="body2" color="text.secondary">
            {users.length} registered users · {adminCount} admin{adminCount !== 1 ? 's' : ''}
          </Typography>
        </Box>
      </Box>

      <Box sx={{ display: 'flex', gap: 2, mb: 4, flexWrap: 'wrap' }}>
        <StatCard icon={<People />}               label="Total Users"     value={loading ? '—' : users.length} color="primary.main" />
        <StatCard icon={<AdminPanelSettings />}   label="Admins"          value={loading ? '—' : adminCount}  color="error.main" />
        <StatCard icon={<People />}               label="Regular Users"   value={loading ? '—' : userCount}   color="success.main" />
      </Box>


      <TextField
        placeholder="Search by name or email…"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        size="small"
        sx={{ mb: 3, maxWidth: 380 }}
        fullWidth
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <Search sx={{ fontSize: 20, color: 'text.secondary' }} />
            </InputAdornment>
          ),
        }}
      />

      {error && <Alert severity="error" sx={{ mb: 3, borderRadius: 2 }}>{error}</Alert>}

      <Card sx={{ overflow: 'hidden' }}>
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow sx={{ bgcolor: 'grey.50' }}>
                {['User', 'Email', 'Role', 'Joined'].map((h) => (
                  <TableCell key={h} sx={{
                    fontWeight: 700, fontSize: '0.75rem',
                    color: 'text.secondary', textTransform: 'uppercase', letterSpacing: 0.5,
                  }}>{h}</TableCell>
                ))}
              </TableRow>
            </TableHead>
            <TableBody>
              {loading ? (
                <TableRow>
                  <TableCell colSpan={4} align="center" sx={{ py: 6 }}>
                    <CircularProgress size={36} />
                  </TableCell>
                </TableRow>
              ) : filtered.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={4} align="center" sx={{ py: 6 }}>
                    <Typography color="text.secondary">No users found</Typography>
                  </TableCell>
                </TableRow>
              ) : filtered.map((u) => (
                <TableRow key={u._id} hover sx={{ '&:last-child td': { borderBottom: 0 } }}>
                  <TableCell>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                      <Avatar sx={{ width: 36, height: 36, bgcolor: 'primary.main', fontSize: '0.85rem', fontWeight: 700 }}>
                        {u.name.split(' ').map((n) => n[0]).join('').slice(0, 2).toUpperCase()}
                      </Avatar>
                      <Box>
                        <Typography variant="body2" fontWeight={600}>{u.name}</Typography>
                        {u._id === user?.id && (
                          <Chip label="You" size="small" color="primary"
                            sx={{ height: 16, fontSize: '0.6rem', mt: 0.25 }} />
                        )}
                      </Box>
                    </Box>
                  </TableCell>
                  <TableCell>
                    <Typography variant="body2" color="text.secondary">{u.email}</Typography>
                  </TableCell>
                  <TableCell>
                    <Chip label={u.role} size="small" variant="outlined"
                      color={u.role === 'Admin' ? 'error' : 'primary'} />
                  </TableCell>
                  <TableCell>
                    <Typography variant="body2" color="text.secondary">
                      {new Date(u.createdAt).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}
                    </Typography>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Card>

    </Layout>
  )
}

export default AdminUsers
