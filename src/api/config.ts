import { fetchBaseQuery } from '@reduxjs/toolkit/query'
import type { AppEnvironment } from '../constants/AppEnvironment'
// import type { RootState } from '../store'
import Cookies from 'js-cookie'
// 1. development - local environment
// 2. production - deploy
export const APP_ENVIRONMENT: AppEnvironment = 'development' as AppEnvironment

export const API_BASE_URL =
  APP_ENVIRONMENT === 'production'
    ? 'https://main.cathaylandinc.com/api/'
    : 'https://localhost:7251/api/'

export const APP_BASE_QUERY =
  APP_ENVIRONMENT === 'production'
    ? fetchBaseQuery({
        baseUrl: API_BASE_URL,
        credentials: 'include',
      })
    : fetchBaseQuery({
        baseUrl: API_BASE_URL,
        credentials: 'include',
        prepareHeaders: (headers, { getState }) => {
          // const state = getState() as RootState
          // const token =state.User.token || Cookies.get("access_token");
          const token = Cookies.get("access_token");
          if (token) headers.set('Authorization', `Bearer ${token}`)
          return headers
        },
      })

export const systemAdminUsers = ['SCJ020504']
