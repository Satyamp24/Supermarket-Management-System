import { Outlet, useNavigate } from "react-router-dom";
import Sidebar from "../components/Sidebar.jsx";
import { useAuth } from "../context/AuthContext.jsx";

const AppLayout = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-base-100 md:flex">
      <Sidebar />
      <main className="flex-1">
        <header className="border-b border-base-300 bg-white/70 px-5 py-4 backdrop-blur md:px-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.25em] text-slate-400">Operations Hub</p>
              <h1 className="font-display text-2xl font-bold">Supermarket Management System</h1>
            </div>
            <div className="flex items-center gap-3">
              <div className="rounded-2xl bg-base-200 px-4 py-2 text-right">
                <p className="text-sm font-semibold">{user?.username || "Admin"}</p>
                <p className="text-xs text-slate-500">Authenticated session</p>
              </div>
              <button className="btn btn-outline btn-sm" onClick={handleLogout}>
                Logout
              </button>
            </div>
          </div>
        </header>
        <div className="p-5 md:p-8">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default AppLayout;
