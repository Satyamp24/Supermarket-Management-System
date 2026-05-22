import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import api from "../api/api.js";
import LoadingSpinner from "../components/LoadingSpinner.jsx";
import PageHeader from "../components/PageHeader.jsx";
import { currency } from "../utils/formatters.js";

const initialForm = { name: "", price: "", stock: "", category_id: "" };

const ProductsPage = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [form, setForm] = useState(initialForm);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const loadData = async () => {
    try {
      const [productsResponse, categoriesResponse] = await Promise.all([
        api.get("/products"),
        api.get("/categories"),
      ]);
      setProducts(productsResponse.data);
      setCategories(categoriesResponse.data);
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to load products");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSaving(true);

    try {
      await api.post("/products", {
        ...form,
        price: Number(form.price),
        stock: Number(form.stock),
        category_id: Number(form.category_id),
      });
      setForm(initialForm);
      toast.success("Product added");
      await loadData();
    } catch (error) {
      toast.error(error.response?.data?.message || "Unable to add product");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      await api.delete(`/products/${id}`);
      toast.success("Product deleted");
      await loadData();
    } catch (error) {
      toast.error(error.response?.data?.message || "Unable to delete product");
    }
  };

  return (
    <section>
      <PageHeader
        title="Product Management"
        subtitle="Add products, attach them to categories, and monitor pricing and stock levels."
      />
      <div className="grid gap-6 xl:grid-cols-[0.95fr_1.25fr]">
        <form className="card border border-base-300 bg-white shadow-sm" onSubmit={handleSubmit}>
          <div className="card-body">
            <h2 className="card-title">Add Product</h2>
            <label className="form-control">
              <span className="label-text mb-2 font-medium">Name</span>
              <input
                className="input input-bordered"
                value={form.name}
                onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
                placeholder="Product name"
                required
              />
            </label>
            <div className="grid gap-4 md:grid-cols-2">
              <label className="form-control">
                <span className="label-text mb-2 font-medium">Price</span>
                <input
                  type="number"
                  min="0"
                  step="0.01"
                  className="input input-bordered"
                  value={form.price}
                  onChange={(e) => setForm((prev) => ({ ...prev, price: e.target.value }))}
                  placeholder="0.00"
                  required
                />
              </label>
              <label className="form-control">
                <span className="label-text mb-2 font-medium">Stock</span>
                <input
                  type="number"
                  min="0"
                  className="input input-bordered"
                  value={form.stock}
                  onChange={(e) => setForm((prev) => ({ ...prev, stock: e.target.value }))}
                  placeholder="0"
                  required
                />
              </label>
            </div>
            <label className="form-control">
              <span className="label-text mb-2 font-medium">Category</span>
              <select
                className="select select-bordered"
                value={form.category_id}
                onChange={(e) => setForm((prev) => ({ ...prev, category_id: e.target.value }))}
                required
              >
                <option value="">Select category</option>
                {categories.map((category) => (
                  <option key={category.id} value={category.id}>
                    {category.name}
                  </option>
                ))}
              </select>
            </label>
            <button className={`btn btn-primary mt-4 ${saving ? "btn-disabled" : ""}`} type="submit">
              {saving ? "Saving..." : "Add Product"}
            </button>
          </div>
        </form>
        <div className="card border border-base-300 bg-white shadow-sm">
          <div className="card-body">
            <h2 className="card-title">Product Catalog</h2>
            {loading ? (
              <LoadingSpinner text="Loading products..." />
            ) : (
              <div className="overflow-x-auto">
                <table className="table table-zebra">
                  <thead>
                    <tr>
                      <th>Name</th>
                      <th>Category</th>
                      <th>Price</th>
                      <th>Stock</th>
                      <th />
                    </tr>
                  </thead>
                  <tbody>
                    {products.map((product) => (
                      <tr key={product.id}>
                        <td>{product.name}</td>
                        <td>{product.category_name || "Unassigned"}</td>
                        <td>{currency(product.price)}</td>
                        <td>
                          <span className={`badge ${product.stock < 10 ? "badge-warning" : "badge-success"}`}>
                            {product.stock}
                          </span>
                        </td>
                        <td className="text-right">
                          <button
                            className="btn btn-error btn-xs text-white"
                            onClick={() => handleDelete(product.id)}
                          >
                            Delete
                          </button>
                        </td>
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

export default ProductsPage;
