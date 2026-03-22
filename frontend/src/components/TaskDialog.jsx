import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useForm, Controller } from 'react-hook-form'
import {
  Dialog, DialogTitle, DialogContent, DialogActions,
  TextField, Button, CircularProgress, Alert, Typography,
  Box, IconButton, Grid, Select, MenuItem, FormControl,
  InputLabel, FormHelperText,
} from '@mui/material'
import { Close, TaskAlt } from '@mui/icons-material'
import { createTask, updateTask, clearTaskError } from '../features/tasks/tasksSlice'

const STATUS_OPTIONS   = ['Todo', 'In Progress', 'Completed']
const PRIORITY_OPTIONS = ['Low', 'Medium', 'High']

const TaskDialog = ({ open, onClose, projectId, task = null, users = [] }) => {
  const dispatch = useDispatch()
  const { isLoading, error } = useSelector((s) => s.tasks)
  const isEdit = Boolean(task)

  const { register, control, handleSubmit, reset, formState: { errors } } = useForm()

  useEffect(() => {
    if (open) {
      reset(isEdit ? {
        title:       task.title,
        description: task.description || '',
        status:      task.status,
        priority:    task.priority,
        assignedTo:  task.assignedTo?._id || task.assignedTo || '',
        dueDate:     task.dueDate ? task.dueDate.slice(0, 10) : '',
      } : {
        title: '', description: '', status: 'Todo', priority: 'Medium', assignedTo: '', dueDate: '',
      })
    } else {
      dispatch(clearTaskError())
    }
  }, [open, task])

  const onSubmit = async (data) => {
    const payload = {
      ...data,
      assignedTo: data.assignedTo || null,
      dueDate:    data.dueDate    || null,
      ...(!isEdit && { projectId }),
    }
    const result = isEdit
      ? await dispatch(updateTask({ id: task._id, data: payload }))
      : await dispatch(createTask(payload))

    if (!result.error) onClose()
  }

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">

      <DialogTitle sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', pb: 1 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
          <Box sx={{
            width: 38, height: 38, borderRadius: 2, flexShrink: 0,
            background: isEdit
              ? 'linear-gradient(135deg,#6366f1,#8b5cf6)'
              : 'linear-gradient(135deg,#10b981,#059669)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <TaskAlt sx={{ color: '#fff', fontSize: 18 }} />
          </Box>
          <Box>
            <Typography variant="h6" fontWeight={700}>{isEdit ? 'Edit Task' : 'New Task'}</Typography>
            <Typography variant="caption" color="text.secondary">
              {isEdit ? 'Update task details' : 'Add a task to this project'}
            </Typography>
          </Box>
        </Box>
        <IconButton size="small" onClick={onClose}><Close fontSize="small" /></IconButton>
      </DialogTitle>


      <DialogContent dividers sx={{ pt: 2.5 }}>
        {error && (
          <Alert severity="error" sx={{ mb: 2, borderRadius: 2 }}>{error}</Alert>
        )}

        <Box component="form" id="task-form" onSubmit={handleSubmit(onSubmit)} noValidate>


          <TextField
            label="Task Title *" fullWidth autoFocus margin="normal"
            placeholder="e.g. Implement authentication module"
            error={!!errors.title}
            helperText={errors.title?.message}
            {...register('title', {
              required: 'Task title is required',
              maxLength: { value: 200, message: 'Max 200 characters' },
            })}
          />


          <TextField
            label="Description" fullWidth multiline rows={2} margin="normal"
            placeholder="Describe what needs to be done…"
            {...register('description', { maxLength: { value: 1000, message: 'Max 1000 characters' } })}
          />


          <Grid container spacing={2} sx={{ mt: 0.5 }}>
            <Grid item xs={6}>
              <FormControl fullWidth error={!!errors.status}>
                <InputLabel>Status</InputLabel>
                <Controller name="status" control={control}
                  render={({ field }) => (
                    <Select {...field} label="Status">
                      {STATUS_OPTIONS.map((s) => <MenuItem key={s} value={s}>{s}</MenuItem>)}
                    </Select>
                  )}
                />
                {errors.status && <FormHelperText>{errors.status.message}</FormHelperText>}
              </FormControl>
            </Grid>

            <Grid item xs={6}>
              <FormControl fullWidth error={!!errors.priority}>
                <InputLabel>Priority</InputLabel>
                <Controller name="priority" control={control}
                  render={({ field }) => (
                    <Select {...field} label="Priority">
                      {PRIORITY_OPTIONS.map((p) => <MenuItem key={p} value={p}>{p}</MenuItem>)}
                    </Select>
                  )}
                />
                {errors.priority && <FormHelperText>{errors.priority.message}</FormHelperText>}
              </FormControl>
            </Grid>


            <Grid item xs={6}>
              <FormControl fullWidth>
                <InputLabel>Assign To</InputLabel>
                <Controller name="assignedTo" control={control}
                  render={({ field }) => (
                    <Select {...field} label="Assign To">
                      <MenuItem value=""><em>Unassigned</em></MenuItem>
                      {users.map((u) => (
                        <MenuItem key={u._id} value={u._id}>{u.name}</MenuItem>
                      ))}
                    </Select>
                  )}
                />
              </FormControl>
            </Grid>


            <Grid item xs={6}>
              <TextField
                label="Due Date" type="date" fullWidth
                InputLabelProps={{ shrink: true }}
                error={!!errors.dueDate}
                helperText={errors.dueDate?.message}
                {...register('dueDate')}
              />
            </Grid>
          </Grid>

        </Box>
      </DialogContent>


      <DialogActions sx={{ px: 3, py: 2 }}>
        <Button onClick={onClose} color="inherit" variant="outlined">Cancel</Button>
        <Button
          type="submit" form="task-form"
          variant="contained" disabled={isLoading}
          color={isEdit ? 'primary' : 'success'}
          sx={{ minWidth: 130 }}
        >
          {isLoading
            ? <CircularProgress size={18} color="inherit" />
            : isEdit ? 'Save Changes' : 'Create Task'}
        </Button>
      </DialogActions>

    </Dialog>
  )
}

export default TaskDialog
