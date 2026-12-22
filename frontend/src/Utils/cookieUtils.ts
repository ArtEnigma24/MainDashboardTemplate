import Cookies from 'js-cookie'
import type { User } from '../models/User'

export const userCookies = {
  getEmployeeName: () => Cookies.get('employeeName'),

  getStoredEmpID: () => Cookies.get('storedEmpID'),

  getId: () => Cookies.get('_id'),

  getEmptyModules: () => Cookies.get('emptyModules'),

  getAuthorizedEmp: () => Cookies.get('authorizedEmp'),

  getAccessToken: () => Cookies.get('access_token'),

  getUser: (): Partial<User> => ({
    employeeName: Cookies.get('employeeName'),
    storedEmpID: Cookies.get('storedEmpID'),
    _id: Cookies.get('_id'),
    emptyModules: Cookies.get('emptyModules'),
    authorizedEmp: Cookies.get('authorizedEmp'),
    token: Cookies.get('access_token'),
  }),
}
