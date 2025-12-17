import { useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { toast } from "react-toastify";

const AdminProfile = () => {
  const { user } = useAuth();
  const [showModal, setShowModal] = useState(false);

  const [form, setForm] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  if (!user) return null;

  const handleChangePassword = (e: React.FormEvent) => {
    e.preventDefault();

    if (form.newPassword !== form.confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }

    toast.success("Password changed successfully");
    setShowModal(false);
    setForm({ currentPassword: "", newPassword: "", confirmPassword: "" });
  };

  return (
    <>
      <div className="container my-5 d-flex justify-content-center">
        <div
          className="card shadow-lg border-0 p-4"
          style={{ maxWidth: 900 }}
        >
          <div className="d-flex flex-wrap align-items-center gap-4">
            <div className="text-center flex-shrink-0">
              <img
                src="https://i.pravatar.cc/200"
                alt="Admin"
                className="rounded-circle border"
                style={{ width: 160, height: 160, objectFit: "cover" }}
              />
            </div>

            <div className="flex-grow-1">
              <h3 className="fw-bold mb-3">{user.name}</h3>
              <p className="text-muted mb-2 fs-5">{user.email}</p>

              <div className="mb-4 fs-5">
                <p className="mb-2">
                  <b>Role:</b>{" "}
                  <span className="badge bg-primary">{user.role}</span>
                </p>
                <p className="mb-0">
                  <b>Joined:</b> {new Date(user.createdAt).toDateString()}
                </p>
              </div>

              <button
                className="btn btn-outline-primary btn-lg"
                onClick={() => setShowModal(true)}
              >
                Change Password
              </button>
            </div>
          </div>
        </div>
      </div>

      {showModal && (
        <div
          className="modal fade show d-block"
          style={{ background: "#00000080" }}
        >
          <div className="modal-dialog">
            <form className="modal-content" onSubmit={handleChangePassword}>
              <div className="modal-header">
                <h5 className="modal-title">Change Password</h5>
                <button
                  type="button"
                  className="btn-close"
                  onClick={() => setShowModal(false)}
                />
              </div>

              <div className="modal-body">
                <input
                  type="password"
                  className="form-control mb-3"
                  placeholder="Current Password"
                  value={form.currentPassword}
                  onChange={(e) =>
                    setForm({ ...form, currentPassword: e.target.value })
                  }
                  required
                />
                <input
                  type="password"
                  className="form-control mb-3"
                  placeholder="New Password"
                  value={form.newPassword}
                  onChange={(e) =>
                    setForm({ ...form, newPassword: e.target.value })
                  }
                  required
                />
                <input
                  type="password"
                  className="form-control"
                  placeholder="Confirm New Password"
                  value={form.confirmPassword}
                  onChange={(e) =>
                    setForm({ ...form, confirmPassword: e.target.value })
                  }
                  required
                />
              </div>

              <div className="modal-footer">
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => setShowModal(false)}
                >
                  Cancel
                </button>
                <button type="submit" className="btn btn-success">
                  Update Password
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
};

export default AdminProfile;
