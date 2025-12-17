import React, { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import type { RootState, AppDispatch } from "../../app/store";
import {
  removeFromWishlist,
  clearWishlist,
  syncWishlistFromStorage,
} from "./wishlistSlice";
import { NavLink } from "react-router-dom";

const WishlistPage = () => {
  const wishlist = useSelector(
    (state: RootState) => state.wishlist.items
  );
  const dispatch = useDispatch<AppDispatch>();

  useEffect(() => {
    dispatch(syncWishlistFromStorage());
  }, [dispatch]);

  return (
    <div className="container my-5">
      <h2 className="fw-bold text-center mb-4">
        Your Wishlist
      </h2>

      {wishlist.length === 0 ? (
        <h4 className="text-center text-danger">
          Your wishlist is empty
        </h4>
      ) : (
        <div className="row">
          <div className="col-md-8">
            {wishlist.map((item) => (
              <div
                className="card mb-3 shadow-sm p-3"
                key={item.id}
              >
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
                    <p className="text-muted">
                      ${item.price}
                    </p>

                    <button
                      className="btn btn-danger btn-sm mt-2"
                      onClick={() =>
                        dispatch(
                          removeFromWishlist(item.id)
                        )
                      }
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="col-md-4">
            <div className="card shadow-sm p-3">
              <h4 className="fw-bold">Summary</h4>
              <p className="mt-3 fs-5">
                Total Items: {wishlist.length}
              </p>

              <button
                className="btn btn-outline-danger w-100 mt-3"
                onClick={() => dispatch(clearWishlist())}
              >
                Clear Wishlist
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default React.memo(WishlistPage);



