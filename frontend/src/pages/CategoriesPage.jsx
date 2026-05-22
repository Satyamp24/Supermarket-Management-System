import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import api from "../api/api.js";
import LoadingSpinner from "../components/LoadingSpinner.jsx";
import PageHeader from "../components/PageHeader.jsx";

const CategoriesPage = () => {
  const [categories, setCategories] = useState([]);
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const fetchCategories = async () => {
    try {
      const response = await api.get("/categories");
      setCategories(response.data);
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to load categories");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSaving(true);

    try {
      await api.post("/categories", { name });
      setName("");
      toast.success("Category added");
      await fetchCategories();
    } catch (error) {
      toast.error(error.response?.data?.message || "Unable to add category");
    } finally {
      setSaving(false);
    }
  };

  return (
    <section>
      <PageHeader
        title="Category Management"
        subtitle="Create categories and keep product classification organized."
      />
      <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        <form className="card border border-base-300 bg-white shadow-sm" onSubmit={handleSubmit}>
          <div className="card-body">
            <h2 className="card-title">Add Category</h2>
            <label className="form-control">
              <span className="label-text mb-2 font-medium">Category Name</span>
              <input
                className="input input-bordered"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Beverages"
                required
              />
            </label>
            <button className={`btn btn-primary mt-4 ${saving ? "btn-disabled" : ""}`} type="submit">
              {saving ? "Saving..." : "Add Category"}
            </button>
          </div>
        </form>
        <div className="card border border-base-300 bg-white shadow-sm">
          <div className="card-body">
            <h2 className="card-title">Categories</h2>
            {loading ? (
              <LoadingSpinner text="Loading categories..." />
            ) : (
              <div className="overflow-x-auto">
                <table className="table table-zebra">
                  <thead>
                    <tr>
                      <th>ID</th>
                      <th>Name</th>
                    </tr>
                  </thead>
                  <tbody>
                    {categories.map((category) => (
                      <tr key={category.id}>
                        <td>{category.id}</td>
                        <td>{category.name}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CategoriesPage;
