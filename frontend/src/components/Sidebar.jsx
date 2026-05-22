import { NavLink } from "react-router-dom";

const links = [
  { to: "/dashboard", label: "Dashboard" },
  { to: "/customers", label: "Customers" },
  { to: "/categories", label: "Categories" },
  { to: "/products", label: "Products" },
  { to: "/orders", label: "Orders" },
  { to: "/inventory", label: "Inventory" },
];

const Sidebar = () => (
  <aside className="w-full shrink-0 border-b border-base-300 bg-neutral text-neutral-content md:min-h-screen md:w-72 md:border-b-0 md:border-r">
    <div className="px-6 py-8">
      <div className="rounded-3xl bg-white/10 p-5 backdrop-blur">
        <p className="text-xs uppercase tracking-[0.3em] text-white/70">Admin Console</p>
        <h2 className="mt-2 font-display text-2xl font-bold">SuperMarket Management System</h2>
        <p className="mt-2 text-sm text-white/70">For efficient inventory, billing, and suppiler management</p>
      </div>
      <ul className="menu mt-6 gap-2">
        {links.map((link) => (
          <li key={link.to}>
            <NavLink
              to={link.to}
              className={({ isActive }) =>
                isActive
                  ? "rounded-xl bg-primary text-white"
                  : "rounded-xl text-white/80 transition-colors hover:bg-white/10 hover:text-white"
              }
            >
              {link.label}
            </NavLink>
          </li>
        ))}
      </ul>
    </div>
  </aside>
);

export default Sidebar;
