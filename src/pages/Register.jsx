import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { registerUser } from "../services/api";

function Register() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    nama: "",
    email: "",
    password: "",
    alamat: "",
    no_hp: "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleRegister = async () => {
    setError("");
    setLoading(true);
    try {
      await registerUser(form);
      navigate("/login");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="grid min-h-screen bg-[#eef3f7] md:grid-cols-2">
      {/* LEFT */}
      <div className="hidden h-screen md:block">
        <img
          src="https://images.unsplash.com/photo-1483695028939-5bb13f8648b0?q=80&w=1200&auto=format&fit=crop"
          className="h-full w-full object-cover"
        />
      </div>

      {/* RIGHT */}
      <div className="flex items-center justify-center px-10">
        <div className="w-full max-w-md">
          <p className="text-sm tracking-[4px] text-[#8b6b5c] uppercase">
            Maison Aiss
          </p>

          <h1 className="mt-4 text-5xl font-semibold leading-tight text-[#5e463d]">
            Create account.
          </h1>

          <p className="mt-4 text-gray-500">
            Join our artisan bakery community.
          </p>

          {error && (
            <p className="mt-4 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-600">
              {error}
            </p>
          )}

          <div className="mt-10 space-y-5">
            <input
              type="text"
              name="nama"
              placeholder="Full name"
              value={form.nama}
              onChange={handleChange}
              className="w-full rounded-2xl border border-gray-300 bg-white px-5 py-4 outline-none"
            />

            <input
              type="email"
              name="email"
              placeholder="Email address"
              value={form.email}
              onChange={handleChange}
              className="w-full rounded-2xl border border-gray-300 bg-white px-5 py-4 outline-none"
            />

            <input
              type="password"
              name="password"
              placeholder="Password"
              value={form.password}
              onChange={handleChange}
              className="w-full rounded-2xl border border-gray-300 bg-white px-5 py-4 outline-none"
            />

            <input
              type="text"
              name="no_hp"
              placeholder="Phone number (+62...)"
              value={form.no_hp}
              onChange={handleChange}
              className="w-full rounded-2xl border border-gray-300 bg-white px-5 py-4 outline-none"
            />

            <textarea
              name="alamat"
              rows={3}
              placeholder="Full address"
              value={form.alamat}
              onChange={handleChange}
              className="w-full rounded-2xl border border-gray-300 bg-white px-5 py-4 outline-none"
            />

            <button
              onClick={handleRegister}
              disabled={loading}
              className="w-full rounded-2xl bg-[#8b6b5c] py-4 text-sm font-medium text-white disabled:opacity-60"
            >
              {loading ? "Creating account..." : "Create Account"}
            </button>

            <p className="text-center text-sm text-gray-500">
              Already have an account?
              <Link to="/login" className="ml-1 text-[#8b6b5c]">
                Sign In
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Register;
