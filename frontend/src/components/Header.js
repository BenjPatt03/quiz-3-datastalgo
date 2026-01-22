import { Link, NavLink } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../features/authSlice";

const Header = () => {
  const dispatch = useDispatch();
  const { token, user } = useSelector((state) => state.auth);

  const handleLogout = () => {
    dispatch(logout());
  };

  return (
    <header className="site-header">
      <div className="container header-content">
        <Link className="brand" to="/">
          HVAC Services Hub
        </Link>
        <nav className="nav-links">
          <NavLink to="/" end>
            Services
          </NavLink>
          {token && <NavLink to="/profile">Profile</NavLink>}
          {token && user?.is_staff && <NavLink to="/users">Users</NavLink>}
          {token ? (
            <button type="button" className="link-button" onClick={handleLogout}>
              Logout
            </button>
          ) : (
            <NavLink to="/login">Login</NavLink>
          )}
        </nav>
        {token && user && (
          <span className="user-pill">Hi, {user.first_name || user.username}</span>
        )}
      </div>
    </header>
  );
};

export default Header;
