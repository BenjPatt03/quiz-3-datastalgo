import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { fetchProfile } from "../features/profileSlice";
import Loader from "../components/Loader";
import Message from "../components/Message";

const ProfilePage = () => {
  const dispatch = useDispatch();
  const { token } = useSelector((state) => state.auth);
  const { item, loading, error } = useSelector((state) => state.profile);

  useEffect(() => {
    if (token) {
      dispatch(fetchProfile());
    }
  }, [dispatch, token]);

  if (!token) {
    return (
      <section className="page">
        <div className="container">
          <Message type="warning">
            Please <Link to="/login">log in</Link> to view your profile.
          </Message>
        </div>
      </section>
    );
  }

  return (
    <section className="page">
      <div className="container">
        <h1 className="page-title">My Profile</h1>
        {loading && <Loader />}
        {error && <Message type="error">{error}</Message>}
        {item && (
          <div className="profile-card">
            <div>
              <span className="label">First Name</span>
              <p>{item.first_name || "-"}</p>
            </div>
            <div>
              <span className="label">Last Name</span>
              <p>{item.last_name || "-"}</p>
            </div>
            <div>
              <span className="label">Email</span>
              <p>{item.email}</p>
            </div>
            <div>
              <span className="label">Username</span>
              <p>{item.username}</p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default ProfilePage;
