import { useAuth } from "../../context/AuthContext";
import { Navigate } from "react-router-dom";

const Profile = () => {
  const { user, loading, isAuthenticated } = useAuth();

  if (loading) return (
    <div className="d-flex justify-content-center align-items-center vh-100">
      <div className="spinner-border text-primary" role="status" />
    </div>
  );

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-md-8 col-lg-6">
          <div className="card shadow-lg border-0">
            <div className="card-body p-4">

              <div className="text-center mb-4">
                <div className="rounded-circle bg-primary text-white d-inline-flex 
                                align-items-center justify-content-center"
                     style={{ width: 80, height: 80 }}>
                  <h3 className="mb-0">
                    {user?.name?.charAt(0).toUpperCase()}
                  </h3>
                </div>

                <h4 className="mt-3 mb-0">{user?.name}</h4>
                <small className="text-muted">{user?.email}</small>
              </div>

              <ul className="list-group list-group-flush">
                <li className="list-group-item d-flex justify-content-between">
                  <span className="fw-semibold">User ID</span>
                  <span>{user?.id}</span>
                </li>

                <li className="list-group-item d-flex justify-content-between">
                  <span className="fw-semibold">Role</span>
                  <span className="">
                    {user?.role}
                  </span>
                </li>

                <li className="list-group-item d-flex justify-content-between">
                  <span className="fw-semibold">Joined</span>
                  <span>
                    {user?.createdAt}
                  </span>
                </li>
              </ul>

              <div className="text-center mt-4">
                <button className="btn btn-outline-primary me-2">
                  Edit Profile
                </button>
                <button className="btn btn-outline-secondary">
                  Change Password
                </button>
              </div>

            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
