import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import api from "../api/api.js";
import LoadingSpinner from "../components/LoadingSpinner.jsx";
import PageHeader from "../components/PageHeader.jsx";
import { currency } from "../utils/formatters.js";

const InventoryPage = () => {
  const [inventory, setInventory] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadInventory = async () => {
      try {
        const response = await api.get("/products/inventory/all");
        setInventory(response.data);
      } catch (error) {
        toast.error(error.response?.data?.message || "Failed to load inventory");
      } finally {
        setLoading(false);
      }
    };

    loadInventory();
  }, []);

  return (
    <section>
      <PageHeader
        title="Inventory Tracking"
        subtitle="Watch stock movements and quickly identify products that are running low."
      />
      <div className="card border border-base-300 bg-white shadow-sm">
        <div className="card-body">
          <h2 className="card-title">Current Inventory</h2>
          {loading ? (
            <LoadingSpinner text="Loading inventory..." />
          ) : (
            <div className="overflow-x-auto">
              <table className="table table-zebra">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Category</th>
                    <th>Price</th>
                    <th>Stock</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {inventory.map((item) => (
                    <tr key={item.id}>
                      <td>{item.name}</td>
                      <td>{item.category_name || "Unassigned"}</td>
                      <td>{currency(item.price)}</td>
                      <td>{item.stock}</td>
                      <td>
                        <span className={`badge ${item.stock < 10 ? "badge-warning" : "badge-success"}`}>
                          {item.stock < 10 ? "Low Stock" : "Healthy"}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default InventoryPage;
