import { useEffect, useState } from "react";
import type { FormEvent } from "react";

const API_URL = "http://127.0.0.1:5000";

interface Product {
  id: number;
  name: string;
  sku: string;
  category: string;
  unitPrice: number | string;
  currentStock: number;
  minimumStock: number;
  warehouseLocation: string;
}

export default function Products() {
  const [products, setProducts] = useState<Product[]>([]);
  const [search, setSearch] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    name: "",
    sku: "",
    category: "",
    unitPrice: "",
    currentStock: "",
    minimumStock: "",
    warehouseLocation: "",
  });

  async function loadProducts() {
    try {
      setLoading(true);

      const token =
        localStorage.getItem("nexus_token");

      const response = await fetch(
        `${API_URL}/api/products?search=${encodeURIComponent(search)}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(
          data.message || "Unable to load products"
        );
      }

      setProducts(data.data.products);
    } catch (error) {
      setMessage(
        error instanceof Error
          ? error.message
          : "Unable to load products"
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadProducts();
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
        `${API_URL}/api/products`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            name: form.name,
            sku: form.sku,
            category: form.category,
            unitPrice: Number(form.unitPrice),
            currentStock: Number(form.currentStock),
            minimumStock: Number(form.minimumStock),
            warehouseLocation:
              form.warehouseLocation,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(
          data.message || "Unable to create product"
        );
      }

      setMessage(
        "Product created successfully"
      );

      setForm({
        name: "",
        sku: "",
        category: "",
        unitPrice: "",
        currentStock: "",
        minimumStock: "",
        warehouseLocation: "",
      });

      loadProducts();
    } catch (error) {
      setMessage(
        error instanceof Error
          ? error.message
          : "Unable to create product"
      );
    }
  }

  return (
    <div className="module-page">
      <div className="page-header">
        <div>
          <h1>Products & Inventory</h1>
          <p>
            Manage products, stock levels and
            warehouse locations.
          </p>
        </div>
      </div>

      <div className="module-grid">
        <div className="panel">
          <h2>Add Product</h2>

          <form
            className="erp-form"
            onSubmit={handleSubmit}
          >
            <input
              placeholder="Product name"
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
              placeholder="SKU"
              value={form.sku}
              onChange={(e) =>
                setForm({
                  ...form,
                  sku: e.target.value,
                })
              }
              required
            />

            <input
              placeholder="Category"
              value={form.category}
              onChange={(e) =>
                setForm({
                  ...form,
                  category: e.target.value,
                })
              }
              required
            />

            <input
              type="number"
              min="0"
              step="0.01"
              placeholder="Unit price"
              value={form.unitPrice}
              onChange={(e) =>
                setForm({
                  ...form,
                  unitPrice: e.target.value,
                })
              }
              required
            />

            <input
              type="number"
              min="0"
              placeholder="Current stock"
              value={form.currentStock}
              onChange={(e) =>
                setForm({
                  ...form,
                  currentStock: e.target.value,
                })
              }
              required
            />

            <input
              type="number"
              min="0"
              placeholder="Minimum stock"
              value={form.minimumStock}
              onChange={(e) =>
                setForm({
                  ...form,
                  minimumStock: e.target.value,
                })
              }
              required
            />

            <input
              placeholder="Warehouse location"
              value={form.warehouseLocation}
              onChange={(e) =>
                setForm({
                  ...form,
                  warehouseLocation:
                    e.target.value,
                })
              }
              required
            />

            <button type="submit">
              Add Product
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
            <h2>Product List</h2>

            <input
              className="search-input"
              placeholder="Search products..."
              value={search}
              onChange={(e) =>
                setSearch(e.target.value)
              }
            />
          </div>

          {loading ? (
            <p>Loading products...</p>
          ) : products.length === 0 ? (
            <div className="empty-state">
              No products found.
            </div>
          ) : (
            <div className="table-wrapper">
              <table>
                <thead>
                  <tr>
                    <th>Product</th>
                    <th>SKU</th>
                    <th>Category</th>
                    <th>Price</th>
                    <th>Stock</th>
                    <th>Location</th>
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
                        <td>{product.category}</td>
                        <td>
                          ₹{product.unitPrice}
                        </td>
                        <td>
                          <span
                            className={
                              lowStock
                                ? "stock-low"
                                : "stock-ok"
                            }
                          >
                            {product.currentStock}
                          </span>
                        </td>
                        <td>
                          {product.warehouseLocation}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}