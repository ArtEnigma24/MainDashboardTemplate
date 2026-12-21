import { createApi } from "@reduxjs/toolkit/query/react";
import { APP_BASE_QUERY } from "./config";
import { loginUser } from "./authSlice";

interface LoginRequest {
    username: string;
    password: string;
}
interface LoginResponse {
    token: string;
}

export const LoginApi = createApi({
    reducerPath: 'loginApi',
    baseQuery: APP_BASE_QUERY,
    endpoints: (builder) => ({
        login: builder.mutation<LoginResponse, LoginRequest>({
            query: (credentials) => ({
                url: "Auth/login",
                method: "POST",
                body: credentials,
            }),
            async onQueryStarted(arg, { dispatch, queryFulfilled }) {
                try {
                    await queryFulfilled;
                    await dispatch(loginUser({ username: arg.username }));
                } catch (error) {
                    console.log("Authentication failed", error);
                }
            },
        }),
    }),
})

export const { useLoginMutation } = LoginApi;
