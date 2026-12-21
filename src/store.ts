import { configureStore } from '@reduxjs/toolkit'
import { dashApi } from "./services/dashBoardApi"
import { LoginApi } from "./api/loginSlice"
import { authApi } from "./api/authApi"
import authReducer from "./api/authSlice"

export const store = configureStore({
  reducer: {
    auth: authReducer,
    [dashApi.reducerPath]: dashApi.reducer,
    [LoginApi.reducerPath]: LoginApi.reducer,
    [authApi.reducerPath]: authApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(
      dashApi.middleware,
      LoginApi.middleware,
      authApi.middleware,
    ),
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
