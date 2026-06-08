import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useAuth } from "../context/AuthContext";
import { logout, updateProfile } from "../services/api";
 
function Profile() {
  const { user, saveUser, clearUser } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ nama: user?.nama || "", alamat: user?.alamat || "", no_hp: user?.no_hp || "" });
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState("");
  const [error, setError] = useState("");
 
  const handleSave = async () => {
    setSaving(true); setMsg(""); setError("");
    try {
      const data = await updateProfile(form);
      saveUser(data.user, localStorage.getItem("role"), localStorage.getItem("token"));
      setMsg("Profil berhasil diupdate ✓");
    } catch (e) { setError(e.message); }
    finally { setSaving(false); }
  };
 
  const handleLogout = async () => {
    await logout();
    clearUser();
    navigate("/login");
  };
 
  return (
    <div>
      <Navbar />
      <section className="mx-auto max-w-5xl px-8 py-14">
        <div className="rounded[24px] bg-[#f9f6f3] p-10">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-5">
              <div className="flex h-20 w-20 items-center justify-center rounded-full bg-[#8b6b5c] text-2xl font-semibold text-white">
                {user?.nama?.[0]?.toUpperCase() || "U"}
              </div>
              <div>
                <h1 className="text-3xl font-semibold text-[#5e463d]">{user?.nama || "User"}</h1>
                <p className="mt-2 text-gray-500">{user?.email || ""}</p>
              </div>
            </div>
            <button onClick={handleLogout}
              className="rounded-full border border-red-300 px-6 py-3 text-sm font-medium text-red-500 hover:bg-red-50">
              Logout
            </button>
          </div>
 
          <div className="mt-12 grid gap-8 md:grid-cols-2">
            <div>
              <label className="mb-3 block text-sm font-medium">Full Name</label>
              <input value={form.nama} onChange={(e) => setForm({ ...form, nama: e.target.value })}
                className="w-full rounded-xl border border-gray-300 bg-white px-5 py-4 outline-none" />
            </div>
            <div>
              <label className="mb-3 block text-sm font-medium">Email Address</label>
              <input value={user?.email || ""} readOnly
                className="w-full rounded-xl border border-gray-200 bg-gray-50 px-5 py-4 outline-none text-gray-400" />
            </div>
            <div>
              <label className="mb-3 block text-sm font-medium">Phone Number</label>
              <input value={form.no_hp} onChange={(e) => setForm({ ...form, no_hp: e.target.value })}
                className="w-full rounded-xl border border-gray-300 bg-white px-5 py-4 outline-none" />
            </div>
            <div>
              <label className="mb-3 block text-sm font-medium">Address</label>
              <input value={form.alamat} onChange={(e) => setForm({ ...form, alamat: e.target.value })}
                className="w-full rounded-xl border border-gray-300 bg-white px-5 py-4 outline-none" />
            </div>
          </div>
 
          {msg && <p className="mt-4 text-sm text-green-600">{msg}</p>}
          {error && <p className="mt-4 text-sm text-red-600">{error}</p>}
 
          <button onClick={handleSave} disabled={saving}
            className="mt-8 rounded-full bg-[#8b6b5c] px-10 py-4 text-sm font-medium text-white disabled:opacity-60">
            {saving ? "Saving..." : "Save Changes"}
          </button>
        </div>
      </section>
      <Footer />
    </div>
  );
}
 
export default Profile;

