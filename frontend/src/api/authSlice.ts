import {
  createAsyncThunk,
  createSlice,
  type PayloadAction,
} from '@reduxjs/toolkit'
import type { User } from '../models/User'
import axiosInstance from './axiosInstance'
import Cookies from 'js-cookie'

interface AuthState {
  user: User | null
}

const initialState: AuthState = {
  user: null,
}

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setCredentials: (state, action: PayloadAction<User>) => {
      state.user = action.payload
    },

    logout: (state) => {
      state.user = null
    },
  },
})
export const loginUser = createAsyncThunk<
  { user: User },
  { username: string; password: string },
  { rejectValue: string }
>('/Auth/login', async ({ username, password }, { rejectWithValue }) => {
  try {
    const response = await axiosInstance.post<{ user: User }>(
      `/api/Auth/login`,
      {
        username,
        password,
      },
    )
    console.log('API raw response:', response.data)
    const user = response.data.user ?? (response.data as unknown as User)
    Cookies.set('employeeName', user.employeeName, {
      expires: user.ttl / (60 * 24),
      sameSite: 'strict',
    })

    Cookies.set('storedEmpID', user.storedEmpID, {
      expires: user.ttl / (60 * 24),
      sameSite: 'strict',
    })

    Cookies.set('_id', user._id, {
      expires: user.ttl / (60 * 24),
      sameSite: 'strict',
    })

    Cookies.set('emptyModules', user.emptyModules, {
      expires: user.ttl / (60 * 24),
      sameSite: 'strict',
    })

    Cookies.set('authorizedEmp', user.authorizedEmp, {
      expires: user.ttl / (60 * 24),
      sameSite: 'strict',
    })

    Cookies.set('access_token', user.token, {
      expires: user.ttl / (60 * 24),
      sameSite: 'strict',
    })
    return { user }
  } catch (error: any) {
    console.log(error.response?.data?.message)
    return rejectWithValue(error.response?.data?.message || 'Login failed')
  }
})
export const logoutUser = createAsyncThunk('auth/logoutUser', async () => {
  try {
    await axiosInstance.post('/api/Auth/logout')
    Cookies.remove('employeeName')
    Cookies.remove('storedEmpID')
    Cookies.remove('_id')
    Cookies.remove('emptyModules')
    Cookies.remove('authorizedEmp')
    Cookies.remove('access_token')

    return { success: true }
  } catch (error: any) {
    return { success: false }
  }
})

export const { setCredentials, logout } = authSlice.actions

export default authSlice.reducer
