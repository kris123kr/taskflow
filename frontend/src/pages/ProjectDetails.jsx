import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import {
  Box, Typography, Button, Chip, Alert, Skeleton,
  Breadcrumbs, Link, LinearProgress, Avatar, Divider,
  ToggleButtonGroup, ToggleButton, IconButton, Tooltip,
} from '@mui/material'
import {
  Add, ArrowBack, Inventory2, CheckCircle,
  RadioButtonUnchecked, FiberManualRecord, Refresh,
} from '@mui/icons-material'
import { fetchProjectById, clearCurrentProject } from '../features/projects/projectsSlice'
import { fetchTasks, clearTasks } from '../features/tasks/tasksSlice'
import { usersAPI } from '../api'
import Layout from '../components/Layout'
import StatCard from '../components/StatCard'
import TaskCard from '../components/TaskCard'
import TaskDialog from '../components/TaskDialog'

const STATUS_FILTERS = ['All', 'Todo', 'In Progress', 'Completed']
const FILTER_DOT     = { All: '#6366f1', Todo: '#94a3b8', 'In Progress': '#f59e0b', Completed: '#10b981' }

const ProjectDetails = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const dispatch = useDispatch()

  const { currentProject, isLoading: projLoading } = useSelector((s) => s.projects)
  const { list: tasks, isLoading: tasksLoading, error } = useSelector((s) => s.tasks)
  const { user } = useSelector((s) => s.auth)

  const [filter, setFilter]         = useState('All')
  const [taskDialog, setTaskDialog] = useState({ open: false, task: null })
  const [users, setUsers]           = useState([])

  const isOwner   = currentProject?.createdBy?._id === user?.id
  const canManage = user?.role === 'Admin' || isOwner

  // Load project + tasks + users list
  useEffect(() => {
    dispatch(fetchProjectById(id))
    dispatch(fetchTasks({ projectId: id, status: 'All' }))
    usersAPI.getAll().then((r) => setUsers(r.data.data || [])).catch(() => {})
    return () => { dispatch(clearCurrentProject()); dispatch(clearTasks()) }
  }, [id])

  // Re-fetch when filter changes
  useEffect(() => {
    if (id) dispatch(fetchTasks({ projectId: id, status: filter }))
  }, [filter])

  
  const completedCount  = tasks.filter((t) => t.status === 'Completed').length
  const inProgressCount = tasks.filter((t) => t.status === 'In Progress').length
  const todoCount       = tasks.filter((t) => t.status === 'Todo').length
  const completion      = tasks.length ? Math.round((completedCount / tasks.length) * 100) : 0

  return (
    <Layout>

      {/* ── Breadcrumb ──── */}
      <Breadcrumbs sx={{ mb: 3, fontSize: '0.875rem' }}>
        <Link underline="hover" color="text.secondary" fontWeight={500}
          sx={{ display: 'flex', alignItems: 'center', gap: 0.5, cursor: 'pointer' }}
          onClick={() => navigate('/dashboard')}>
          <ArrowBack sx={{ fontSize: 15 }} /> Dashboard
        </Link>
        <Typography variant="body2" color="text.primary" fontWeight={600}>
          {currentProject?.name || 'Project'}
        </Typography>
      </Breadcrumbs>

      {/* ── Project header ──── */}
      {projLoading ? (
        <Box sx={{ mb: 4 }}>
          <Skeleton variant="text" width={340} height={48} />
          <Skeleton variant="text" width={500} height={24} />
        </Box>
      ) : currentProject ? (
        <Box sx={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', flexWrap: 'wrap', gap: 2, mb: 4 }}>
          <Box>
            <Typography variant="h4" fontWeight={800} gutterBottom>{currentProject.name}</Typography>
            {currentProject.description && (
              <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 600 }}>
                {currentProject.description}
              </Typography>
            )}
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mt: 1 }}>
              <Avatar sx={{ width: 22, height: 22, fontSize: '0.65rem', bgcolor: 'primary.main' }}>
                {currentProject.createdBy?.name?.[0]}
              </Avatar>
              <Typography variant="caption" color="text.secondary">
                By <strong>{currentProject.createdBy?.name}</strong> ·{' '}
                {new Date(currentProject.createdAt).toLocaleDateString('en-IN', { day: '2-digit', month: 'long', year: 'numeric' })}
              </Typography>
            </Box>
          </Box>
          {canManage && (
            <Button variant="contained" startIcon={<Add />}
              onClick={() => setTaskDialog({ open: true, task: null })}
              sx={{ borderRadius: 3, background: 'linear-gradient(135deg,#10b981,#059669)', boxShadow: '0 4px 14px rgba(16,185,129,0.35)' }}>
              Add Task
            </Button>
          )}
        </Box>
      ) : null}

      {/* ── Stats (all-filter only) ───────────── */}
      {filter === 'All' && (
        <Box sx={{ display: 'flex', gap: 2, mb: 3, flexWrap: 'wrap' }}>
          <StatCard icon={<Inventory2 />}           label="Total"       value={tasks.length}    color="primary.main" />
          <StatCard icon={<CheckCircle />}           label="Completed"   value={completedCount}  color="success.main" />
          <StatCard icon={<FiberManualRecord />}     label="In Progress" value={inProgressCount} color="warning.main" />
          <StatCard icon={<RadioButtonUnchecked />}  label="Todo"        value={todoCount}       color="text.secondary" />
        </Box>
      )}

      {/* ── Progress bar ──────── */}
      {filter === 'All' && tasks.length > 0 && (
        <Box sx={{ mb: 3, p: 2.5, borderRadius: 3, border: '1px solid', borderColor: 'divider', bgcolor: 'background.paper' }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
            <Typography variant="body2" fontWeight={600}>Overall Progress</Typography>
            <Typography variant="body2" fontWeight={700} color="primary.main">{completion}%</Typography>
          </Box>
          <LinearProgress variant="determinate" value={completion}
            sx={{ height: 8, borderRadius: 4, bgcolor: 'grey.100',
              '& .MuiLinearProgress-bar': {
                borderRadius: 4,
                background: completion === 100
                  ? 'linear-gradient(90deg,#10b981,#059669)'
                  : 'linear-gradient(90deg,#6366f1,#8b5cf6)',
              },
            }}
          />
        </Box>
      )}

      {/* ── Filter bar ───────── */}
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 2, mb: 2.5 }}>
        <ToggleButtonGroup value={filter} exclusive size="small"
          onChange={(_, v) => { if (v) setFilter(v) }}
          sx={{ '& .MuiToggleButton-root': {
            borderRadius: '8px !important', px: 2, py: 0.6,
            fontSize: '0.78rem', fontWeight: 600, textTransform: 'none',
            border: '1px solid', borderColor: 'divider', mx: 0.25,
            '&.Mui-selected': { bgcolor: 'primary.main', color: '#fff', borderColor: 'primary.main',
              '&:hover': { bgcolor: 'primary.dark' } },
          }}}>
          {STATUS_FILTERS.map((s) => (
            <ToggleButton key={s} value={s}>
              <FiberManualRecord sx={{ fontSize: 10, mr: 0.6,
                color: filter === s ? '#fff' : FILTER_DOT[s] }} />
              {s}
            </ToggleButton>
          ))}
        </ToggleButtonGroup>

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <Chip label={`${tasks.length} tasks`} size="small" color="primary" variant="outlined" />
          <Tooltip title="Refresh">
            <IconButton size="small" onClick={() => dispatch(fetchTasks({ projectId: id, status: filter }))}>
              <Refresh fontSize="small" />
            </IconButton>
          </Tooltip>
        </Box>
      </Box>

      <Divider sx={{ mb: 3 }} />

      {/* ── Task list ────────── */}
      {error && <Alert severity="error" sx={{ mb: 3, borderRadius: 2 }}>{error}</Alert>}

      {tasksLoading ? (
        [1, 2, 3].map((i) => (
          <Box key={i} sx={{ mb: 2, p: 2.5, borderRadius: 3, border: '1px solid', borderColor: 'divider' }}>
            <Box sx={{ display: 'flex', gap: 1, mb: 1 }}>
              <Skeleton variant="rounded" width={70} height={22} sx={{ borderRadius: 1.5 }} />
              <Skeleton variant="rounded" width={80} height={22} sx={{ borderRadius: 1.5 }} />
            </Box>
            <Skeleton variant="text" width="55%" height={26} />
            <Skeleton variant="text" width="80%" height={20} />
          </Box>
        ))
      ) : tasks.length === 0 ? (
        <Box sx={{ textAlign: 'center', py: 8 }}>
          <Box sx={{
            width: 64, height: 64, borderRadius: 4, mx: 'auto', mb: 2.5,
            background: 'linear-gradient(135deg,#f0fdf4,#dcfce7)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <CheckCircle sx={{ fontSize: 32, color: 'success.main' }} />
          </Box>
          <Typography variant="h6" fontWeight={700} gutterBottom>
            {filter === 'All' ? 'No tasks yet' : `No "${filter}" tasks`}
          </Typography>
          <Typography variant="body2" color="text.secondary" mb={3}>
            {filter === 'All' && canManage ? 'Add the first task to get started.' : 'Try a different filter.'}
          </Typography>
          {canManage && filter === 'All' && (
            <Button variant="contained" startIcon={<Add />}
              onClick={() => setTaskDialog({ open: true, task: null })}
              sx={{ borderRadius: 3, background: 'linear-gradient(135deg,#10b981,#059669)' }}>
              Add First Task
            </Button>
          )}
        </Box>
      ) : (
        tasks.map((task) => (
          <TaskCard key={task._id} task={task} canManage={canManage}
            onEdit={(t) => setTaskDialog({ open: true, task: t })} />
        ))
      )}

      {/* ── Task dialog ───── */}
      <TaskDialog
        open={taskDialog.open}
        onClose={() => setTaskDialog({ open: false, task: null })}
        projectId={id}
        task={taskDialog.task}
        users={users}
      />

    </Layout>
  )
}

export default ProjectDetails
