"use client";
import { useEffect, useState } from "react";
import { getOrders, deleteOrder } from "../../lib/api";

export default function OrdersPage() {
  const [orders, setOrders] = useState([]);

  async function load() {
    const data = await getOrders();
    setOrders(data);
  }

  useEffect(() => { load(); }, []);

  return (
    <div>
      <h1 className="text-xl font-bold mb-4">Orders</h1>

      <table className="w-full text-white-800">
        <thead>
          <tr>
            <th>ID</th><th>Customer</th><th>Total</th><th>Status</th><th>Action</th>
          </tr>
        </thead>
        <tbody>
          {orders.map(o => (
            <tr key={o.id} className="text-center">
                <td>{o.id}</td>
              <td>{o.customer_id}</td>
              <td>{o.total}</td>
              <td>{o.status}</td>
              <td>
                <button onClick={()=>deleteOrder(o.id).then(load)} className="text-red-500">Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}