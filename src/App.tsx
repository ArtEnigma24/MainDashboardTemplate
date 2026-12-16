import './App.css'
import Cards from './components/Cards/Index';
import Sidebar from './components/Sidebar/Index'
import { SidebarProvider, useSidebarContext } from './components/Sidebar/Context'
import BgImage from "./assets/gren-B1Q_fj1t.png"

const Layout = () => {
  const { collapsed } = useSidebarContext()
  return (
    <div className='min-h-screen bg-cover bg-no-repeat' style={{ backgroundImage: `url(${BgImage})` }}>
      <Sidebar />
      <main className={`p-5 transition-all duration-200 ease-in-out ${collapsed ? 'ml-16' : 'ml-64'}`}>
        <Cards />
      </main>
    </div>
  )
}

function App() {
  return (
    <SidebarProvider>
      <Layout />
    </SidebarProvider>
  )
}

export default App
