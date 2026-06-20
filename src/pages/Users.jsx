import { useEffect, useState } from "react";
import api from "../api";

export default function UsersPage() {

  const [users, setUsers] = useState([]);

  const [form, setForm] = useState({
    name: "",
    email: "",
    address: "",
    phone: "",
    password: "",
  });

  const fetchusers = async () => {
    const res = await api.get("/users");
    setUsers(res.data);
  };

  useEffect(() => {
    fetchusers();
  }, []);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const createUser = async () => {
    await api.post("/users", form);

    setForm({
      name: "",
      email: "",
      phone: "",
      address: "",
      password: "",
    });

    fetchusers();
  };

  const deleteUser = async (id) => {
    await api.delete(`/users/${id}`);
    fetchusers();
  };

  return (
    <div className="panel">
      <h1>Users</h1>

      <div className="form">
        <input
          type="text"
          name="name"
          placeholder="Name"
          value={form.name}
          onChange={handleChange}
        />

        <input
          type="text"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
        />

        <input
          type="text"
          name="phone"
          placeholder="Phone"
          value={form.phone}
          onChange={handleChange}
        />

        <input
          type="text"
          name="address"
          placeholder="Address"
          value={form.address}
          onChange={handleChange}
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
        />

        <button className="primary" onClick={createUser}>Add User</button>
      </div>

      <div className="list">
        {users.map((user) => (
          <div className="card" key={user._id}>
            <div className="card-body">
              <strong>{user.name}</strong>
              <div className="muted">{user.email}</div>
              <div className="muted">{user.address}</div>
            </div>
            <div className="card-actions">
              <button className="danger" onClick={() => deleteUser(user._id)}>Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}