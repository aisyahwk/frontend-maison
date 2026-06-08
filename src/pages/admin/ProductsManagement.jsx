import { useState, useEffect, useRef } from "react";
import AdminSidebar from "../../components/admin/AdminSidebar";
import { getProducts, getCategories, addProduct, updateProduct, deleteProduct } from "../../services/api";

const emptyForm = { id_category: "", name: "", price: "", stock: "", description: "" };

function ProductManagement() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [editItem, setEditItem] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [imageFile, setImageFile] = useState(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const fileRef = useRef();

  const fetchAll = () => {
    setLoading(true);
    Promise.all([getProducts(), getCategories()])
      .then(([p, c]) => { setProducts(p || []); setCategories(c || []); })
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  };

  useEffect(() => { fetchAll(); }, []);

  const openAdd = () => { setEditItem(null); setForm(emptyForm); setImageFile(null); setError(""); setShowModal(true); };
  const openEdit = (p) => {
    setEditItem(p);
    setForm({ id_category: p.id_category, name: p.name, price: p.price, stock: p.stock, description: p.description });
    setImageFile(null); setError(""); setShowModal(true);
  };

  const handleSave = async () => {
    setSaving(true); setError("");
    try {
      const fd = new FormData();
      Object.entries(form).forEach(([k, v]) => fd.append(k, v));
      if (imageFile) fd.append("picture", imageFile);
      if (editItem) await updateProduct(editItem.id_product, fd);
      else await addProduct(fd);
      setShowModal(false);
      fetchAll();
    } catch (e) { setError(e.message); }
    finally { setSaving(false); }
  };

  const handleDelete = async (id) => {
    if (!confirm("Yakin hapus produk ini?")) return;
    try { await deleteProduct(id); fetchAll(); }
    catch (e) { alert(e.message); }
  };

  const filtered = products.filter((p) => p.name?.toLowerCase().includes(search.toLowerCase()));
  const fmt = (n) => `Rp ${Number(n).toLocaleString("id-ID")}`;

  return (
    <div className="flex min-h-screen bg-[#EEF3F7]">
      <AdminSidebar />
      <div className="flex-1 p-10">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-5xl font-semibold text-slate-800">Products & Pastries</h1>
            <p className="text-gray-500 mt-2">Manage your bakery collection</p>
          </div>
          <button onClick={openAdd} className="bg-[#8B6B5C] text-white px-6 py-4 rounded-2xl">+ Add New Product</button>
        </div>

        <div className="grid grid-cols-3 gap-6 mt-8">
          <div className="bg-white rounded-[28px] p-6 shadow-sm"><p className="text-gray-400">Total Products</p><h2 className="text-4xl font-semibold mt-3">{products.length}</h2></div>
          <div className="bg-white rounded-[28px] p-6 shadow-sm"><p className="text-gray-400">Total Stock</p><h2 className="text-4xl font-semibold mt-3">{products.reduce((s, p) => s + Number(p.stock), 0)}</h2></div>
          <div className="bg-white rounded-[28px] p-6 shadow-sm"><p className="text-gray-400">Categories</p><h2 className="text-4xl font-semibold mt-3">{categories.length}</h2></div>
        </div>

        {error && !showModal && <p className="mt-4 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-600">{error}</p>}

        <div className="bg-white rounded-[28px] p-8 mt-8 shadow-sm">
          <input placeholder="Search product..." value={search} onChange={(e) => setSearch(e.target.value)}
            className="w[350px] border rounded-2xl px-5 py-3 outline-none mb-6" />

          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-gray-500 border-b">
                <th className="pb-3">Product</th><th>Category</th><th>Stock</th><th>Price</th><th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {filtered.map((item) => (
                <tr key={item.id_product} className="border-b">
                  <td className="py-4">
                    <div className="flex items-center gap-4">
                      <img src={item.picture ? `http://localhost:8080/uploads/${item.picture}` : "https://images.unsplash.com/photo-1509440159596-0249088772ff?q=80&w=200"}
                        className="w-12 h-12 rounded-xl object-cover" />
                      <span>{item.name}</span>
                    </div>
                  </td>
                  <td>{item.category?.name_category || "—"}</td>
                  <td>{item.stock}</td>
                  <td>{fmt(item.price)}</td>
                  <td>
                    <div className="flex gap-2">
                      <button onClick={() => openEdit(item)} className="rounded-lg border px-3 py-1 text-xs hover:bg-gray-50">Edit</button>
                      <button onClick={() => handleDelete(item.id_product)} className="rounded-lg border border-red-200 px-3 py-1 text-xs text-red-500 hover:bg-red-50">Hapus</button>
                    </div>
                  </td>
                </tr>
              ))}
              {loading && <tr><td colSpan={5} className="py-8 text-center text-gray-400">Loading...</td></tr>}
            </tbody>
          </table>
        </div>
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white rounded[24px] p-8 w-full max-w-md shadow-xl space-y-4 max-h-screen overflow-y-auto">
            <h2 className="text-2xl font-semibold text-[#5e463d]">{editItem ? "Edit Product" : "Add Product"}</h2>
            {error && <p className="rounded-xl bg-red-50 px-4 py-2 text-sm text-red-600">{error}</p>}
            
            <select value={form.id_category} onChange={(e) => setForm({ ...form, id_category: e.target.value })}
              className="w-full border rounded-xl px-4 py-3 outline-none">
              <option value="">Pilih Kategori</option>
              {categories.map((c) => <option key={c.id_category} value={c.id_category}>{c.name_category}</option>)}
            </select>

            <input placeholder="Product Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}className="w-full border rounded-xl px-4 py-3 outline-none" />
            <input placeholder="Price (Rp)" type="number" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })}className="w-full border rounded-xl px-4 py-3 outline-none" />
            <input placeholder="Stock" type="number" value={form.stock} onChange={(e) => setForm({ ...form, stock: e.target.value })}className="w-full border rounded-xl px-4 py-3 outline-none" />
            <textarea placeholder="Description" rows={3} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })}className="w-full border rounded-xl px-4 py-3 outline-none" />
            <div>
              <label className="text-sm text-gray-500">{editItem ? "Ganti gambar (opsional)" : "Product Image *"}</label>
              <input ref={fileRef} type="file" accept="image/*" onChange={(e) => setImageFile(e.target.files[0])} className="mt-2 w-full text-sm" />
            </div>

            <div className="flex gap-4">
              <button onClick={handleSave} disabled={saving} className="flex-1 bg-[#8b6b5c] text-white rounded-xl py-3 text-sm font-medium disabled:opacity-60">
                {saving ? "Saving..." : "Simpan"}
              </button>
              <button onClick={() => setShowModal(false)} className="flex-1 border rounded-xl py-3 text-sm">Batal</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default ProductManagement;