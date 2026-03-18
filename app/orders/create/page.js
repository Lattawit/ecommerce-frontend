"use client";
import { useState } from "react";
import { createOrder } from "../../../lib/api";

export default function CreateOrderPage() {
  const [customerId, setCustomerId] = useState("");
  const [items, setItems] = useState([{ product_id: "", quantity: "" }]);
  const [message, setMessage] = useState("");

  function updateItem(i, key, value) {
    const newItems = [...items];
    newItems[i][key] = value;
    setItems(newItems);
  }

  function addItem() {
    setItems([...items, { product_id: "", quantity: "" }]);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    try {
      const res = await createOrder({
        customer_id: Number(customerId),
        items: items.map(i => ({
          product_id: Number(i.product_id),
          quantity: Number(i.quantity)
        }))
      });
      setMessage(res.message);
    } catch (err) {
      setMessage(err.message);
    }
  }

  return (
    <div>
      <h1 className="text-xl font-bold mb-4">Create Order</h1>

      <form onSubmit={handleSubmit} className="flex flex-col gap-3">
        <input
          placeholder="Customer ID"
          className="border p-2"
          value={customerId}
          onChange={(e) => setCustomerId(e.target.value)}
        />

        {items.map((item, i) => (
          <div key={i} className="flex gap-2">
            <input placeholder="Product ID" className="border p-2" value={item.product_id}
              onChange={(e)=>updateItem(i,"product_id",e.target.value)} />
            <input placeholder="Qty" className="border p-2" value={item.quantity}
              onChange={(e)=>updateItem(i,"quantity",e.target.value)} />
          </div>
        ))}

        <button type="button" onClick={addItem} className="bg-gray-500 p-2">Add Item</button>
        <button className="bg-blue-500 text-white p-2">Create</button>
      </form>

      {message && <p className="mt-4">{message}</p>}
    </div>
  );
}