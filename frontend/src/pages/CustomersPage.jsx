import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import api from "../api/api.js";
import LoadingSpinner from "../components/LoadingSpinner.jsx";
import PageHeader from "../components/PageHeader.jsx";

const initialForm = { id: null, name: "", phone: "" };

const CustomersPage = () => {
  const [customers, setCustomers] = useState([]);
  const [form, setForm] = useState(initialForm);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const fetchCustomers = async () => {
    try {
      const response = await api.get("/customers");
      setCustomers(response.data);
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to load customers");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCustomers();
  }, []);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSaving(true);

    try {
      if (form.id) {
        await api.put(`/customers/${form.id}`, { name: form.name, phone: form.phone });
        toast.success("Customer updated");
      } else {
        await api.post("/customers", { name: form.name, phone: form.phone });
        toast.success("Customer added");
      }
      setForm(initialForm);
      await fetchCustomers();
    } catch (error) {
      toast.error(error.response?.data?.message || "Unable to save customer");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      await api.delete(`/customers/${id}`);
      toast.success("Customer deleted");
      if (form.id === id) {
        setForm(initialForm);
      }
      await fetchCustomers();
    } catch (error) {
      toast.error(error.response?.data?.message || "Unable to delete customer");
    }
  };

  return (
    <section>
      <PageHeader
        title="Customer Management"
        subtitle="Create, update, and remove customer records. Click any row to autofill the form."
      />
      <div className="grid gap-6 xl:grid-cols-[0.9fr_1.3fr]">
        <form className="card border border-base-300 bg-white shadow-sm" onSubmit={handleSubmit}>
          <div className="card-body">
            <h2 className="card-title">{form.id ? "Update Customer" : "Add Customer"}</h2>
            <label className="form-control">
              <span className="label-text mb-2 font-medium">Name</span>
              <input
                className="input input-bordered"
                value={form.name}
                onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
                placeholder="Customer name"
                required
              />
            </label>
            <label className="form-control">
              <span className="label-text mb-2 font-medium">Phone</span>
              <input
                className="input input-bordered"
                value={form.phone}
                onChange={(e) => setForm((prev) => ({ ...prev, phone: e.target.value }))}
                placeholder="Phone number"
                required
              />
            </label>
            <div className="mt-3 flex gap-3">
              <button className={`btn btn-primary flex-1 ${saving ? "btn-disabled" : ""}`} type="submit">
                {saving ? "Saving..." : form.id ? "Update" : "Create"}
              </button>
              <button className="btn btn-ghost" type="button" onClick={() => setForm(initialForm)}>
                Clear
              </button>
            </div>
          </div>
        </form>
        <div className="card border border-base-300 bg-white shadow-sm">
          <div className="card-body">
            <h2 className="card-title">Customer List</h2>
            {loading ? (
              <LoadingSpinner text="Loading customers..." />
            ) : (
              <div className="overflow-x-auto">
                <table className="table table-zebra">
                  <thead>
                    <tr>
                      <th>ID</th>
                      <th>Name</th>
                      <th>Phone</th>
                      <th />
                    </tr>
                  </thead>
                  <tbody>
                    {customers.map((customer) => (
                      <tr
                        key={customer.id}
                        className="cursor-pointer hover"
                        onClick={() => setForm({ id: customer.id, name: customer.name, phone: customer.phone })}
                      >
                        <td>{customer.id}</td>
                        <td>{customer.name}</td>
                        <td>{customer.phone}</td>
                        <td className="text-right">
                          <button
                            className="btn btn-error btn-xs text-white"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleDelete(customer.id);
                            }}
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

export default CustomersPage;
