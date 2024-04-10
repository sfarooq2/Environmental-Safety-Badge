// npm install react-router-dom to enable more pages easier
import {BrowserRouter, Routes, Route} from 'react-router-dom'
import Home from './pages/Home'
import Navbar from './components/Navbar';
import User from './pages/User';
import Role from './pages/Role';
import Admin from './pages/Admin';
import Login from './pages/Login';
//import { usePageContext } from './hooks/usePageContext';
function App() {
  //const {page} = usePageContext()
  return (
    <div className="App">
      <BrowserRouter>
      <Navbar />
      <div className='pages'>
      <Routes>
          <Route 
          path='/'
          element={<Home />}
          />
          <Route
          path='/user'
          element={<User />}
          />
          <Route
          path='/role'
          element={<Role />}
          />
          <Route
          path='/admin'
          element={<Admin />}
          />
          <Route
          path='/Login'
          element={<Login />}
          />
        </Routes>
      </div>
      </BrowserRouter>
    </div>
  );
}

export default App;