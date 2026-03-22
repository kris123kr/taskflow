import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import {
  Box, Grid, Card, CardContent, Typography, Button, Chip,
  IconButton, Menu, MenuItem, ListItemIcon, Divider,
  LinearProgress, Avatar, Skeleton, Alert, Tooltip,
} from '@mui/material'
import {
  Add, Folder, MoreVert, Delete, OpenInNew,
  CheckCircle, RadioButtonUnchecked, Inventory2,
  RocketLaunch, People,
} from '@mui/icons-material'
import { fetchProjects, deleteProject } from '../features/projects/projectsSlice'
import CreateProjectDialog from '../components/CreateProjectDialog'
import StatCard from '../components/StatCard'
import Layout from '../components/Layout'


const ProjectCard = ({ project, onOpen, onDelete, currentUserId, isAdmin }) => {
  const [anchor, setAnchor] = useState(null)
  const isOwner   = project.createdBy?._id === currentUserId
  const canDelete = isAdmin || isOwner

  const completion = project.taskCount > 0
    ? Math.round((project.completedCount / project.taskCount) * 100)
    : 0


  const hue = project.name.split('').reduce((acc, c) => acc + c.charCodeAt(0), 0) % 360

  return (
    <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column', cursor: 'pointer' }}
      onClick={() => onOpen(project._id)}>
      <CardContent sx={{ flex: 1, p: 3 }}>

        {/* Header */}
        <Box sx={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', mb: 2 }}>
          <Box sx={{
            width: 46, height: 46, borderRadius: 3, flexShrink: 0,
            background: `linear-gradient(135deg, hsl(${hue},65%,55%), hsl(${(hue + 40) % 360},65%,45%))`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <Folder sx={{ color: '#fff', fontSize: 22 }} />
          </Box>

          {/* Overflow menu */}
          <Box onClick={(e) => e.stopPropagation()}>
            <Tooltip title="Options">
              <IconButton size="small" onClick={(e) => setAnchor(e.currentTarget)}>
                <MoreVert fontSize="small" />
              </IconButton>
            </Tooltip>
            <Menu anchorEl={anchor} open={Boolean(anchor)} onClose={() => setAnchor(null)}
              PaperProps={{ sx: { borderRadius: 3, minWidth: 170 } }}>
              <MenuItem onClick={() => { onOpen(project._id); setAnchor(null) }}>
                <ListItemIcon><OpenInNew fontSize="small" /></ListItemIcon> Open
              </MenuItem>
              {canDelete && [
                <Divider key="d" />,
                <MenuItem key="del" onClick={() => { onDelete(project._id); setAnchor(null) }}
                  sx={{ color: 'error.main' }}>
                  <ListItemIcon><Delete fontSize="small" color="error" /></ListItemIcon> Delete
                </MenuItem>,
              ]}
            </Menu>
          </Box>
        </Box>

     
        <Typography variant="h6" fontWeight={700} noWrap gutterBottom>{project.name}</Typography>
        {project.description && (
          <Typography variant="body2" color="text.secondary" sx={{
            mb: 2, fontSize: '0.8rem',
            display: '-webkit-box', WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical', overflow: 'hidden',
          }}>
            {project.description}
          </Typography>
        )}

     
        <Box sx={{ display: 'flex', gap: 1.5, flexWrap: 'wrap', mb: project.taskCount ? 2.5 : 1 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
            <Inventory2 sx={{ fontSize: 14, color: 'text.secondary' }} />
            <Typography variant="caption" color="text.secondary" fontWeight={500}>{project.taskCount} tasks</Typography>
          </Box>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
            <CheckCircle sx={{ fontSize: 14, color: 'success.main' }} />
            <Typography variant="caption" color="success.main" fontWeight={600}>{project.completedCount} done</Typography>
          </Box>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
            <RadioButtonUnchecked sx={{ fontSize: 14, color: 'warning.main' }} />
            <Typography variant="caption" color="warning.main" fontWeight={600}>{project.pendingCount} pending</Typography>
          </Box>
        </Box>

        {project.taskCount > 0 && (
          <Box>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
              <Typography variant="caption" color="text.secondary">Progress</Typography>
              <Typography variant="caption" fontWeight={700} color="primary.main">{completion}%</Typography>
            </Box>
            <LinearProgress variant="determinate" value={completion}
              sx={{ height: 6, borderRadius: 3, bgcolor: 'grey.100',
                '& .MuiLinearProgress-bar': {
                  borderRadius: 3,
                  background: completion === 100
                    ? 'linear-gradient(90deg,#10b981,#059669)'
                    : 'linear-gradient(90deg,#6366f1,#8b5cf6)',
                },
              }}
            />
          </Box>
        )}
      </CardContent>

   
      <Box sx={{ px: 3, py: 1.5, borderTop: '1px solid', borderColor: 'divider',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75 }}>
          <Avatar sx={{ width: 22, height: 22, fontSize: '0.65rem', bgcolor: 'primary.light', color: 'primary.dark' }}>
            {project.createdBy?.name?.[0]}
          </Avatar>
          <Typography variant="caption" color="text.secondary">{project.createdBy?.name}</Typography>
        </Box>
        <Typography variant="caption" color="text.secondary">
          {new Date(project.createdAt).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}
        </Typography>
      </Box>
    </Card>
  )
}


const ProjectSkeleton = () => (
  <Card sx={{ height: 240 }}>
    <CardContent sx={{ p: 3 }}>
      <Box sx={{ display: 'flex', gap: 2, mb: 2 }}>
        <Skeleton variant="rounded" width={46} height={46} sx={{ borderRadius: 3 }} />
        <Box sx={{ flex: 1 }}>
          <Skeleton variant="text" width="65%" height={28} />
          <Skeleton variant="text" width="40%" height={20} />
        </Box>
      </Box>
      <Skeleton variant="text" width="90%" />
      <Skeleton variant="text" width="55%" />
      <Box sx={{ mt: 2 }}><Skeleton variant="rounded" height={6} sx={{ borderRadius: 3 }} /></Box>
    </CardContent>
  </Card>
)


const Dashboard = () => {
  const dispatch  = useNavigate() // eslint-disable-line
  const navigate  = useNavigate()
  const reduxDispatch = useDispatch()
  const { list: projects, isLoading, error } = useSelector((s) => s.projects)
  const { user } = useSelector((s) => s.auth)
  const [dialogOpen, setDialogOpen] = useState(false)

  useEffect(() => { reduxDispatch(fetchProjects()) }, [])

  const handleDelete = (id) => {
    if (window.confirm('Delete this project and all its tasks? This cannot be undone.')) {
      reduxDispatch(deleteProject(id))
    }
  }

  const totalTasks     = projects.reduce((s, p) => s + (p.taskCount || 0), 0)
  const totalCompleted = projects.reduce((s, p) => s + (p.completedCount || 0), 0)
  const totalPending   = projects.reduce((s, p) => s + (p.pendingCount || 0), 0)

  return (
    <Layout>

      <Box sx={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', flexWrap: 'wrap', gap: 2, mb: 4 }}>
        <Box>
          <Typography variant="h4" fontWeight={800} gutterBottom>
            👋 Welcome back, {user?.name?.split(' ')[0]}
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Here's what's happening across your projects today.
          </Typography>
        </Box>
        <Box sx={{ display: 'flex', gap: 1.5 }}>
          {user?.role === 'Admin' && (
            <Button variant="outlined" startIcon={<People />} onClick={() => navigate('/admin/users')}
              sx={{ borderRadius: 3 }}>
              Users
            </Button>
          )}
          <Button variant="contained" startIcon={<Add />} onClick={() => setDialogOpen(true)}
            sx={{ borderRadius: 3, background: 'linear-gradient(135deg,#6366f1,#8b5cf6)', boxShadow: '0 4px 14px rgba(99,102,241,0.35)' }}>
            New Project
          </Button>
        </Box>
      </Box>

      <Box sx={{ display: 'flex', gap: 2, mb: 4, flexWrap: 'wrap' }}>
        <StatCard icon={<Folder />}               label="Projects"  value={projects.length} color="primary.main" />
        <StatCard icon={<Inventory2 />}            label="Total Tasks"   value={totalTasks}      color="info.main" />
        <StatCard icon={<CheckCircle />}           label="Completed"     value={totalCompleted}  color="success.main" />
        <StatCard icon={<RadioButtonUnchecked />}  label="Pending"       value={totalPending}    color="warning.main" />
      </Box>

      {error && <Alert severity="error" sx={{ mb: 3, borderRadius: 2 }}>{error}</Alert>}

      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 2.5 }}>
        <Typography variant="h6" fontWeight={700}>
          {user?.role === 'Admin' ? 'All Projects' : 'My Projects'}
        </Typography>
        <Chip label={projects.length} size="small" color="primary" sx={{ height: 22, fontWeight: 700 }} />
      </Box>

      {isLoading ? (
        <Grid container spacing={3}>
          {[1,2,3,4,5,6].map((i) => (
            <Grid item xs={12} sm={6} lg={4} key={i}><ProjectSkeleton /></Grid>
          ))}
        </Grid>
      ) : projects.length === 0 ? (
        <Box sx={{ textAlign: 'center', py: 10 }}>
          <Box sx={{
            width: 80, height: 80, borderRadius: 5, mx: 'auto', mb: 3,
            background: 'linear-gradient(135deg,#eef2ff,#f5f3ff)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <RocketLaunch sx={{ fontSize: 40, color: 'primary.main' }} />
          </Box>
          <Typography variant="h5" fontWeight={700} gutterBottom>No projects yet</Typography>
          <Typography variant="body1" color="text.secondary" mb={3}>
            Create your first project to start managing tasks.
          </Typography>
          <Button variant="contained" startIcon={<Add />} onClick={() => setDialogOpen(true)}
            sx={{ borderRadius: 3, background: 'linear-gradient(135deg,#6366f1,#8b5cf6)' }}>
            Create First Project
          </Button>
        </Box>
      ) : (
        <Grid container spacing={3}>
          {projects.map((p) => (
            <Grid item xs={12} sm={6} lg={4} key={p._id}>
              <ProjectCard
                project={p}
                currentUserId={user?.id}
                isAdmin={user?.role === 'Admin'}
                onOpen={(id) => navigate(`/projects/${id}`)}
                onDelete={handleDelete}
              />
            </Grid>
          ))}
        </Grid>
      )}

      <CreateProjectDialog open={dialogOpen} onClose={() => setDialogOpen(false)} />
    </Layout>
  )
}

export default Dashboard
