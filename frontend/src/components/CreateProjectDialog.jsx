import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useForm } from 'react-hook-form'
import {
  Dialog, DialogTitle, DialogContent, DialogActions,
  TextField, Button, CircularProgress, Alert,
  Typography, Box, IconButton,
} from '@mui/material'
import { Close, RocketLaunch } from '@mui/icons-material'
import { createProject, clearProjectError } from '../features/projects/projectsSlice'

const CreateProjectDialog = ({ open, onClose }) => {
  const dispatch = useDispatch()
  const { isLoading, error } = useSelector((s) => s.projects)

  const { register, handleSubmit, reset, formState: { errors } } = useForm()

  useEffect(() => {
    if (!open) { reset(); dispatch(clearProjectError()) }
  }, [open])

  const onSubmit = async (data) => {
    const result = await dispatch(createProject(data))
    if (!result.error) { onClose(); reset() }
  }

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">

      <DialogTitle sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', pb: 1 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
          <Box sx={{
            width: 38, height: 38, borderRadius: 2, flexShrink: 0,
            background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <RocketLaunch sx={{ color: '#fff', fontSize: 18 }} />
          </Box>
          <Box>
            <Typography variant="h6" fontWeight={700}>New Project</Typography>
            <Typography variant="caption" color="text.secondary">Create a new project workspace</Typography>
          </Box>
        </Box>
        <IconButton size="small" onClick={onClose}><Close fontSize="small" /></IconButton>
      </DialogTitle>

      <DialogContent dividers sx={{ pt: 2.5 }}>
        {error && (
          <Alert severity="error" sx={{ mb: 2, borderRadius: 2 }} onClose={() => dispatch(clearProjectError())}>
            {error}
          </Alert>
        )}

        <Box component="form" id="create-project-form" onSubmit={handleSubmit(onSubmit)} noValidate>
          <TextField
            label="Project Name *"
            fullWidth autoFocus margin="normal"
            placeholder="e.g. E-Commerce Platform"
            error={!!errors.name}
            helperText={errors.name?.message}
            {...register('name', {
              required: 'Project name is required',
              maxLength: { value: 100, message: 'Max 100 characters' },
            })}
          />
          <TextField
            label="Description"
            fullWidth multiline rows={3} margin="normal"
            placeholder="Briefly describe what this project is about…"
            error={!!errors.description}
            helperText={errors.description?.message}
            {...register('description', {
              maxLength: { value: 500, message: 'Max 500 characters' },
            })}
          />
        </Box>
      </DialogContent>

      <DialogActions sx={{ px: 3, py: 2 }}>
        <Button onClick={onClose} color="inherit" variant="outlined">Cancel</Button>
        <Button
          type="submit" form="create-project-form"
          variant="contained" disabled={isLoading}
          sx={{ minWidth: 130, background: 'linear-gradient(135deg,#6366f1,#8b5cf6)' }}
        >
          {isLoading ? <CircularProgress size={18} color="inherit" /> : 'Create Project'}
        </Button>
      </DialogActions>

    </Dialog>
  )
}

export default CreateProjectDialog
