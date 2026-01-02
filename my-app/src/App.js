// import logo from './logo.svg';
// import './App.css';

// function App() {
//   return (
//     <div className="App">
//       <header className="App-header">
//         <img src={logo} className="App-logo" alt="logo" />
//         <p>
//           Edit <code>src/App.js</code> and save to reload.
//         </p>
//         <a
//           className="App-link"
//           href="https://reactjs.org"
//           target="_blank"
//           rel="noopener noreferrer"
//         >
//           Learn React
//         </a>
//       </header>
//     </div>
//   );
// }

// export default App;
import React, { useEffect, useState } from "react";
import "./App.css";

const API = "http://localhost:5000/api/users";

function App() {
  const [users, setUsers] = useState([]);
  const [form, setForm] = useState({ name: "", email: "" });
  const [editId, setEditId] = useState(null);

  const fetchUsers = async () => {
    const res = await fetch(API);
    setUsers(await res.json());
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const method = editId ? "PUT" : "POST";
    const url = editId ? `${API}/${editId}` : API;

    await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    setForm({ name: "", email: "" });
    setEditId(null);
    fetchUsers();
  };

  const handleEdit = (user) => {
    setForm({ name: user.name, email: user.email });
    setEditId(user.id);
  };

  const handleDelete = async (id) => {
    window.confirm("Delete this user?")
      ? (await fetch(`${API}/${id}`, { method: "DELETE" }), fetchUsers())
      : null;
  };

  return (
    <div className="container">
      <h1>User Management</h1>

      <div className="form-card">
        <h3>{editId ? "Update User" : "Add User"}</h3>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <input
              placeholder="Name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              required
            />
            <input
              placeholder="Email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              required
            />
          </div>

          <button className={`btn ${editId ? "update" : ""}`}>
            {editId ? "Update User" : "Add User"}
          </button>
        </form>
      </div>

      <div className="cards">
        {users.length ? (
          users.map((user) => (
            <div className="card" key={user.id}>
              <h4>{user.name}</h4>
              <p>{user.email}</p>

              <div className="actions">
                <button className="edit" onClick={() => handleEdit(user)}>
                  Edit
                </button>
                <button
                  className="delete"
                  onClick={() => handleDelete(user.id)}
                >
                  Delete
                </button>
              </div>
            </div>
          ))
        ) : (
          <p>No users found</p>
        )}
      </div>
    </div>
  );
}

export default App;
