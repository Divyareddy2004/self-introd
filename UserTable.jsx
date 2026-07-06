import { useEffect, useState } from "react";

function UserTable() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    try {
      // 1. Your own details here 👇 Change these to you
      const myData = [
        {
          id: 1,
          name: "Divyagna",
          username: "Ballela",
          email: "divyagnaballela@gmail.com",
          phone: "9876543210",
          website: "baldiv.com"
        },
        {
          id: 2, 
          name: "Yagna", 
          username: "abcd",
          email: "yagnacd@gmail.com", 
          phone: "9876501234", 
          website: "abyagna.com"
        },
        {
          id: 3, 
          name: "Keerthi", 
          username: "Sunnampalli",
          email: "Keerthis@gmail.com", 
          phone: "9876501234", 
          website: "sunnam.net"
        },
        {
          id: 4, 
          name: "Akhila", 
          username: "M",
          email: "makhila.com", 
          phone: "9876501234", 
          website: "hilam.com"
        },
        {
          id: 5, 
          name: "Sravani", 
          username: "brahm",
          email: "bhmsravani.com", 
          phone: "9876501234", 
          website: "bhm.net"
        },
        {
          id: 6, 
          name: "Sunnetha", 
          username: "adusupalli",
          email: "adususunnetha.com", 
          phone: "9876501234", 
          website: "sunne.com"
        },
        {
          id: 7, 
          name: "NehaReddy", 
          username: "neha04",
          email: "reddy04@gmail.com", 
          phone: "9876501234", 
          website: "neha.in"
        },
        {
          id: 8, 
          name: "Priya", 
          username: "Naair",
          email: "priya07@gmail.com", 
          phone: "9876501234", 
          website: "naair.com"
        },
        {
          id: 9, 
          name: "Navya", 
          username: "sree",
          email: "navya098@gmail.com", 
          phone: "9876501234", 
          website: "sree.dev"
        },
        {
          id: 10, 
          name: "Bhanuni", 
          username: "bathula",
          email: "bhanu@gmail.com", 
          phone: "9876501234", 
          website: "bhanu.tech"
        }
      ];

      // 2. Handle empty data scenario
      if (!myData || myData.length === 0) {
        throw new Error("No user data found");
      }

      setUsers(myData);
    } catch (err) {
      setError(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  }, []);

  if (loading) return <p>Loading users...</p>;
  if (error) return <p style={{ color: "red", fontWeight: "bold" }}>Error: {error}</p>;

  return (
    <div style={{ padding: "20px" }}>
      <h2>User Details - Task 12</h2>
      <table border="1" cellPadding="8" style={{ borderCollapse: "collapse", width: "100%" }}>
        <thead>
          <tr style={{ background: "#f2f2f2" }}>
            <th>ID</th><th>Name</th><th>Username</th>
            <th>Email</th><th>Phone</th><th>Website</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr key={user.id}>
              <td>{user.id}</td>
              <td>{user.name}</td>
              <td>{user.username}</td>
              <td>{user.email}</td>
              <td>{user.phone}</td>
              <td>{user.website}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default UserTable;