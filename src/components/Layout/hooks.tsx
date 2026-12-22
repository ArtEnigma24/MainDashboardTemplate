import Cards from '../Cards/index'
import ResetPassword from '../ResetPassword/index'
import ChangeDetails from '../ChangeDetails/index'
import Register from '../Register/index'
import { useSidebarContext } from '../Sidebar/context'

export const useLayout = () => {
  const { active } = useSidebarContext()

  const renderPage = () => {
    switch (active) {
      case 'ResetPassword': return <ResetPassword />
      case 'ChangeDetails': return <ChangeDetails />
      case 'Register':      return <Register />
      default:              return <Cards />
    }
  }

  return { renderPage }
}
