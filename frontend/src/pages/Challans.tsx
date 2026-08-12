import { useEffect, useState } from "react";
import type { FormEvent } from "react";

const API_URL = "http://127.0.0.1:5000";

interface Customer {
  id: number;
  name: string;
  businessName: string;
}

interface Product {
  id: number;
  name: string;
  sku: string;
  currentStock: number;
  unitPrice: number | string;
}

interface ChallanItem {
  productId: string;
  quantity: string;
}

export default function Challans() {
  const [customers, setCustomers] = useState<Customer[]>(
    []
  );

  const [products, setProducts] = useState<Product[]>([]);

  const [items, setItems] = useState<ChallanItem[]>([
    {
      productId: "",
      quantity: "",
    },
  ]);

  const [customerId, setCustomerId] = useState("");
  const [status, setStatus] = useState("DRAFT");

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  async function loadData() {
    try {
      const token =
        localStorage.getItem("nexus_token");

      const [customerResponse, productResponse] =
        await Promise.all([
          fetch(`${API_URL}/api/customers?limit=100`, {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }),

          fetch(`${API_URL}/api/products?limit=100`, {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }),
        ]);

      const customerData =
        await customerResponse.json();

      const productData =
        await productResponse.json();

      if (customerData.success) {
        setCustomers(
          customerData.data.customers
        );
      }

      if (productData.success) {
        setProducts(
          productData.data.products
        );
      }
    } catch {
      setError("Unable to load challan data");
    }
  }

  useEffect(() => {
    loadData();
  }, []);

  function addItem() {
    setItems([
      ...items,
      {
        productId: "",
        quantity: "",
      },
    ]);
  }

  function removeItem(index: number) {
    if (items.length === 1) {
      return;
    }

    setItems(
      items.filter(
        (_, itemIndex) => itemIndex !== index
      )
    );
  }

  function updateItem(
    index: number,
    field: keyof ChallanItem,
    value: string
  ) {
    const updatedItems = [...items];

    updatedItems[index] = {
      ...updatedItems[index],
      [field]: value,
    };

    setItems(updatedItems);
  }

  async function handleSubmit(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    setMessage("");
    setError("");

    try {
      if (!customerId) {
        throw new Error(
          "Please select a customer"
        );
      }

      const validItems = items.filter(
        (item) =>
          item.productId &&
          Number(item.quantity) > 0
      );

      if (validItems.length === 0) {
        throw new Error(
          "Add at least one product"
        );
      }

      const token =
        localStorage.getItem("nexus_token");

      const response = await fetch(
        `${API_URL}/api/challans`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            customerId: Number(customerId),

            items: validItems.map((item) => ({
              productId: Number(item.productId),
              quantity: Number(item.quantity),
            })),

            status,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(
          data.message ||
            "Unable to create challan"
        );
      }

      setMessage(
        `${data.message}. Challan: ${data.data.challanNumber}`
      );

      setCustomerId("");

      setItems([
        {
          productId: "",
          quantity: "",
        },
      ]);

      setStatus("DRAFT");

      loadData();
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : "Unable to create challan"
      );
    }
  }

  return (
    <div className="module-page">
      <div className="page-header">
        <div>
          <h1>Sales Challans</h1>
          <p>
            Create draft or confirmed sales
            challans.
          </p>
        </div>
      </div>

      <div className="panel challan-panel">
        <h2>Create Sales Challan</h2>

        <form
          className="erp-form"
          onSubmit={handleSubmit}
        >
          <label>Customer</label>

          <select
            value={customerId}
            onChange={(e) =>
              setCustomerId(e.target.value)
            }
            required
          >
            <option value="">
              Select customer
            </option>

            {customers.map((customer) => (
              <option
                key={customer.id}
                value={customer.id}
              >
                {customer.name} —{" "}
                {customer.businessName}
              </option>
            ))}
          </select>

          <div className="challan-items">
            <div className="items-header">
              <h3>Products</h3>

              <button
                type="button"
                className="secondary-button"
                onClick={addItem}
              >
                + Add Product
              </button>
            </div>

            {items.map((item, index) => (
              <div
                className="challan-item"
                key={index}
              >
                <select
                  value={item.productId}
                  onChange={(e) =>
                    updateItem(
                      index,
                      "productId",
                      e.target.value
                    )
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
                      {product.name} — Stock:{" "}
                      {product.currentStock}
                    </option>
                  ))}
                </select>

                <input
                  type="number"
                  min="1"
                  placeholder="Quantity"
                  value={item.quantity}
                  onChange={(e) =>
                    updateItem(
                      index,
                      "quantity",
                      e.target.value
                    )
                  }
                  required
                />

                <button
                  type="button"
                  className="danger-button"
                  onClick={() =>
                    removeItem(index)
                  }
                >
                  Remove
                </button>
              </div>
            ))}
          </div>

          <label>Challan Status</label>

          <select
            value={status}
            onChange={(e) =>
              setStatus(e.target.value)
            }
          >
            <option value="DRAFT">
              Save as Draft
            </option>

            <option value="CONFIRMED">
              Confirm Challan
            </option>
          </select>

          {status === "CONFIRMED" && (
            <div className="warning-box">
              Confirming the challan will
              reduce product stock.
            </div>
          )}

          <button type="submit">
            {status === "CONFIRMED"
              ? "Confirm Challan"
              : "Save Draft"}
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
    </div>
  );
}