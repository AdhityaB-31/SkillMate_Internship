import { useState } from "react";
import "./UserForm.css";

type User = {
  name: string;
  email: string;
  age: number;
};

function UserForm() {
  const [formData, setFormData] = useState<User>({
    name: "",
    email: "",
    age: 0,
  });

  const [users, setUsers] = useState<User[]>([]);
  const [error, setError] = useState<string>("");
  const [showUsers, setShowUsers] = useState<boolean>(false);

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    //Validation
    if (formData.name.trim() === "" || formData.email.trim() === "") {
      setError("Name and Email are required!");
      return;
    }

    setError("");

    await fetch("http://localhost:5000/add-user", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData),
    });

    alert("User saved!");
    setFormData({ name: "", email: "", age: 0 });
  }

  async function toggleUsers() {
    if (!showUsers) {
      const res = await fetch("http://localhost:5000/users");
      const data = await res.json();
      setUsers(data);
    }
    setShowUsers(!showUsers);
  }

  return (
    <>
      <div className="form-container">
        <h2>Add User</h2>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            placeholder="Name"
            value={formData.name}
            onChange={handleChange}
          />

          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
          />

          <input
            type="number"
            name="age"
            placeholder="Age"
            value={formData.age}
            onChange={handleChange}
          />

          {/* Error message */}
          {error && <p className="error-text">{error}</p>}

          <button type="submit">Save User</button>
        </form>

        {/* Toggle Button */}
        <button onClick={toggleUsers} style={{ marginTop: "10px" }}>
          {showUsers ? "Hide Users" : "Show Saved Users"}
        </button>
      </div>

      {/* Conditional Rendering */}
      {showUsers && (
        <div className="userlist">
          {users.map((user, index) => (
            <div key={index} className="user-card">
              <p><span>Name:</span> {user.name}</p>
              <p><span>Email:</span> {user.email}</p>
              <p><span>Age:</span> {user.age}</p>
            </div>
          ))}
        </div>
      )}
    </>
  );
}

export default UserForm;
