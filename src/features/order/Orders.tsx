import axios from "axios";
import { useAuth } from "../../context/AuthContext";
import { useQuery } from "@tanstack/react-query";
import { Navigate } from "react-router-dom";

type OrderItem = {
  bookId: number;
  title: string;
  price: number;
  quantity: number;
};

type Order = {
  id: number;
  userId: number;
  userName: string;
  userEmail: string;
  items: OrderItem[];
  totalPrice: number;
  status: string;
  paymentStatus: string;
  createdAt: string;
};

const Orders = () => {
  const { user, isAuthenticated } = useAuth();

  const { data: orders = [], isLoading } = useQuery<Order[]>({
    queryKey: ["orders", user?.id],
    queryFn: async () => {
      const res = await axios.get(
        `http://localhost:4000/orders?userId=${user?.id}`
      );
      return res.data;
    },
    enabled: !!user, 
  });

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (isLoading) {
    return (
      <div className="d-flex justify-content-center align-items-center vh-100">
        <div className="spinner-border text-primary" />
      </div>
    );
  }

  return (
    <div className="container py-5">
      <h3 className="mb-4">My Orders</h3>

      {orders.length === 0 ? (
        <div className="alert alert-info">
          You haven’t placed any orders yet.
        </div>
      ) : (
        orders.map((order) => (
          <div className="card mb-4 shadow-sm" key={order.id}>
            <div className="card-header d-flex justify-content-between">
              <strong>Order #{order.id}</strong>
              <span className="text-muted">
                {new Date(order.createdAt).toLocaleDateString()}
              </span>
            </div>

            <div className="card-body">
              {order.items.map((item, index) => (
                <div
                  key={index}
                  className="d-flex justify-content-between mb-2"
                >
                  <div>
                    <h6 className="mb-0">{item.title}</h6>
                    <small className="text-muted">
                      ${item.price} × {item.quantity}
                    </small>
                  </div>
                  <strong>
                    ${(item.price * item.quantity).toFixed(2)}
                  </strong>
                </div>
              ))}

              <hr />

              <div className="d-flex justify-content-between">
                <strong>Total</strong>
                <strong>${order.totalPrice.toFixed(2)}</strong>
              </div>
            </div>

            <div className="card-footer d-flex justify-content-between">
              <span
                className={`badge ${
                  order.status === "delivered"
                    ? "bg-success"
                    : "bg-warning"
                }`}
              >
                {order.status}
              </span>

              <span
                className={`badge ${
                  order.paymentStatus === "paid"
                    ? "bg-success"
                    : "bg-danger"
                }`}
              >
                {order.paymentStatus}
              </span>
            </div>
          </div>
        ))
      )}
    </div>
  );
};

export default Orders;
