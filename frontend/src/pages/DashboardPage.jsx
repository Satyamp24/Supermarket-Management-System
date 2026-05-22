import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import api from "../api/api.js";
import LoadingSpinner from "../components/LoadingSpinner.jsx";
import PageHeader from "../components/PageHeader.jsx";
import SalesChart from "../components/SalesChart.jsx";
import StatCard from "../components/StatCard.jsx";

const DashboardPage = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadDashboard = async () => {
      try {
        const response = await api.get("/dashboard");
        setData(response.data);
      } catch (error) {
        toast.error(error.response?.data?.message || "Failed to load dashboard");
      } finally {
        setLoading(false);
      }
    };

    loadDashboard();
  }, []);

  if (loading) {
    return <LoadingSpinner text="Loading dashboard..." />;
  }

  if (!data) {
    return null;
  }

  return (
    <section>
      <PageHeader
        title="Dashboard"
        subtitle="A quick view of your store performance, customer activity, and inventory health."
      />
      <div className="grid gap-5 lg:grid-cols-3">
        <StatCard title="Total Customers" value={data.totalCustomers} icon="Customers" />
        <StatCard title="Total Products" value={data.totalProducts} icon="Products" tone="secondary" />
        <StatCard title="Total Orders" value={data.totalOrders} icon="Orders" tone="accent" />
      </div>
      <div className="mt-6 grid gap-6 xl:grid-cols-[1.5fr_0.9fr]">
        <SalesChart
          initialSalesOverview={data.salesOverview}
          initialRange={data.salesRange}
          initialHasData={data.salesHasData}
        />
        <div className="card border border-base-300 bg-white shadow-sm">
          <div className="card-body">
            <h2 className="card-title">Low Stock Alerts</h2>
            <p className="text-sm text-slate-500">Products that need replenishment soon.</p>
            <div className="mt-4 space-y-3">
              {data.lowStock.length > 0 ? (
                data.lowStock.map((item) => (
                  <div key={item.id} className="flex items-center justify-between rounded-2xl bg-base-200 p-4">
                    <div>
                      <p className="font-semibold">{item.name}</p>
                      <p className="text-sm text-slate-500">Product ID: {item.id}</p>
                    </div>
                    <span className="badge badge-warning badge-lg">{item.stock} left</span>
                  </div>
                ))
              ) : (
                <div className="rounded-2xl bg-success/10 p-4 text-success">No low-stock products right now.</div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DashboardPage;
