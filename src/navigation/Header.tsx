import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { SiWikibooks } from "react-icons/si";
import { FaCartArrowDown } from "react-icons/fa";
import { CgProfile } from "react-icons/cg";
import { FaHeart } from "react-icons/fa";
import { authService } from "../services/authServices";
import { useAuth } from "../context/AuthContext";
import { useDispatch } from "react-redux";
import { clearCart } from "../features/cart/cartSlice";
import { Dropdown } from 'react-bootstrap';

const Header = () => {

  const isAuth = authService.isAuthenticated();

  const {user, logout} = useAuth();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  function logoutHandler(){
    logout();
    dispatch(clearCart());
    navigate('/')
  }

  return (
    <>
      <nav className="navbar navbar-expand-lg bg-body-tertiary">
        <div className="container-fluid">
          <a className="navbar-brand d-inline-block align-text-top text-primary fw-bold">
            <SiWikibooks />
            <span className="ms-2">BookRead</span>
          </a>

          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarSupportedContent"
            aria-controls="navbarSupportedContent"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="navbarSupportedContent">
            <ul className="navbar-nav me-auto mb-2 mb-lg-0">

              <li className="nav-item">
                <NavLink className="nav-link" to="/">
                  Home
                </NavLink>
              </li>

              <li className="nav-item">
                <NavLink className="nav-link" to="/about">
                  About
                </NavLink>
              </li>

              <li className="nav-item">
                <NavLink className="nav-link" to="/shop">
                  Shop
                </NavLink>
              </li>

              <li className="nav-item">
                <NavLink className="nav-link" to="/blog">
                  Blog
                </NavLink>
              </li>

              <li className="nav-item">
                <NavLink className="nav-link" to="/contact">
                  Contact
                </NavLink>
              </li>

              {isAuth &&(<li className="nav-item">
                <NavLink className="nav-link" to="/orders">
                  Orders
                </NavLink>
              </li>)}
            </ul>

            <div className="d-flex gap-3">
              <div className="p"><NavLink to={"/cart"} style={{ fontSize: "25px" }}><FaCartArrowDown /></NavLink></div>
              <div className="pt-2"><NavLink to={"/wishlist"}><FaHeart style={{ fontSize: "25px" }} /></NavLink></div>
              { !isAuth && <div className="pt-2"><NavLink to={"/login"} className="btn btn-primary btn-sm">Login</NavLink></div>}

              {isAuth && (
                <Dropdown className="me-5">
                  <Dropdown.Toggle variant="light" id="dropdown-basic">
                    <CgProfile className="text-primary" style={{ fontSize: '25px' }} />
                  </Dropdown.Toggle>

                  <Dropdown.Menu>
                    <Dropdown.Item>{user?.name}</Dropdown.Item>
                    <Dropdown.Item as={NavLink} to="/profile">
                      Profile
                    </Dropdown.Item>
                    <Dropdown.Item>
                      <button className="btn" onClick={logoutHandler}>
                        Logout
                      </button>
                    </Dropdown.Item>
                  </Dropdown.Menu>
                </Dropdown>
              )}
            </div>
          </div>
        </div>
      </nav>
    </>
  );
};

export default React.memo(Header);
