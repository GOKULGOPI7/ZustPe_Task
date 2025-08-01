// src/App.jsx
import React, { useState, useEffect } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [formData, setFormData] = useState({ name: "", mobile: "", dob: "" });
  const [users, setUsers] = useState([]);
  const [isEdit, setIsEdit] = useState(false);
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const validateForm = () => {
    const nameRegex = /^[A-Za-z ]+$/;
    const mobileRegex = /^[6-9]\d{9}$/;
    if (!nameRegex.test(formData.name)) {
      alert("Name must contain only characters");
      return false;
    }
    if (!mobileRegex.test(formData.mobile)) {
      alert("Mobile must start with 6,7,8,9 and be 10 digits");
      return false;
    }
    if (!formData.dob) {
      alert("Please select a Date of Birth");
      return false;
    }
    return true;
  };

  const fetchUsers = async () => {
    const res = await axios.get("http://localhost:4000/api/user");
    setUsers(res.data);
  };

  const handleSubmit = async () => {
    if (!validateForm()) return;

    try {
      if (isEdit) {
        await axios.put(`http://localhost:4000/api/user/${editId}`, formData);
        setIsEdit(false);
        setEditId(null);
      } else {
        await axios.post("http://localhost:4000/api/user", formData);
      }
      fetchUsers();
      setFormData({ name: "", mobile: "", dob: "" }); // Clear fields
    } catch (err) {
      console.error("Error:", err);
    }
  };

  const handleEdit = (user) => {
    setFormData({
      name: user.name,
      mobile: user.mobile,
      dob: user.dob,
    });
    setIsEdit(true);
    setEditId(user._id);
  };

  const handleDelete = async (id) => {
    await axios.delete(`http://localhost:4000/api/user/${id}`);
    fetchUsers();
  };

  const handleCancel = () => {
    setIsEdit(false);
    setEditId(null);
    setFormData({ name: "", mobile: "", dob: "" });
  };

  return (
    <div className="container">
      <h1>{isEdit ? "Edit User" : "Add User"}</h1>
      <div className="form">
        <input
          type="text"
          name="name"
          placeholder="Enter name"
          value={formData.name}
          onChange={handleChange}
        />
        <input
          type="text"
          name="mobile"
          placeholder="Enter mobile"
          value={formData.mobile}
          onChange={handleChange}
        />
        <input
          type="date"
          name="dob"
          value={formData.dob}
          onChange={handleChange}
        />
        <div className="btn-group">
          <button onClick={handleSubmit}>{isEdit ? "Update" : "Submit"}</button>
          {isEdit && <button onClick={handleCancel}>Cancel</button>}
        </div>
      </div>

      <h2>User List</h2>
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Mobile</th>
            <th>Age</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {users.map((u) => (
            <tr key={u._id}>
              <td>{u.name}</td>
              <td>{u.mobile}</td>
              <td>{u.age}</td>
              <td>
                <button onClick={() => handleEdit(u)}>Edit</button>
                <button onClick={() => handleDelete(u._id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;
