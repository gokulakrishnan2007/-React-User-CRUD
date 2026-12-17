
function UserCard({ user, onEdit, onDelete }) {

  return (
    <div className="card">
      <p>Name: {user.name}</p>
      <p>Age: {user.age}</p>
      <p>Email: {user.email}</p>
      <p>Mobile No: {user.mobile}</p>
      <div className="btns">
        <button
          className="edit"
          onClick={() => onEdit(user)}
        >
          Edit
        </button>

        <button
          className="delete"
          onClick={() => onDelete(user.id)}
        >
          Delete
        </button>

      </div>

    </div>
  );
}

export default UserCard;
