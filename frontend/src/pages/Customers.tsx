import { useEffect, useState } from "react";
import type { FormEvent } from "react";

const API_URL = "http://127.0.0.1:5000";

interface Customer {
  id: number;
  name: string;
  mobile: string;
  email?: string;
  businessName: string;
  gstNumber?: string;
  customerType: string;
  address: string;
  status: string;
  notes?: string;
}

export default function Customers() {
  const [customers, setCustomers] = useState<Customer[]>(
    []
  );

  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const [form, setForm] = useState({
    name: "",
    mobile: "",
    email: "",
    businessName: "",
    gstNumber: "",
    customerType: "RETAIL",
    address: "",
    status: "LEAD",
    notes: "",
  });

  async function getCustomers() {
    try {
      setLoading(true);

      const token =
        localStorage.getItem("nexus_token");

      const response = await fetch(
        `${API_URL}/api/customers?search=${encodeURIComponent(
          search
        )}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      if (data.success) {
        setCustomers(data.data.customers);
      }
    } catch {
      setMessage("Unable to load customers");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    getCustomers();
  }, [search]);

  async function handleSubmit(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    setMessage("");

    try {
      const token =
        localStorage.getItem("nexus_token");

      const response = await fetch(
        `${API_URL}/api/customers`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(form),
        }
      );

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(
          data.message || "Unable to create customer"
        );
      }

      setMessage("Customer created successfully");

      setForm({
        name: "",
        mobile: "",
        email: "",
        businessName: "",
        gstNumber: "",
        customerType: "RETAIL",
        address: "",
        status: "LEAD",
        notes: "",
      });

      getCustomers();
    } catch (error) {
      setMessage(
        error instanceof Error
          ? error.message
          : "Unable to create customer"
      );
    }
  }

  return (
    <div className="module-page">
      <div className="page-header">
        <div>
          <h1>Customer CRM</h1>
          <p>
            Manage customers, leads and business
            relationships.
          </p>
        </div>
      </div>

      <div className="module-grid">
        <div className="panel">
          <h2>Add Customer</h2>

          <form
            className="erp-form"
            onSubmit={handleSubmit}
          >
            <input
              placeholder="Customer name"
              value={form.name}
              onChange={(e) =>
                setForm({
                  ...form,
                  name: e.target.value,
                })
              }
              required
            />

            <input
              placeholder="Mobile"
              value={form.mobile}
              onChange={(e) =>
                setForm({
                  ...form,
                  mobile: e.target.value,
                })
              }
              required
            />

            <input
              type="email"
              placeholder="Email"
              value={form.email}
              onChange={(e) =>
                setForm({
                  ...form,
                  email: e.target.value,
                })
              }
            />

            <input
              placeholder="Business name"
              value={form.businessName}
              onChange={(e) =>
                setForm({
                  ...form,
                  businessName: e.target.value,
                })
              }
              required
            />

            <input
              placeholder="GST number"
              value={form.gstNumber}
              onChange={(e) =>
                setForm({
                  ...form,
                  gstNumber: e.target.value,
                })
              }
            />

            <select
              value={form.customerType}
              onChange={(e) =>
                setForm({
                  ...form,
                  customerType: e.target.value,
                })
              }
            >
              <option value="RETAIL">
                Retail
              </option>

              <option value="WHOLESALE">
                Wholesale
              </option>

              <option value="DISTRIBUTOR">
                Distributor
              </option>
            </select>

            <select
              value={form.status}
              onChange={(e) =>
                setForm({
                  ...form,
                  status: e.target.value,
                })
              }
            >
              <option value="LEAD">Lead</option>
              <option value="ACTIVE">Active</option>
              <option value="INACTIVE">
                Inactive
              </option>
            </select>

            <input
              placeholder="Address"
              value={form.address}
              onChange={(e) =>
                setForm({
                  ...form,
                  address: e.target.value,
                })
              }
              required
            />

            <textarea
              placeholder="Notes"
              value={form.notes}
              onChange={(e) =>
                setForm({
                  ...form,
                  notes: e.target.value,
                })
              }
            />

            <button type="submit">
              Add Customer
            </button>

            {message && (
              <p className="form-message">
                {message}
              </p>
            )}
          </form>
        </div>

        <div className="panel">
          <div className="panel-header">
            <h2>Customers</h2>

            <input
              className="search-input"
              placeholder="Search customers..."
              value={search}
              onChange={(e) =>
                setSearch(e.target.value)
              }
            />
          </div>

          {loading ? (
            <p>Loading customers...</p>
          ) : customers.length === 0 ? (
            <div className="empty-state">
              No customers found.
            </div>
          ) : (
            <div className="table-wrapper">
              <table>
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Business</th>
                    <th>Mobile</th>
                    <th>Type</th>
                    <th>Status</th>
                  </tr>
                </thead>

                <tbody>
                  {customers.map((customer) => (
                    <tr key={customer.id}>
                      <td>{customer.name}</td>
                      <td>
                        {customer.businessName}
                      </td>
                      <td>{customer.mobile}</td>
                      <td>
                        {customer.customerType}
                      </td>
                      <td>
                        <span
                          className={`status ${customer.status.toLowerCase()}`}
                        >
                          {customer.status}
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
    </div>
  );
}