import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import AuthShell from "../components/AuthShell.jsx";
import { useAuth } from "../context/AuthContext.jsx";

const LoginPage = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [form, setForm] = useState({ username: "", password: "" });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);

    try {
      await login(form);
      toast.success("Welcome back");
      navigate(location.state?.from?.pathname || "/dashboard", { replace: true });
    } catch (error) {
      toast.error(error.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthShell
      title="Admin Login"
      subtitle="Sign in to manage the entire supermarket workflow."
      alternateText="Need an admin account?"
      alternateLink="/register"
    >
      <form className="space-y-4" onSubmit={handleSubmit}>
        <label className="form-control">
          <span className="label-text mb-2 font-medium">Username</span>
          <input
            type="text"
            className="input input-bordered w-full"
            value={form.username}
            onChange={(e) => setForm((prev) => ({ ...prev, username: e.target.value }))}
            placeholder="admin_user"
            required
          />
        </label>
        <label className="form-control">
          <span className="label-text mb-2 font-medium">Password</span>
          <input
            type="password"
            className="input input-bordered w-full"
            value={form.password}
            onChange={(e) => setForm((prev) => ({ ...prev, password: e.target.value }))}
            placeholder="Enter password"
            required
          />
        </label>
        <button className={`btn btn-primary w-full ${loading ? "btn-disabled" : ""}`} type="submit">
          {loading ? "Signing In..." : "Login"}
        </button>
      </form>
    </AuthShell>
  );
};

export default LoginPage;
