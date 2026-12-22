import { createApi} from "@reduxjs/toolkit/query";
import { APP_BASE_QUERY } from './config'

interface employeeId{
    employeeId: string
}
export const userApi = createApi({
    reducerPath: 'resetPasswordApi', 
    baseQuery: APP_BASE_QUERY, 
    endpoints: (builder) => ({
        
    })
})