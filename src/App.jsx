import './App.css'
import { Routes, Route } from 'react-router-dom'
import Navbar from './component/navbar'
import Appquiz from './pages/appquiz/appquiz'
import Signup from './pages/signup'
import Createnewaccount from './pages/createnewaccount/createnewaccount'
import Hompage from './pages/hompage'
import Pagenotfound from './pages/pagenotfound'
import Dashboard from './pages/dashboard'
import Createnewquiz from './pages/createnewquiz'

function App() {
  return (
    <>
    
      <Routes>
        <Route path="/" element={<Appquiz />} />
        <Route exact path="/" element={<Signup />} />
        <Route path="/createnewaccount" element={<Createnewaccount />} />
        <Route path="/homepage" element={<Hompage />} />
        <Route path='/appquiz' element={<Appquiz/>}/>
        <Route path='*' element={<Pagenotfound/>} />
        <Route path='/appquiz' element={<Appquiz/>}/>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/appquiz" element={<Appquiz />} />
        <Route path='/createnewquiz' element={<Createnewquiz/>}/>
      </Routes> 
    </>
  )
}

export default App
