import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import './Pages/nav.css'
import Face5Icon from '@mui/icons-material/Face5';

function App() {
  let status = localStorage.getItem("isLoggedin");
  let nav = useNavigate();

  function logout() {
    localStorage.removeItem("isLoggedin");
    nav("/login");
  }

  return (
    <>
      <nav>
        <NavLink to="/">Home</NavLink>
        <NavLink to="/products">Products</NavLink>
        <NavLink to="/cart">Cart</NavLink>
        <NavLink to="/register">Register</NavLink>

        {status 
          ? <button onClick={logout}>Logout</button> 
          : <NavLink to="/login">Login</NavLink>
        }

        {status && (
          <Face5Icon onClick={() => { nav('/profiles') }} />
        )}
      </nav>

      <Outlet />
    </>
  )
}

export default App;