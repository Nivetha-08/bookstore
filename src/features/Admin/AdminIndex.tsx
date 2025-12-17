import { useEffect, useState } from "react";
import axios from "axios";
import { getAuthHeaders } from "../../services/authServices";
import { useNavigate } from "react-router-dom";

interface Book {
  id: number;
}

interface User {
  id: number;
  name: string;
  email: string;
}

interface Order {
  id: number;
  totalPrice: number;
  status: string;
  createdAt: string;
}

const AdminIndex = () => {
  const [booksCount, setBooksCount] = useState(0);
  const [usersCount, setUsersCount] = useState(0);
  const [ordersCount, setOrdersCount] = useState(0);
  const [recentOrders, setRecentOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const [booksRes, usersRes, ordersRes] = await Promise.all([
          axios.get<Book[]>("http://localhost:4000/books"),
          axios.get<User[]>("http://localhost:4000/users", {
            headers: getAuthHeaders(),
          }),
          axios.get<Order[]>("http://localhost:4000/orders", {
            headers: getAuthHeaders(),
          }),
        ]);

        setBooksCount(booksRes.data.length);
        setUsersCount(usersRes.data.length);
        setOrdersCount(ordersRes.data.length);

        const latestOrders = [...ordersRes.data]
          .sort(
            (a, b) =>
              new Date(b.createdAt).getTime() -
              new Date(a.createdAt).getTime()
          )
          .slice(0, 5);

        setRecentOrders(latestOrders);
      } catch (error) {
        console.error("Dashboard fetch failed", error);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  if (loading) {
    return <div className="text-center py-5">Loading dashboard...</div>;
  }

  return (
    <div>
      <div className="row g-3 mb-4">
        <div className="col-md-4">
          <div className="card shadow-sm" style={{ cursor: "pointer" }}
            onClick={() => navigate("/admin/books")}>
            <div className="card-body">
              <h6 className="text-muted">Total Books</h6>
              <h3 className="fw-bold">{booksCount}</h3>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div
            className="card shadow-sm"
            style={{ cursor: "pointer" }}
            onClick={() => navigate("/admin/users")}
          >
            <div className="card-body">
              <h6 className="text-muted">Total Users</h6>
              <h3 className="fw-bold">{usersCount}</h3>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card shadow-sm" style={{ cursor: "pointer" }}
            onClick={() => navigate("/admin/orders")}>
            <div className="card-body">
              <h6 className="text-muted">Total Orders</h6>
              <h3 className="fw-bold">{ordersCount}</h3>
            </div>
          </div>
        </div>
      </div>

      <div className="card shadow-sm">
        <div className="card-header bg-white fw-semibold">
          Recent Orders
        </div>

        <div className="table-responsive">
          <table className="table table-hover mb-0">
            <thead className="table-light">
              <tr>
                <th>#</th>
                <th>Total ($)</th>
                <th>Status</th>
                <th>Date</th>
              </tr>
            </thead>

            <tbody>
              {recentOrders.length === 0 ? (
                <tr>
                  <td colSpan={4} className="text-center py-3">
                    No orders found
                  </td>
                </tr>
              ) : (
                recentOrders.map((order) => (
                  <tr key={order.id}>
                    <td>{order.id}</td>
                    <td>$ {order.totalPrice}</td>
                    <td>
                      <span
                        className={`badge ${
                          order.status === "delivered"
                            ? "bg-success"
                            : order.status === "pending"
                            ? "bg-warning text-dark"
                            : "bg-secondary"
                        }`}
                      >
                        {order.status}
                      </span>
                    </td>
                    <td>
                      {new Date(order.createdAt).toLocaleDateString()}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminIndex;
