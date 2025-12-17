import React, { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import type { RootState, AppDispatch } from "../../app/store";
import {
  removeFromCart,
  updateQuantity,
  clearCart,
  syncCartFromStorage, // 🔥
} from "./cartSlice";
import { NavLink, useNavigate } from "react-router-dom";
import { authService } from "../../services/authServices";
import { toast } from "react-toastify";

const CartPage = () => {
  const cart = useSelector((state: RootState) => state.cart.items);
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();

  useEffect(() => {
    dispatch(syncCartFromStorage());
  }, [dispatch]);

  const total = cart.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );

  const isAuth = authService.isAuthenticated();

  const cartHandler = () => {
    if (isAuth) {
      navigate("/checkout");
    } else {
      toast.info("Please Login", {position: "top-center"});
    }
  };

  return (
    <div className="container my-5">
      <h2 className="fw-bold text-center mb-4">Your Cart</h2>

      {cart.length === 0 ? (
        <h4 className="text-center text-danger">Your cart is empty</h4>
      ) : (
        <div className="row">
          <div className="col-md-8">
            {cart.map((item) => (
              <div className="card mb-3 shadow-sm p-3" key={item.id}>
                <div className="d-flex">
                  <NavLink to={`/books/${item.id}`}>
                    <img
                      src={item.imageUrl}
                      alt={item.title}
                      style={{
                        width: "120px",
                        height: "160px",
                        objectFit: "cover",
                      }}
                    />
                  </NavLink>

                  <div className="ms-3 flex-grow-1">
                    <h5>{item.title}</h5>
                    <p className="text-muted">${item.price}</p>

                    <div className="d-flex align-items-center gap-2">
                      <button
                        className="btn btn-outline-dark btn-sm"
                        disabled={item.quantity <= 1}
                        onClick={() =>
                          dispatch(
                            updateQuantity({
                              id: item.id,
                              qty: item.quantity - 1,
                            })
                          )
                        }
                      >
                        -
                      </button>

                      <span className="fw-bold">{item.quantity}</span>

                      <button
                        className="btn btn-outline-dark btn-sm"
                        onClick={() =>
                          dispatch(
                            updateQuantity({
                              id: item.id,
                              qty: item.quantity + 1,
                            })
                          )
                        }
                      >
                        +
                      </button>

                      <button
                        className="btn btn-danger btn-sm ms-3"
                        onClick={() =>
                          dispatch(removeFromCart(item.id))
                        }
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="col-md-4">
            <div className="card shadow-sm p-3">
              <h4 className="fw-bold">Summary</h4>
              <p className="mt-3 fs-5">
                Total: ${total.toFixed(2)}
              </p>

              <button
                onClick={cartHandler}
                className="btn btn-success w-100 mt-3"
              >
                Checkout
              </button>

              <button
                className="btn btn-outline-danger w-100 mt-3"
                onClick={() => dispatch(clearCart())}
              >
                Clear Cart
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default React.memo(CartPage);


