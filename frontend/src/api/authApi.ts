import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
import type { User } from '../models/User'

interface LoginRequest {
  username: string
  password: string
}
interface LoginResponse {
  token: string
  user: User
}

export const authApi = createApi({
  reducerPath: 'authApi',
  baseQuery: fetchBaseQuery({
    baseUrl: 'https://localhost:7251/api/',
  }),
  endpoints: (builder) => ({
    login: builder.mutation<LoginResponse, LoginRequest>({
      query: (credentials) => ({
        url: 'Auth/login',
        method: 'POST',
        body: credentials,
      }),
    }),
  }),
})
export const { useLoginMutation } = authApi
