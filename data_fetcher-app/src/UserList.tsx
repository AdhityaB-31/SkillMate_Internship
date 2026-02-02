import { useEffect, useState } from "react";
import "./UserList.css";

type User = {
  id: number;
  name: string;
  role: string;
  age: number;
};

function UserList() {
  const [users, setUsers] = useState<User[]>([]);
  useEffect(() => {
    fetch("/data.json")
    .then((res) => res.json())
    .then((data: User[]) => setUsers(data));
    }, []);
  return (
  <div className="userlist-container">
    <h1 className="userlist-title">User List</h1>

    {users.map((user) => (
      <div key={user.id} className="user-card">
        <p><b>Name:</b> {user.name}</p>
        <p><b>Role:</b> {user.role}</p>
        <p><b>Age:</b> {user.age}</p>
      </div>
    ))}
  </div>
);

}


export default UserList;




