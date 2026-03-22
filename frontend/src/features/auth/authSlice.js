import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { authAPI } from '../../api'


const storedUser  = JSON.parse(localStorage.getItem('user') || 'null')
const storedToken = localStorage.getItem('token') || null


export const registerUser = createAsyncThunk(
  'auth/register',
  async (data, { rejectWithValue }) => {
    try {
      const res = await authAPI.register(data)
      return res.data
    } catch (err) {
      return rejectWithValue(err.response?.data || { message: 'Registration failed' })
    }
  }
)

export const loginUser = createAsyncThunk(
  'auth/login',
  async (data, { rejectWithValue }) => {
    try {
      const res = await authAPI.login(data)
      return res.data
    } catch (err) {
      return rejectWithValue(err.response?.data || { message: 'Login failed' })
    }
  }
)

export const fetchMe = createAsyncThunk(
  'auth/me',
  async (_, { rejectWithValue }) => {
    try {
      const res = await authAPI.getMe()
      return res.data
    } catch (err) {
      return rejectWithValue(err.response?.data)
    }
  }
)

const authSlice = createSlice({
  name: 'auth',
  initialState: {
    user:          storedUser,
    token:         storedToken,
    isLoading:     false,
    error:         null,
    isInitialized: false,
  },
  reducers: {
    logout(state) {
      state.user  = null
      state.token = null
      state.error = null
      localStorage.removeItem('token')
      localStorage.removeItem('user')
    },
    clearError(state) {
      state.error = null
    },
  },
  extraReducers: (builder) => {
    // register
    builder
      .addCase(registerUser.pending,   (s) => { s.isLoading = true;  s.error = null })
      .addCase(registerUser.fulfilled, (s, a) => {
        s.isLoading = false
        s.isInitialized = true
        s.user  = a.payload.user
        s.token = a.payload.token
        localStorage.setItem('token', a.payload.token)
        localStorage.setItem('user',  JSON.stringify(a.payload.user))
      })
      .addCase(registerUser.rejected,  (s, a) => { s.isLoading = false; s.error = a.payload?.message || 'Registration failed' })

    // login
    builder
      .addCase(loginUser.pending,   (s) => { s.isLoading = true;  s.error = null })
      .addCase(loginUser.fulfilled, (s, a) => {
        s.isLoading = false
        s.isInitialized = true
        s.user  = a.payload.user
        s.token = a.payload.token
        localStorage.setItem('token', a.payload.token)
        localStorage.setItem('user',  JSON.stringify(a.payload.user))
      })
      .addCase(loginUser.rejected,  (s, a) => { s.isLoading = false; s.error = a.payload?.message || 'Login failed' })

    // fetchMe
    builder
      .addCase(fetchMe.fulfilled, (s, a) => {
        s.isInitialized = true
        s.user = a.payload.user
        localStorage.setItem('user', JSON.stringify(a.payload.user))
      })
      .addCase(fetchMe.rejected, (s) => {
        s.isInitialized = true
        s.user  = null
        s.token = null
        localStorage.removeItem('token')
        localStorage.removeItem('user')
      })
  },
})

export const { logout, clearError } = authSlice.actions
export default authSlice.reducer
