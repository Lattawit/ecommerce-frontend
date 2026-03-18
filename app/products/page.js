"use client";
import { useEffect, useState } from "react";
import { getProducts, createProduct, deleteProduct } from "../../lib/api";

export default function ProductsPage() {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({ name: "", price: "", stock: "" });

  async function load() {
    const data = await getProducts();
    setProducts(data);
  }

  useEffect(() => {
    load();
  }, []);

  async function handleSubmit(e) {
    e.preventDefault();
    await createProduct({
      ...form,
      price: Number(form.price),
      stock: Number(form.stock),
    });
    setForm({ name: "", price: "", stock: "" });
    load();
  }

  return (
    <div>
      <h1 className="text-xl font-bold mb-4">Products</h1>

      <form onSubmit={handleSubmit} className="flex gap-2 mb-4">
        <input placeholder="Name" className="border p-2" value={form.name} onChange={(e)=>setForm({...form,name:e.target.value})}/>
        <input placeholder="Price" className="border p-2" value={form.price} onChange={(e)=>setForm({...form,price:e.target.value})}/>
        <input placeholder="Stock" className="border p-2" value={form.stock} onChange={(e)=>setForm({...form,stock:e.target.value})}/>
        <button className="bg-blue-500 text-white px-4">Add</button>
      </form>

      <table className="w-full text-white-800">
        <thead>
          <tr>
            <th>ID</th><th>Name</th><th>Price</th><th>Stock</th><th>Action</th>
          </tr>
        </thead>
        <tbody>
          {products.map(p => (
            <tr key={p.id} className="text-center">
              <td>{p.id}</td>
              <td>{p.name}</td>
              <td>{p.price}</td>
              <td>{p.stock}</td>
              <td>
                <button onClick={()=>deleteProduct(p.id).then(load)} className="text-red-500">Delete</button>
              </td>
            </tr>
            ))}
        </tbody>
      </table>
    </div>
  );
}