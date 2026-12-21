import axios from 'axios'
import { store } from '../store'
import { API_BASE_URL, APP_ENVIRONMENT } from './config'
import Cookies from 'js-cookie'

axios.defaults.baseURL = API_BASE_URL
axios.defaults.headers.common['Content-Type'] = 'application/json'
axios.defaults.headers.common['Accept'] = 'application/json'
axios.defaults.withCredentials = true

axios.interceptors.request.use((config) => {
  if (APP_ENVIRONMENT === 'development') {
    const user = store.getState().auth.user
    let token: string | undefined = user?.accessToken

    if (!token) {
      token = Cookies.get('access_token')
    }

    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
  }

  return config
})

export default axios
