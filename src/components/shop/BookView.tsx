import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import { useDispatch } from "react-redux";
import { addToCart } from "../../features/cart/cartSlice";
import type { AppDispatch } from "../../app/store";
import { addToWishlist } from "../../features/wishlist/wishlistSlice";
import { useAuth } from "../../context/AuthContext";
import { toast } from "react-toastify";

type Book = {
  id: number;
  title: string;
  author: string;
  price: number;
  description: string;
  imageUrl: string;
};

const BookView = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();
  const queryClient = useQueryClient();
  const { user, isAuthenticated } = useAuth();

  const { data, isLoading } = useQuery({
    queryKey: ["single-book", id],
    queryFn: async () => {
      const res = await axios.get(`http://localhost:4000/books/${id}`);
      return res.data as Book;
    },
  });

  if (isLoading) return <h2>Loading...</h2>;

  const handleAddToCart = () => {
    dispatch(
      addToCart({
        id: data!.id,
        title: data!.title,
        price: data!.price,
        imageUrl: data!.imageUrl,
        quantity: 1,
      })
    );
  };

  const handleAddToWishlist = () => {
    dispatch(
      addToWishlist({
        id: data!.id,
        title: data!.title,
        price: data!.price,
        imageUrl: data!.imageUrl,
      })
    );
  };

  const handleBuyNow = async () => {
    if (!isAuthenticated) {
      toast.warning("Please login first!", {position: "top-center"});
      navigate("/login");
      return;
    }

    const orderPayload = {
      userId: user!.id,
      userName: user!.name,
      userEmail: user!.email,
      items: [
        {
          bookId: data!.id,
          title: data!.title,
          price: data!.price,
          quantity: 1,
        },
      ],
      totalPrice: data!.price,
      status: "pending",
      paymentStatus: "paid",
      createdAt: new Date().toISOString(),
    };

    try {
      await axios.post("http://localhost:4000/orders", orderPayload);

      queryClient.invalidateQueries({ queryKey: ["orders", user!.id] });

      toast.success("Order placed successfully!", {position: "top-center"});
      navigate("/orders");
    } catch (err) {
      console.error(err);
      toast.error("Failed to place order. Try again!", {position: "top-center"});
    }
  };

  return (
    <div className="container my-5">
      <div className="row">
        <div className="col-md-5">
          <img
            src={data?.imageUrl}
            alt={data?.title}
            className="img-fluid"
            style={{
              width: "100%",
              height: "350px",
              objectFit: "cover",
              borderRadius: "8px",
            }}
          />
        </div>

        <div className="col-md-7">
          <h2>{data?.title}</h2>
          <p className="text-muted">{data?.author}</p>
          <h3>${data?.price}</h3>
          <p>{data?.description}</p>

          <div className="d-flex gap-3 mt-4">
            <button className="btn btn-dark" onClick={handleAddToCart}>
              Add to Cart
            </button>

            <button className="btn btn-success" onClick={handleBuyNow}>
              Buy Now
            </button>

            <button
              className="btn btn-danger"
              onClick={handleAddToWishlist}
            >
              Add to Wishlist
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default React.memo(BookView);

