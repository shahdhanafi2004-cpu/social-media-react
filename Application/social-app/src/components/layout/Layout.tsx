import { Outlet } from 'react-router-dom'
import AppNavbar from './Navbar'
import AppFooter from './Footer'

export default function Layout() {
  return (
    <div>
      <AppNavbar />
      <div className="container">
        <Outlet />
      </div>
      <AppFooter />
    </div>
  )
}