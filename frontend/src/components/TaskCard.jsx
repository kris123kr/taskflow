import { useDispatch, useSelector } from 'react-redux'
import {
  Card, CardContent, Box, Typography, Chip, IconButton,
  Avatar, Tooltip, Select, MenuItem, FormControl,
} from '@mui/material'
import { Edit, Delete, CalendarToday } from '@mui/icons-material'
import { updateTask, deleteTask } from '../features/tasks/tasksSlice'

const PRIORITY_COLOR = { Low: 'success', Medium: 'warning', High: 'error' }
const STATUS_STYLE   = {
  'Todo':        { bg: '#f1f5f9', color: '#475569' },
  'In Progress': { bg: '#fffbeb', color: '#d97706' },
  'Completed':   { bg: '#f0fdf4', color: '#16a34a' },
}


const TaskCard = ({ task, onEdit, canManage }) => {
  const dispatch = useDispatch()
  const { user } = useSelector((s) => s.auth)

  const isAssigned   = task.assignedTo?._id === user?.id || task.assignedTo === user?.id
  const canEditStatus = canManage || isAssigned
  const style         = STATUS_STYLE[task.status] || STATUS_STYLE['Todo']

  const handleStatusChange = (e) =>
    dispatch(updateTask({ id: task._id, data: { status: e.target.value } }))

  const handleDelete = () => {
    if (window.confirm(`Delete "${task.title}"?`)) dispatch(deleteTask(task._id))
  }

  return (
    <Card sx={{
      mb: 2, borderRadius: 3,
      boxShadow: '0 1px 3px rgba(0,0,0,0.06)',
      '&:hover': { transform: 'none', boxShadow: '0 4px 16px rgba(99,102,241,0.10)' },
    }}>
      <CardContent sx={{ p: 2.5, '&:last-child': { pb: 2.5 } }}>

        {/* ── Top row ─────────────────────────────── */}
        <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1 }}>

          {/* Badges + title */}
          <Box sx={{ flex: 1 }}>
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.75, mb: 0.75 }}>
              <Chip
                label={task.priority} size="small"
                color={PRIORITY_COLOR[task.priority] || 'default'} variant="outlined"
                sx={{ height: 22, fontSize: '0.7rem' }}
              />
              <Box sx={{ px: 1, py: 0.25, borderRadius: 1.5, bgcolor: style.bg }}>
                <Typography variant="caption" fontWeight={700} sx={{ color: style.color }}>
                  {task.status}
                </Typography>
              </Box>
            </Box>

            <Typography variant="body1" fontWeight={600} sx={{ lineHeight: 1.4 }}>
              {task.title}
            </Typography>

            {task.description && (
              <Typography variant="body2" color="text.secondary" sx={{
                mt: 0.4, fontSize: '0.8rem',
                display: '-webkit-box', WebkitLineClamp: 2,
                WebkitBoxOrient: 'vertical', overflow: 'hidden',
              }}>
                {task.description}
              </Typography>
            )}
          </Box>

          {/* Action buttons (owner / admin only) */}
          {canManage && (
            <Box sx={{ display: 'flex', gap: 0.25, flexShrink: 0 }}>
              <Tooltip title="Edit">
                <IconButton size="small" onClick={() => onEdit(task)} sx={{ color: 'primary.main' }}>
                  <Edit sx={{ fontSize: 17 }} />
                </IconButton>
              </Tooltip>
              <Tooltip title="Delete">
                <IconButton size="small" onClick={handleDelete} sx={{ color: 'error.main' }}>
                  <Delete sx={{ fontSize: 17 }} />
                </IconButton>
              </Tooltip>
            </Box>
          )}
        </Box>

        {/* ── Bottom row ──────────────────────────── */}
        <Box sx={{
          display: 'flex', alignItems: 'center',
          justifyContent: 'space-between', flexWrap: 'wrap',
          gap: 1, mt: 1.5,
        }}>
          {/* Meta: assignee + due date */}
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
            {task.assignedTo && (
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                <Avatar sx={{ width: 20, height: 20, fontSize: '0.6rem', bgcolor: 'primary.main' }}>
                  {task.assignedTo.name?.[0] || '?'}
                </Avatar>
                <Typography variant="caption" color="text.secondary" fontWeight={500}>
                  {task.assignedTo.name}
                </Typography>
              </Box>
            )}
            {task.dueDate && (
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.4 }}>
                <CalendarToday sx={{ fontSize: 13, color: 'text.secondary' }} />
                <Typography variant="caption" color="text.secondary">
                  {new Date(task.dueDate).toLocaleDateString('en-IN', { day: '2-digit', month: 'short' })}
                </Typography>
              </Box>
            )}
          </Box>

          {/* Quick-change status select */}
          {canEditStatus && (
            <FormControl size="small">
              <Select
                value={task.status}
                onChange={handleStatusChange}
                sx={{
                  fontSize: '0.75rem', height: 28, borderRadius: 2,
                  bgcolor: style.bg, color: style.color,
                  '& .MuiOutlinedInput-notchedOutline': { borderColor: 'transparent' },
                  '&:hover .MuiOutlinedInput-notchedOutline': { borderColor: 'primary.light' },
                  '& .MuiSelect-icon': { color: style.color },
                }}
              >
                <MenuItem value="Todo">Todo</MenuItem>
                <MenuItem value="In Progress">In Progress</MenuItem>
                <MenuItem value="Completed">Completed</MenuItem>
              </Select>
            </FormControl>
          )}
        </Box>

      </CardContent>
    </Card>
  )
}

export default TaskCard
