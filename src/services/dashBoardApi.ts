import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { API_BASE_URL } from "../api/config";
interface employeeId{
    employeeId: string
}

interface ChangeDetailsRequest {
    newPassword: string
    fname: string
}

export const dashApi = createApi({
    reducerPath: "dashApi",
    baseQuery: fetchBaseQuery({
        baseUrl: API_BASE_URL,
    }),
    endpoints: (builder) => ({
        resetPassword: builder.mutation<void, employeeId>({
            query: (credentials) => ({
                 url: "Auth/ResetPassword",
                 method: "POST", 
                 body: credentials, 
                 headers: {
                      Authorization: `Bearer ${localStorage.getItem("token")}`,
                 }
            })
        }),
        changeDetails: builder.mutation<void, ChangeDetailsRequest>({
            query: (body) => ({
                url: "Auth/ChangeDetails",
                method: "POST",
                body,
                headers: {
                    Authorization: `Bearer ${localStorage.getItem("token")}`,
                },
            }),
        })
    }),
});

export const {useResetPasswordMutation, useChangeDetailsMutation } = dashApi;
