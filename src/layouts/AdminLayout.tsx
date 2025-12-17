import React, { useState, useRef } from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { IoHome } from "react-icons/io5";
import { FcAbout } from "react-icons/fc";
import { BsBorderStyle } from "react-icons/bs";
import { CgProfile } from "react-icons/cg";
import { PiUsersFill } from "react-icons/pi";
import * as bootstrap from "bootstrap";

const AdminLayout = () => {
  const [collapsed, setCollapsed] = useState(false);
  const navigate = useNavigate();
  const mobileSidebarRef = useRef<HTMLDivElement>(null);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login", { replace: true });
  };

  const menuItems = [
    { label: "Dashboard", path: "", icon: <IoHome size={18} /> },
    { label: "Books", path: "books", icon: <FcAbout size={18} /> },
    { label: "Orders", path: "orders", icon: <BsBorderStyle size={18} /> },
    { label: "Profile", path: "profile", icon: <CgProfile size={18} /> },
    { label: "Users", path: "users", icon: <PiUsersFill size={18} /> },
  ];

  const closeMobileSidebar = () => {
    if (mobileSidebarRef.current) {
      const bsOffcanvas =
        bootstrap.Offcanvas.getInstance(mobileSidebarRef.current) ||
        new bootstrap.Offcanvas(mobileSidebarRef.current);

      bsOffcanvas.hide();
    }
  };

  return (
    <div className="container-fluid">
      <div className="row flex-nowrap">

        <aside
          className={`border-end px-0 d-none d-md-block ${
            collapsed ? "col-md-1 col-xl-1" : "col-md-3 col-xl-2"
          }`}
          style={{ minHeight: "100vh", transition: "all 0.3s ease" }}
        >
          <div className="d-flex flex-column h-100 p-2 bg-white">

            <div className="d-flex align-items-center justify-content-between px-2 mb-3">
              {!collapsed && (
                <h6 className="fw-bold text-primary mb-0">BookStore</h6>
              )}
              <button
                className="btn btn-sm btn-outline-secondary"
                onClick={() => setCollapsed(!collapsed)}
              >
                {collapsed ? "➡" : "⬅"}
              </button>
            </div>

            <ul className="nav nav-pills flex-column gap-2 px-1">
              {menuItems.map((item) => (
                <li key={item.label} className="nav-item">
                  <NavLink
                    to={item.path}
                    end={item.path === ""}
                    className={({ isActive }) =>
                      `nav-link d-flex align-items-center gap-3 rounded-3 px-3 py-2 ${
                        isActive
                          ? "bg-primary text-white"
                          : "text-dark sidebar-link"
                      }`
                    }
                  >
                    <span className="fs-5">{item.icon}</span>
                    {!collapsed && (
                      <span className="fw-medium">{item.label}</span>
                    )}
                  </NavLink>
                </li>
              ))}
            </ul>

            <div className="mt-auto px-2">
              <button
                onClick={handleLogout}
                className="btn btn-outline-danger w-100 rounded-3 d-flex align-items-center justify-content-center gap-2"
              >
                {collapsed ? "⏻" : "Logout"}
              </button>
            </div>
          </div>
        </aside>

        <main className="col px-0">
          {/* Top Navbar */}
          <nav className="navbar navbar-light bg-white border-bottom sticky-top px-4">
            <div className="d-flex align-items-center gap-3">
              <button
                className="btn btn-outline-secondary d-md-none"
                data-bs-toggle="offcanvas"
                data-bs-target="#mobileSidebar"
              >
                ☰
              </button>
              <h6 className="mb-0 fw-bold text-primary">Admin Dashboard</h6>
            </div>

            <div className="d-flex align-items-center gap-3">
              <span className="text-muted small">Welcome, Admin</span>
              <img
                src="https://i.pravatar.cc/40"
                alt="profile"
                className="rounded-circle border"
              />
            </div>
          </nav>

          <div className="p-3 p-md-4 bg-light" style={{ minHeight: "100vh" }}>
            <Outlet />
          </div>
        </main>
      </div>

      <div
        ref={mobileSidebarRef}
        className="offcanvas offcanvas-start"
        tabIndex={-1}
        id="mobileSidebar"
      >
        <div className="offcanvas-header">
          <h5 className="offcanvas-title text-primary">BookStore</h5>
          <button
            type="button"
            className="btn-close"
            data-bs-dismiss="offcanvas"
          />
        </div>

        <div className="offcanvas-body d-flex flex-column">
          <ul className="nav flex-column gap-2">
            {menuItems.map((item) => (
              <li key={item.label} className="nav-item">
                <NavLink
                  to={`/admin/${item.path}`}
                  className="nav-link d-flex align-items-center gap-3 text-dark"
                  onClick={closeMobileSidebar}
                >
                  <span className="fs-5">{item.icon}</span>
                  <span>{item.label}</span>
                </NavLink>
              </li>
            ))}
          </ul>

          <div className="mt-auto">
            <button
              onClick={handleLogout}
              className="btn btn-outline-danger w-100 rounded-3"
            >
              Logout
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default React.memo(AdminLayout);
