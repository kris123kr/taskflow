import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { projectsAPI } from '../../api'

export const fetchProjects = createAsyncThunk('projects/fetchAll', async (_, { rejectWithValue }) => {
  try { return (await projectsAPI.getAll()).data.data }
  catch (err) { return rejectWithValue(err.response?.data?.message || 'Failed to load projects') }
})

export const fetchProjectById = createAsyncThunk('projects/fetchById', async (id, { rejectWithValue }) => {
  try { return (await projectsAPI.getById(id)).data.data }
  catch (err) { return rejectWithValue(err.response?.data?.message || 'Project not found') }
})

export const createProject = createAsyncThunk('projects/create', async (data, { rejectWithValue }) => {
  try { return (await projectsAPI.create(data)).data.data }
  catch (err) { return rejectWithValue(err.response?.data?.message || 'Failed to create project') }
})

export const deleteProject = createAsyncThunk('projects/delete', async (id, { rejectWithValue }) => {
  try { await projectsAPI.delete(id); return id }
  catch (err) { return rejectWithValue(err.response?.data?.message || 'Failed to delete project') }
})

const projectsSlice = createSlice({
  name: 'projects',
  initialState: { list: [], currentProject: null, isLoading: false, error: null },
  reducers: {
    clearProjectError(s)    { s.error = null },
    clearCurrentProject(s)  { s.currentProject = null },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProjects.pending,   (s) => { s.isLoading = true;  s.error = null })
      .addCase(fetchProjects.fulfilled, (s, a) => { s.isLoading = false; s.list = a.payload })
      .addCase(fetchProjects.rejected,  (s, a) => { s.isLoading = false; s.error = a.payload })

      .addCase(fetchProjectById.pending,   (s) => { s.isLoading = true })
      .addCase(fetchProjectById.fulfilled, (s, a) => { s.isLoading = false; s.currentProject = a.payload })
      .addCase(fetchProjectById.rejected,  (s, a) => { s.isLoading = false; s.error = a.payload })

      .addCase(createProject.pending,   (s) => { s.isLoading = true;  s.error = null })
      .addCase(createProject.fulfilled, (s, a) => { s.isLoading = false; s.list.unshift(a.payload) })
      .addCase(createProject.rejected,  (s, a) => { s.isLoading = false; s.error = a.payload })

      .addCase(deleteProject.fulfilled, (s, a) => { s.list = s.list.filter((p) => p._id !== a.payload) })
  },
})

export const { clearProjectError, clearCurrentProject } = projectsSlice.actions
export default projectsSlice.reducer
