import { createApi } from "@reduxjs/toolkit/query/react";
import { APP_BASE_QUERY } from "./config";
interface DashboardAccess {
    canAccessAms: boolean;
    canResetPassword: boolean;
    canAccessFms: boolean;
    canRegister: boolean;
}
export const dashBoardApi  = createApi({
  reducerPath: 'dashBoardApi', 
  baseQuery: APP_BASE_QUERY, 
  tagTypes: ['dashbaord'],
  endpoints: (builder) => ({
    dashboardAccess: builder.query<DashboardAccess, void>({
        query: () => ({
            url: "Auth/DashboardAccess",
            method: "GET",
        }),
    }),
  })
});
export const { useDashboardAccessQuery } = dashBoardApi;

