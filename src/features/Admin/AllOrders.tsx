import { useEffect, useState, useCallback } from "react";
import axios from "axios";
import { getAuthHeaders } from "../../services/authServices";
import { toast } from "react-toastify";

interface Order {
  id: number;
  userName: string;
  totalPrice: number;
  status: string;
  createdAt: string;
}

const ORDER_STATUSES = ["pending", "processing", "shipped", "delivered", "cancelled"];
const PAGE_SIZE = 5;

const AllOrders = () => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(false);
  const [loadingId, setLoadingId] = useState<number | null>(null);
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);

  const fetchOrders = useCallback(async () => {
  try {
    setLoading(true);
    const res = await axios.get<Order[]>(
      `http://localhost:4000/orders?_sort=createdAt&_order=desc&_page=${page}&_limit=${PAGE_SIZE}`,
      { headers: getAuthHeaders() }
    );
    setOrders(res.data);
    setTotal(Number(res.headers["x-total-count"]));
  } catch (err) {
    console.error(err);
    toast.error("Failed to fetch orders", { position: "top-center" });
  } finally {
    setLoading(false);
  }
}, [page]);

useEffect(() => {
  fetchOrders();
}, [fetchOrders]);

  const handleStatusChange = async (orderId: number, newStatus: string) => {
    try {
      setLoadingId(orderId);
      await axios.patch(
        `http://localhost:4000/orders/${orderId}`,
        { status: newStatus },
        { headers: getAuthHeaders() }
      );
      setOrders((prev) =>
        prev.map((order) =>
          order.id === orderId ? { ...order, status: newStatus } : order
        )
      );
      toast.success("Order status updated", { position: "top-center" });
    } catch (err) {
      console.error(err);
      toast.error("Failed to update order status", { position: "top-center" });
    } finally {
      setLoadingId(null);
    }
  };

  return (
    <div className="container-fluid">
      <h4 className="mb-3">All Orders</h4>

      {loading ? (
        <div className="d-flex justify-content-center my-5">
          Loading...
        </div>
      ) : (
        <>
          <div className="table-responsive">
            <table className="table table-bordered table-hover bg-white align-middle">
              <thead className="table-light">
                <tr>
                  <th>#</th>
                  <th>User</th>
                  <th>Total</th>
                  <th>Status</th>
                  <th>Date</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((o, index) => (
                  <tr key={o.id}>
                    <td>{(page - 1) * PAGE_SIZE + index + 1}</td>
                    <td>{o.userName}</td>
                    <td>$ {o.totalPrice}</td>
                    <td>
                      <select
                        className="form-select form-select-sm"
                        value={o.status}
                        disabled={loadingId === o.id}
                        onChange={(e) => handleStatusChange(o.id, e.target.value)}
                      >
                        {ORDER_STATUSES.map((status) => (
                          <option key={status} value={status}>
                            {status.toUpperCase()}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td>{new Date(o.createdAt).toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="d-flex justify-content-center gap-2 my-3">
            <button
              className="btn btn-outline-secondary"
              disabled={page === 1}
              onClick={() => setPage(page - 1)}
            >
              Prev
            </button>
            <span className="align-self-center">Page {page}</span>
            <button
              className="btn btn-outline-secondary"
              disabled={page * PAGE_SIZE >= total}
              onClick={() => setPage(page + 1)}
            >
              Next
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default AllOrders;
