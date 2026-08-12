import { useEffect, useState } from "react";
import type { FormEvent } from "react";

const API_URL = "http://127.0.0.1:5000";

interface Product {
  id: number;
  name: string;
  sku: string;
  currentStock: number;
  minimumStock: number;
}

export default function Stock() {
  const [products, setProducts] = useState<Product[]>([]);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const [form, setForm] = useState({
    productId: "",
    quantity: "",
    movementType: "IN",
    reason: "",
  });

  async function loadProducts() {
    try {
      const token =
        localStorage.getItem("nexus_token");

      const response = await fetch(
        `${API_URL}/api/products?limit=100`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      if (data.success) {
        setProducts(data.data.products);
      }
    } catch {
      setError("Unable to load products");
    }
  }

  useEffect(() => {
    loadProducts();
  }, []);

  async function handleSubmit(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    setMessage("");
    setError("");

    try {
      const token =
        localStorage.getItem("nexus_token");

      const response = await fetch(
        `${API_URL}/api/stock/movements`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            productId: Number(form.productId),
            quantity: Number(form.quantity),
            movementType: form.movementType,
            reason: form.reason,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(
          data.message || "Stock movement failed"
        );
      }

      setMessage(
        "Stock movement recorded successfully"
      );

      setForm({
        productId: "",
        quantity: "",
        movementType: "IN",
        reason: "",
      });

      loadProducts();
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : "Stock movement failed"
      );
    }
  }

  return (
    <div className="module-page">
      <div className="page-header">
        <div>
          <h1>Stock Management</h1>
          <p>
            Record inventory IN and OUT movements.
          </p>
        </div>
      </div>

      <div className="module-grid">
        <div className="panel">
          <h2>Stock Movement</h2>

          <form
            className="erp-form"
            onSubmit={handleSubmit}
          >
            <select
              value={form.productId}
              onChange={(e) =>
                setForm({
                  ...form,
                  productId: e.target.value,
                })
              }
              required
            >
              <option value="">
                Select product
              </option>

              {products.map((product) => (
                <option
                  key={product.id}
                  value={product.id}
                >
                  {product.name} — {product.sku}
                </option>
              ))}
            </select>

            <input
              type="number"
              min="1"
              placeholder="Quantity"
              value={form.quantity}
              onChange={(e) =>
                setForm({
                  ...form,
                  quantity: e.target.value,
                })
              }
              required
            />

            <select
              value={form.movementType}
              onChange={(e) =>
                setForm({
                  ...form,
                  movementType: e.target.value,
                })
              }
            >
              <option value="IN">
                Stock IN
              </option>

              <option value="OUT">
                Stock OUT
              </option>
            </select>

            <input
              placeholder="Reason"
              value={form.reason}
              onChange={(e) =>
                setForm({
                  ...form,
                  reason: e.target.value,
                })
              }
              required
            />

            <button type="submit">
              Record Movement
            </button>

            {message && (
              <p className="form-message">
                {message}
              </p>
            )}

            {error && (
              <p className="form-error">
                {error}
              </p>
            )}
          </form>
        </div>

        <div className="panel">
          <h2>Current Stock</h2>

          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Product</th>
                  <th>SKU</th>
                  <th>Current Stock</th>
                  <th>Minimum</th>
                  <th>Status</th>
                </tr>
              </thead>

              <tbody>
                {products.map((product) => {
                  const lowStock =
                    product.currentStock <=
                    product.minimumStock;

                  return (
                    <tr key={product.id}>
                      <td>{product.name}</td>
                      <td>{product.sku}</td>
                      <td>
                        {product.currentStock}
                      </td>
                      <td>
                        {product.minimumStock}
                      </td>
                      <td>
                        <span
                          className={
                            lowStock
                              ? "status inactive"
                              : "status active"
                          }
                        >
                          {lowStock
                            ? "LOW STOCK"
                            : "AVAILABLE"}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}