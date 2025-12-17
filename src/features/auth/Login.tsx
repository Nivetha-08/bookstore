import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { IoMdEyeOff } from "react-icons/io";
import { IoEye } from "react-icons/io5";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { toast } from "react-toastify";

const loginSchema = z.object({
  email: z.string().email("Invalid email format"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

type LoginFormData = z.infer<typeof loginSchema>;

const Login = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
  });

  const navigate = useNavigate();
  const { login } = useAuth();

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<boolean | string>(false);

  const onSubmit = async (data: LoginFormData) => {
    setLoading(true);
    setError(false);

    const result = await login(data.email, data.password);

    if (result.success) {
      toast.success("Login Successful!", {position: "top-center"});

      if (result.user?.role === "admin") {
        navigate("/admin", { replace: true });
      } else {
        navigate("/", { replace: true });
      }
    } else {
      setError(result.error ?? "Login failed");
    }

    setLoading(false);
  };

  return (
    <div className="container mt-5" style={{ maxWidth: "450px" }}>
      {error && (
        <div className="alert alert-danger text-center">
          {error} !!!
        </div>
      )}

      <h2 className="text-center mb-4">Login Form</h2>

      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="mb-3">
          <label className="form-label">Email</label>
          <input
            type="email"
            className={`form-control ${errors.email ? "is-invalid" : ""}`}
            {...register("email")}
          />
          {errors.email && (
            <div className="invalid-feedback">{errors.email.message}</div>
          )}
        </div>

        <div className="mb-3">
          <label className="form-label">Password</label>
          <div className="input-group">
            <input
              type={showPassword ? "text" : "password"}
              className={`form-control ${
                errors.password ? "is-invalid" : ""
              }`}
              {...register("password")}
            />
            <button
              type="button"
              className="btn border"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <IoMdEyeOff /> : <IoEye />}
            </button>
          </div>
          {errors.password && (
            <div className="text-danger small mt-1">
              {errors.password.message}
            </div>
          )}
        </div>

        <button type="submit" className="btn btn-primary w-100" disabled={loading}>
          {loading ? "Logging in..." : "Login"}
        </button>
      </form>

      <div className="text-center mt-4">
        Don't have account? <Link to="/register">Register</Link>
      </div>

      <div className="pt-4">
        <div className="card">
          <div className="card-body text-center">
            <div className="fw-bold">Demo Credentials</div>
            <div><b>Admin</b>: admin@bookstore.com / password</div>
            <div><b>User</b>: jane@example.com / password</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default React.memo(Login);
