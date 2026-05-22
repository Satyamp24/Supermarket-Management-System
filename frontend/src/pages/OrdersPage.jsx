import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import api from "../api/api.js";
import LoadingSpinner from "../components/LoadingSpinner.jsx";
import PageHeader from "../components/PageHeader.jsx";
import { currency, formatDate } from "../utils/formatters.js";

const paymentMethods = ["Cash", "UPI", "Card"];

const OrdersPage = () => {
  const [orders, setOrders] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({
    customer_id: "",
    payment_method: "Cash",
    items: [{ product_id: "", quantity: 1 }],
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const loadData = async () => {
    try {
      const [ordersResponse, customersResponse, productsResponse] = await Promise.all([
        api.get("/orders"),
        api.get("/customers"),
        api.get("/products"),
      ]);
      setOrders(ordersResponse.data);
      setCustomers(customersResponse.data);
      setProducts(productsResponse.data);
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to load orders");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const updateItem = (index, key, value) => {
    setForm((prev) => ({
      ...prev,
      items: prev.items.map((item, itemIndex) =>
        itemIndex === index ? { ...item, [key]: value } : item
      ),
    }));
  };

  const addItem = () => {
    setForm((prev) => ({
      ...prev,
      items: [...prev.items, { product_id: "", quantity: 1 }],
    }));
  };

  const removeItem = (index) => {
    setForm((prev) => ({
      ...prev,
      items: prev.items.filter((_, itemIndex) => itemIndex !== index),
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSaving(true);

    try {
      await api.post("/bill", {
        customer_id: Number(form.customer_id),
        payment_method: form.payment_method,
        items: form.items.map((item) => ({
          product_id: Number(item.product_id),
          quantity: Number(item.quantity),
        })),
      });
      toast.success("Order created");
      setForm({
        customer_id: "",
        payment_method: "Cash",
        items: [{ product_id: "", quantity: 1 }],
      });
      await loadData();
    } catch (error) {
      toast.error(error.response?.data?.message || "Unable to create order");
    } finally {
      setSaving(false);
    }
  };

  const orderTotal = form.items.reduce((sum, item) => {
    const product = products.find((entry) => entry.id === Number(item.product_id));
    return sum + (product ? Number(product.price) * Number(item.quantity || 0) : 0);
  }, 0);

  return (
    <section>
      <PageHeader
        title="Order Management"
        subtitle="Create new bills using relational order items and review previous transactions."
      />
      <div className="grid gap-6 xl:grid-cols-[1.05fr_1.2fr]">
        <form className="card border border-base-300 bg-white shadow-sm" onSubmit={handleSubmit}>
          <div className="card-body">
            <h2 className="card-title">Create Bill</h2>
            <label className="form-control">
              <span className="label-text mb-2 font-medium">Customer</span>
              <select
                className="select select-bordered"
                value={form.customer_id}
                onChange={(e) => setForm((prev) => ({ ...prev, customer_id: e.target.value }))}
                required
              >
                <option value="">Select customer</option>
                {customers.map((customer) => (
                  <option key={customer.id} value={customer.id}>
                    {customer.name}
                  </option>
                ))}
              </select>
            </label>
            <label className="form-control">
              <span className="label-text mb-2 font-medium">Payment Method</span>
              <select
                className="select select-bordered"
                value={form.payment_method}
                onChange={(e) => setForm((prev) => ({ ...prev, payment_method: e.target.value }))}
              >
                {paymentMethods.map((method) => (
                  <option key={method} value={method}>
                    {method}
                  </option>
                ))}
              </select>
            </label>
            <div className="space-y-4">
              {form.items.map((item, index) => (
                <div key={index} className="rounded-2xl border border-base-300 bg-base-100 p-4">
                  <div className="grid gap-4 md:grid-cols-[1fr_140px_auto]">
                    <label className="form-control">
                      <span className="label-text mb-2 font-medium">Product</span>
                      <select
                        className="select select-bordered"
                        value={item.product_id}
                        onChange={(e) => updateItem(index, "product_id", e.target.value)}
                        required
                      >
                        <option value="">Select product</option>
                        {products.map((product) => (
                          <option key={product.id} value={product.id}>
                            {product.name} ({product.stock} in stock)
                          </option>
                        ))}
                      </select>
                    </label>
                    <label className="form-control">
                      <span className="label-text mb-2 font-medium">Quantity</span>
                      <input
                        type="number"
                        min="1"
                        className="input input-bordered"
                        value={item.quantity}
                        onChange={(e) => updateItem(index, "quantity", e.target.value)}
                        required
                      />
                    </label>
                    <div className="flex items-end">
                      <button
                        type="button"
                        className="btn btn-ghost"
                        onClick={() => removeItem(index)}
                        disabled={form.items.length === 1}
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-2 flex items-center justify-between">
              <button className="btn btn-outline" type="button" onClick={addItem}>
                Add Item
              </button>
              <div className="rounded-2xl bg-primary/10 px-4 py-3 text-right">
                <p className="text-xs uppercase tracking-[0.2em] text-primary">Estimated Total</p>
                <p className="text-xl font-bold">{currency(orderTotal)}</p>
              </div>
            </div>
            <button className={`btn btn-primary mt-4 ${saving ? "btn-disabled" : ""}`} type="submit">
              {saving ? "Saving..." : "Create Bill"}
            </button>
          </div>
        </form>
        <div className="card border border-base-300 bg-white shadow-sm">
          <div className="card-body">
            <h2 className="card-title">Recent Orders</h2>
            {loading ? (
              <LoadingSpinner text="Loading orders..." />
            ) : (
              <div className="overflow-x-auto">
                <table className="table table-zebra">
                  <thead>
                    <tr>
                      <th>Date</th>
                      <th>Customer</th>
                      <th>Products</th>
                      <th>Qty</th>
                      <th>Total</th>
                      <th>Payment</th>
                    </tr>
                  </thead>
                  <tbody>
                    {orders.map((order) => (
                      <tr key={order.id}>
                        <td>{formatDate(order.order_date)}</td>
                        <td>{order.customer_name}</td>
                        <td className="max-w-xs whitespace-normal">{order.products}</td>
                        <td>{order.total_quantity}</td>
                        <td>{currency(order.total_amount)}</td>
                        <td>
                          <span className="badge badge-outline">{order.payment_method}</span>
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

export default OrdersPage;
