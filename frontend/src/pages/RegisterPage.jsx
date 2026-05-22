import { useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import AuthShell from "../components/AuthShell.jsx";
import { useAuth } from "../context/AuthContext.jsx";

const RegisterPage = () => {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ username: "", password: "" });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);

    try {
      await register(form);
      toast.success("Admin account created");
      navigate("/dashboard", { replace: true });
    } catch (error) {
      toast.error(error.response?.data?.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthShell
      title="Create Admin Account"
      subtitle="Register a secure account to access the control panel."
      alternateText="Already registered?"
      alternateLink="/login"
    >
      <form className="space-y-4" onSubmit={handleSubmit}>
        <label className="form-control">
          <span className="label-text mb-2 font-medium">Username</span>
          <input
            type="text"
            className="input input-bordered w-full"
            value={form.username}
            onChange={(e) => setForm((prev) => ({ ...prev, username: e.target.value }))}
            placeholder="store_admin"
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
            placeholder="Create a secure password"
            required
          />
        </label>
        <button className={`btn btn-primary w-full ${loading ? "btn-disabled" : ""}`} type="submit">
          {loading ? "Creating..." : "Register"}
        </button>
      </form>
    </AuthShell>
  );
};

export default RegisterPage;
