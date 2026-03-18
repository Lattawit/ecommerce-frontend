const BASE_URL = "https://ecommerce-api-dusky-sigma.vercel.app/api";

export async function fetchAPI(endpoint, options = {}) {
  try {
    const res = await fetch(`${BASE_URL}${endpoint}`, {
      headers: { "Content-Type": "application/json" },
      ...options,
    });

    const data = await res.json();

    if (!res.ok) {
      throw new Error(data.error || "Something went wrong");
    }

    return data;
  } catch (err) {
    throw err;
  }
}

// Customers
export const getCustomers = () => fetchAPI("/customers");
export const createCustomer = (body) =>
  fetchAPI("/customers", {
    method: "POST",
    body: JSON.stringify(body),
  });
export const deleteCustomer = (id) =>
  fetchAPI(`/customers/${id}`, { method: "DELETE" });

// Products
export const getProducts = () => fetchAPI("/products");
export const createProduct = (body) =>
  fetchAPI("/products", {
    method: "POST",
    body: JSON.stringify(body),
  });
export const deleteProduct = (id) =>
  fetchAPI(`/products/${id}`, { method: "DELETE" });

// Orders
export const getOrders = () => fetchAPI("/orders");
export const createOrder = (body) =>
  fetchAPI("/orders", {
    method: "POST",
    body: JSON.stringify(body),
  });
export const deleteOrder = (id) =>
  fetchAPI(`/orders/${id}`, { method: "DELETE" });
