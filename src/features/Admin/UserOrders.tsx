import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import { getAuthHeaders } from "../../services/authServices";

interface Order {
  id: number;
  totalPrice: number;
  status: string;
  createdAt: string;
}

const UserOrders = () => {
  const { userId } = useParams();
  const [orders, setOrders] = useState<Order[]>([]);

  useEffect(() => {
    axios
      .get(`http://localhost:4000/orders?userId=${userId}`, {
        headers: getAuthHeaders(),
      })
      .then((res) => setOrders(res.data));
  }, [userId]);

  return (
    <div>
      <h4 className="mb-3">🛒 User Orders</h4>

      {orders.length === 0 ? (
        <div className="alert alert-info">
          This user has no orders
        </div>
      ) : (
        <table className="table table-bordered bg-white">
          <thead className="table-light">
            <tr>
              <th>Order ID</th>
              <th>Total</th>
              <th>Status</th>
              <th>Date</th>
            </tr>
          </thead>

          <tbody>
            {orders.map((o) => (
              <tr key={o.id}>
                <td>{o.id}</td>
                <td>$ {o.totalPrice}</td>
                <td>
                  <span className="badge bg-secondary">
                    {o.status}
                  </span>
                </td>
                <td>
                  {new Date(o.createdAt).toLocaleDateString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default UserOrders;
