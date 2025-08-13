
import { Route, Routes } from 'react-router-dom'
import Home from './pages/home'
import About from './pages/about'
import AddUser from './pages/addUser'
import ViewUsers from './pages/viewUsers'
import Login from './pages/login'
import Dashboard from './pages/dashboard'
import DynamicRoute from './pages/dynamicRouteDemo'
import HooksDemo1 from './pages/hooksDemo1'
import HooksDemo from './pages/hooksDemo.jsx'
import HooksDemo2 from './pages/hooksDemo2.jsx'

function App() {

  return (
    <>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/dash" element={<Dashboard />}>
          <Route path="home" element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path='adduser' element={<AddUser />} />
          <Route path='view' element={<ViewUsers />} />
          <Route path="hooks" element={<HooksDemo />}>
            <Route path='hook1' element={<HooksDemo1 />} />
            <Route path='hook2' element={<HooksDemo2 />} />

          </Route>
        </Route>
        <Route path="/dynamic/:nm" element={<DynamicRoute />} />


      </Routes>
    </>
  )
}

export default App
