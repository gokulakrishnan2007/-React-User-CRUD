
import { useState } from "react";

function UserForm({ user, onSave, onCancel }) {
  const [form, setForm] = useState(
    user || {
      name: "",
      age: "",
      email: "",
      mobile: ""
    }
  );
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(form);
  };

  return (
    <div className="overlay">
      <form className="form" onSubmit={handleSubmit}>
        <h2>{user ? "Edit User" : "Add User"}</h2>

        <input
          name="name"
          placeholder="Name"
          value={form.name}
          onChange={handleChange}
          required
        />

        <input
          name="age"
          type="number"
          placeholder="Age"
          value={form.age}
          onChange={handleChange}
          required
        />

        <input
          name="email"
          type="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          required
        />

        <input
          name="mobile"
          placeholder="Mobile No"
          value={form.mobile}
          onChange={handleChange}
          required
        />

        <div className="btns">
          <button type="submit" className="edit">
            {user ? "Update" : "Add"}
          </button>

          <button
            type="button"
            className="delete"
            onClick={onCancel}
          >
            Cancel
          </button>

        </div>
      </form>
    </div>
  );
}

export default UserForm;
