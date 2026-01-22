const UserCard = ({ user }) => {
  return (
    <div className="card user-card">
      <div className="card-body">
        <h3>
          {user.first_name} {user.last_name}
        </h3>
        <p className="muted">{user.email}</p>
      </div>
    </div>
  );
};

export default UserCard;
