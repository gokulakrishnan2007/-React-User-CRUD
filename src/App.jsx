
import { useEffect, useState } from "react";
import axios from "axios";
import UserForm from "./component/UserForm";
import UserCard from "./component/UserCard";
import "./App.css";
const API_URL = "https://6aa188812703577aa1e3c4fa.mockapi.io/api/Users";

function App() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editUser, setEditUser] = useState(null);
  const getUsers = async () => {
    try {
      const res = await axios.get(API_URL);
      setUsers(res.data);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    getUsers();
  }, []);
  const saveUser = async (data) => {
    try {
      if (editUser) {

        const res = await axios.put(
          `${API_URL}/${editUser.id}`,
          data
        );
        setUsers((prevUsers) =>
          prevUsers.map((u) =>
            u.id === editUser.id ? res.data : u
          )
        );

      } else {

        const res = await axios.post(API_URL, data);

        setUsers((prevUsers) => [
          ...prevUsers,
          res.data
        ]);
      }
      closeForm();
    } catch (err) {
      console.log("Save Error:", err);
    }
  };
  const deleteUser = async (id) => {
    try {
      await axios.delete(`${API_URL}/${id}`);

      setUsers((prevUsers) =>
        prevUsers.filter((u) => u.id !== id)
      );

    } catch (err) {
      console.log(err);
    }
  };
  const openAdd = () => {
    setEditUser(null);
    setShowForm(true);
  };
  const openEdit = (user) => {
    setEditUser(user);
    setShowForm(true);
  };
  const closeForm = () => {
    setShowForm(false);
    setEditUser(null);
  };
  return (
    <div className="app">
      <h1 className="title">
        User Datas

        <button
          className="add-btn"
          onClick={openAdd}
        >
          +
        </button>
      </h1>

      {showForm && (
        <UserForm
          user={editUser}
          onSave={saveUser}
          onCancel={closeForm}
        />
      )}

      {loading ? (
        <p className="empty">Loading...</p>
      ) : users.length === 0 ? (
        <p className="empty">No users found</p>
      ) : (
        <div className="cards">

          {users.map((user) => (
            <UserCard
              key={user.id}
              user={user}
              onEdit={openEdit}
              onDelete={deleteUser}
            />
          ))}

        </div>
      )}

    </div>
  );
}

export default App;
