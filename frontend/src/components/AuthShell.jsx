import { Link } from "react-router-dom";

const AuthShell = ({ title, subtitle, alternateText, alternateLink, children }) => (
  <div className="min-h-screen">
    <div className="grid min-h-screen lg:grid-cols-[1.1fr_0.9fr]">
      <div className="hidden bg-neutral px-10 py-12 text-white lg:flex lg:flex-col lg:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-emerald-200">Smart Retail Suite</p>
          <h1 className="mt-6 max-w-lg font-display text-5xl font-bold leading-tight">
           Modern supermarket management, simplified.
          </h1>
          <p className="mt-6 max-w-xl text-lg text-white/70">
           Streamline inventory, manage customers, process sales, and monitor performance — all from one powerful dashboard.
          </p>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {["JWT Security", "Live Inventory", "Fast Billing"].map((item) => (
            <div key={item} className="rounded-2xl border border-white/10 bg-white/5 p-4 text-sm">
              {item}
            </div>
          ))}
        </div>
      </div>
      <div className="flex items-center justify-center px-4 py-10 sm:px-8">
        <div className="card w-full max-w-md border border-base-300 bg-base-100 shadow-2xl">
          <div className="card-body gap-5">
            <div>
              <h2 className="font-display text-3xl font-bold">{title}</h2>
              <p className="mt-2 text-sm text-slate-500">{subtitle}</p>
            </div>
            {children}
            <p className="text-center text-sm text-slate-500">
              {alternateText}{" "}
              <Link to={alternateLink} className="font-semibold text-primary hover:underline">
                {alternateLink === "/login" ? "Login" : "Register"}
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>
);

export default AuthShell;
