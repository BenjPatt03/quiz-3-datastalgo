import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useLocation, useNavigate } from "react-router-dom";
import { login } from "../features/authSlice";
import Loader from "../components/Loader";
import Message from "../components/Message";

const LoginPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const { token, loading, error } = useSelector((state) => state.auth);

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  useEffect(() => {
    if (token) {
      const from = location.state?.from || "/profile";
      navigate(from);
    }
  }, [token, navigate, location.state]);

  const handleSubmit = (event) => {
    event.preventDefault();
    dispatch(login({ username, password }));
  };

  return (
    <section className="page">
      <div className="container form-container">
        <h1 className="page-title">Login</h1>
        <p className="page-subtitle">
          Use your Django admin credentials to access protected services.
        </p>
        {loading && <Loader />}
        {error && <Message type="error">{error}</Message>}
        <form className="form" onSubmit={handleSubmit}>
          <label>
            Username
            <input
              type="text"
              value={username}
              onChange={(event) => setUsername(event.target.value)}
              required
            />
          </label>
          <label>
            Password
            <input
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
            />
          </label>
          <button type="submit" className="primary-button">
            Sign In
          </button>
        </form>
      </div>
    </section>
  );
};

export default LoginPage;
