import { createApi } from '@reduxjs/toolkit/query/react'
import { APP_BASE_QUERY } from './config'
import type { DashboardAccess } from '../models/DashboardAccess'

export const dashboardApi = createApi({
  reducerPath: 'dashboardApi',
  baseQuery: APP_BASE_QUERY,
  endpoints: (builder) => ({
    dashboardAccess: builder.query<DashboardAccess, void>({
      query: () => 'Auth/DashboardAccess',
    }),
  }),
})

export const { useDashboardAccessQuery } = dashboardApi
