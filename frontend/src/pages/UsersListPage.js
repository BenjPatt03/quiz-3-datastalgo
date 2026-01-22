import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { fetchUsers } from "../features/usersListSlice";
import Loader from "../components/Loader";
import Message from "../components/Message";
import UserCard from "../components/UserCard";

const UsersListPage = () => {
  const dispatch = useDispatch();
  const { token, user } = useSelector((state) => state.auth);
  const { items, loading, error } = useSelector((state) => state.usersList);

  useEffect(() => {
    if (token && user?.is_staff) {
      dispatch(fetchUsers());
    }
  }, [dispatch, token, user]);

  if (!token) {
    return (
      <section className="page">
        <div className="container">
          <Message type="warning">
            Please <Link to="/login">log in</Link> to access user data.
          </Message>
        </div>
      </section>
    );
  }

  if (!user?.is_staff) {
    return (
      <section className="page">
        <div className="container">
          <Message type="error">Admin access required.</Message>
        </div>
      </section>
    );
  }

  return (
    <section className="page">
      <div className="container">
        <h1 className="page-title">Platform Users</h1>
        {loading && <Loader />}
        {error && <Message type="error">{error}</Message>}
        <div className="grid">
          {items.map((userItem) => (
            <UserCard key={userItem.id} user={userItem} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default UsersListPage;
