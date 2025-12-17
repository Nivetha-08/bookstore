import { useEffect, useState } from "react";
import axios from "axios";
import { getAuthHeaders } from "../../services/authServices";
import { useNavigate } from "react-router-dom";

interface User {
  id: number;
  name: string;
  email: string;
}

const AllUsers = () => {
  const [users, setUsers] = useState<User[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    axios
      .get("http://localhost:4000/users", {
        headers: getAuthHeaders(),
      })
      .then((res) => setUsers(res.data));
  }, []);

  return (
    <div>
      <h4 className="mb-3">Users</h4>

      <table className="table table-hover bg-white table-striped">
        <thead className="table-light">
          <tr>
            <th>Name</th>
            <th>Email</th>
          </tr>
        </thead>

        <tbody>
          {users.map((user) => (
            <tr
              key={user.id}
              style={{ cursor: "pointer" }}
              onClick={() =>
                navigate(`/admin/users/${user.id}/orders`)
              }
            >
              <td>{user.name}</td>
              <td>{user.email}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default AllUsers;
