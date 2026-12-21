import BgImage from '../../assets/gren-B1Q_fj1t.png'
import { Sidebar } from "../Sidebar";
import { useLayout } from './hooks'
const Layout = () => {
  const { renderPage } = useLayout()

  return (
    <div className='min-h-screen bg-cover bg-no-repeat' style={{ backgroundImage: `url(${BgImage})` }}>
      <Sidebar />
      <main className={`p-5 transition-all duration-200 ease-in-out md:ml-16 md:ml-64`}>
        {renderPage()}
      </main>
    </div>
  )
}

export default Layout
