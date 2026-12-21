import { createSlice, createAsyncThunk, type PayloadAction } from '@reduxjs/toolkit'
import Cookies from 'js-cookie'
import axios from './api'
import type { User } from '../models/user'
import { API_BASE_URL, APP_ENVIRONMENT } from './config'

interface AuthState {
  user: User | null
  status: 'idle' | 'loading' | 'failed'
  error: string | null
}

const initialState: AuthState = {
  user: null,
  status: 'idle',
  error: null,
}

export const loginUser = createAsyncThunk<
  { user: User },
  { username: string },
  { rejectValue: string }
>('/Auth', async ({ username }, { rejectWithValue }) => {
  try {
    if (APP_ENVIRONMENT === 'production') {
      const response = await axios.post<{ user: User }>(
        '/login',
        { username },
        { withCredentials: true },
      )

      const user = response.data.user

      Cookies.set('employee_id', user.storedEmpID.toString(), {
        expires: user.ttl / (60 * 24),
        sameSite: 'strict',
      })

      return { user }
    } else {
      const response = await axios.post<{ user: User }>('/Auth', {
        username,
      })
      const user = response.data.user

      Cookies.set('id', user._id.toString(), {
        expires: user.ttl / (60 * 24),
        sameSite: 'strict',
      })

      Cookies.set('access_token', user.token, {
        expires: user.ttl / (60 * 24),
        sameSite: 'strict',
      })
 
      Cookies.set('employee_name', user.employeeName, {
        expires: user.ttl / (60 * 24),
        sameSite: 'strict',
      })

      return { user }
    }
  } catch (err: any) {
    return rejectWithValue(err.response?.data?.message || 'Login failed')
  }
})

export const logoutUser = createAsyncThunk('auth/logoutUser', async () => {
  try {
    if (APP_ENVIRONMENT === 'production') {

      await axios.post('/logout', {}, { withCredentials: true })

      Cookies.remove('employee_id')
    } else {
      await axios.post('/logout')

      Cookies.remove('employee_id')

      Cookies.remove('id')

      Cookies.remove('employee_name')
      
      Cookies.remove('employee_id')

    }

    return { success: true }
  } catch (err: any) {
    return { success: false }
  }
})

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setCredentials: (state, action: PayloadAction<User>) => {
      state.user = action.payload
    },
    clearAuth: (state) => {
      state.user = null
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginUser.pending, (state) => {
        state.status = 'loading'
        state.error = null
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.status = 'idle'
        state.user = action.payload.user
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.payload ?? 'Login failed'
      })
      .addCase(logoutUser.fulfilled, (state) => {
        state.user = null
        state.status = 'idle'
      })
  },
})

export const { setCredentials, clearAuth } = authSlice.actions
export default authSlice.reducer
