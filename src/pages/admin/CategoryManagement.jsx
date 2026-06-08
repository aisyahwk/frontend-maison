import { useState, useEffect } from "react";
import AdminSidebar from "../../components/admin/AdminSidebar";
import { getCategories, addCategory, updateCategory, deleteCategory } from "../../services/api";

function CategoryManagement() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editItem, setEditItem] = useState(null);
  const [name, setName] = useState("");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const fetchCats = () => {
    setLoading(true);
    getCategories().then(setCategories).catch((e) => setError(e.message)).finally(() => setLoading(false));
  };

  useEffect(() => { fetchCats(); }, []);

  const openAdd = () => { setEditItem(null); setName(""); setError(""); setShowModal(true); };
  const openEdit = (c) => { setEditItem(c); setName(c.name_category); setError(""); setShowModal(true); };

  const handleSave = async () => {
    if (!name.trim()) { setError("Nama tidak boleh kosong"); return; }
    setSaving(true); setError("");
    try {
      if (editItem) await updateCategory(editItem.id_category, name);
      else await addCategory(name);
        setShowModal(false);
        fetchCats();
    } catch (e) { setError(e.message); }
    finally { setSaving(false); }
  };

  const handleDelete = async (id) => {
    if (
      !confirm("Yakin hapus kategori ini?")
    ) return;
    try { 
      await deleteCategory(id); fetchCats(); 
    } catch (e) { alert(e.message); }
  };

  return (
    <div className="flex min-h-screen bg-[#EEF3F7]">
      <AdminSidebar />

      <div className="flex-1 p-10">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-5xl font-semibold text-slate-800">Categories</h1>
            <p className="text-gray-500 mt-2">Manage your bakery categories</p>
          </div>
          <button onClick={openAdd} className="bg-[#8B6B5C] text-white px-6 py-4 rounded-2xl">+ Add Category</button>
        </div>

        {error && !showModal && <p className="mt-4 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-600">{error}</p>}
        {loading ? <p className="mt-10 text-gray-400">Loading...</p> : (
          <div className="grid grid-cols-4 gap-6 mt-8">
            {categories.map((cat, idx) => (
              <div key={cat.id_category} className="bg-white rounded-[28px] p-6 shadow-sm">
                <h3 className="mt-4 text-xl font-semibold text-[#5e463d]">{cat.name_category}</h3>
                <p className="text-sm text-gray-400">{cat.products_count ?? 0} produk</p>
                <div className="mt-4 flex gap-2">
                  <button onClick={() => openEdit(cat)} className="flex-1 rounded-xl border py-2 text-sm text-gray-600 hover:bg-gray-50">Edit</button>
                  <button onClick={() => handleDelete(cat.id_category)} className="flex-1 rounded-xl border border-red-200 py-2 text-sm text-red-500 hover:bg-red-50">Hapus</button>
                </div>
              </div>
            ))}
            {categories.length === 0 && <p className="col-span-4 text-center py-10 text-gray-400">Belum ada kategori</p>}
          </div>
        )}
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white rounded[24px] p-8 w-full max-w-sm shadow-xl space-y-4">
            <h2 className="text-2xl font-semibold text-[#5e463d]">{editItem ? "Edit Kategori" : "Tambah Kategori"}</h2>
              {error && <p className="rounded-xl bg-red-50 px-4 py-2 text-sm text-red-600">{error}</p>}
            <input placeholder="Nama kategori" value={name} onChange={(e) => setName(e.target.value)}
              className="w-full border rounded-xl px-4 py-3 outline-none" />
            <div className="flex gap-4">
              <button onClick={handleSave} disabled={saving}
                className="flex-1 bg-[#8b6b5c] text-white rounded-xl py-3 text-sm font-medium disabled:opacity-60">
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

export default CategoryManagement;