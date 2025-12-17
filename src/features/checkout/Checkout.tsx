import axios from "axios";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, Navigate } from "react-router-dom";
import { clearCart } from "../cart/cartSlice";
import type { RootState } from "../../app/store";
import { useAuth } from "../../context/AuthContext";
import { toast } from "react-toastify";

const Checkout = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuth();

  const cartItems = useSelector((state: RootState) => state.cart.items);

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const placeOrder = async () => {
    if (!user || cartItems.length === 0) return;

    const orderData = {
      userId: user.id,
      userName: user.name,
      userEmail: user.email,
      items: cartItems.map((item) => ({
        bookId: item.id,
        title: item.title,
        price: item.price,
        quantity: item.quantity,
      })),
      totalPrice,
      status: "pending",
      paymentStatus: "paid",
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    try {
      await axios.post("http://localhost:4000/orders", orderData);
      dispatch(clearCart());
      navigate("/orders");
    } catch {
      toast.error("Order failed. Please try again.", {position: "top-center"});
    }
  };

  return (
    <div className="container py-5">
      <div className="row">
        <div className="col-md-8">
          <h4 className="mb-3">Order Summary</h4>

          {cartItems.length === 0 ? (
            <div className="alert alert-warning">Your cart is empty</div>
          ) : (
            cartItems.map((item) => (
              <div className="card mb-3" key={item.id}>
                <div className="card-body d-flex align-items-center">
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    className="me-3"
                    style={{ width: "80px", height: "100px", objectFit: "cover" }}
                  />

                  <div className="flex-grow-1">
                    <h6 className="mb-1">{item.title}</h6>
                    <p className="mb-0 text-muted">
                      ${item.price} × {item.quantity}
                    </p>
                  </div>

                  <strong>
                    ${(item.price * item.quantity).toFixed(2)}
                  </strong>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="col-md-4">
          <div className="card shadow">
            <div className="card-body">
              <h5 className="mb-3">Payment Details</h5>

              <div className="d-flex justify-content-between mb-2">
                <span>Total Items</span>
                <span>{cartItems.length}</span>
              </div>

              <div className="d-flex justify-content-between mb-2">
                <span>Total Price</span>
                <span>${totalPrice.toFixed(2)}</span>
              </div>

              <hr />

              <button
                className="btn btn-success w-100"
                disabled={cartItems.length === 0}
                onClick={placeOrder}
              >
                Place Order
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
