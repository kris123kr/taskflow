import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { tasksAPI } from '../../api'

export const fetchTasks = createAsyncThunk('tasks/fetchByProject', async ({ projectId, status }, { rejectWithValue }) => {
  try { return (await tasksAPI.getByProject(projectId, status)).data.data }
  catch (err) { return rejectWithValue(err.response?.data?.message || 'Failed to load tasks') }
})

export const createTask = createAsyncThunk('tasks/create', async (data, { rejectWithValue }) => {
  try { return (await tasksAPI.create(data)).data.data }
  catch (err) { return rejectWithValue(err.response?.data?.message || 'Failed to create task') }
})

export const updateTask = createAsyncThunk('tasks/update', async ({ id, data }, { rejectWithValue }) => {
  try { return (await tasksAPI.update(id, data)).data.data }
  catch (err) { return rejectWithValue(err.response?.data?.message || 'Failed to update task') }
})

export const deleteTask = createAsyncThunk('tasks/delete', async (id, { rejectWithValue }) => {
  try { await tasksAPI.delete(id); return id }
  catch (err) { return rejectWithValue(err.response?.data?.message || 'Failed to delete task') }
})

const tasksSlice = createSlice({
  name: 'tasks',
  initialState: { list: [], isLoading: false, error: null },
  reducers: {
    clearTaskError(s) { s.error = null },
    clearTasks(s)     { s.list = [] },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchTasks.pending,   (s) => { s.isLoading = true;  s.error = null })
      .addCase(fetchTasks.fulfilled, (s, a) => { s.isLoading = false; s.list = a.payload })
      .addCase(fetchTasks.rejected,  (s, a) => { s.isLoading = false; s.error = a.payload })

      .addCase(createTask.pending,   (s) => { s.isLoading = true })
      .addCase(createTask.fulfilled, (s, a) => { s.isLoading = false; s.list.unshift(a.payload) })
      .addCase(createTask.rejected,  (s, a) => { s.isLoading = false; s.error = a.payload })

      .addCase(updateTask.fulfilled, (s, a) => {
        const idx = s.list.findIndex((t) => t._id === a.payload._id)
        if (idx !== -1) s.list[idx] = a.payload
      })
      .addCase(deleteTask.fulfilled, (s, a) => {
        s.list = s.list.filter((t) => t._id !== a.payload)
      })
  },
})

export const { clearTaskError, clearTasks } = tasksSlice.actions
export default tasksSlice.reducer
