import { Link } from "react-router";
import {useAuth} from "../context/AuthContext";

function NavBar() {


  const { isLoggedIn, } = useAuth();
  return (
    <nav className="nav-bar">
      <Link className="nav-brand" to="/">
        Professionals
      </Link>

      <div className="nav-links">
        {isLoggedIn ? (
    <button type="button" className="btn" >Log out</button>
  ) : (
    <>
      <Link className="nav-link" to="/login">Log in</Link>
      <Link className="nav-link" to="/register">Register</Link>
    </>
  )}
      </div>
    </nav>
  );
}

export default NavBar;
