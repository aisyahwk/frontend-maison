import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { loginUser, loginAdmin } from "../services/api";
import { useAuth } from "../context/AuthContext";

function Login() {
  const navigate = useNavigate();
  const { saveUser } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

    const handleLogin = async () => {
    setError("");
    setLoading(true);
    try {
      const data = await loginUser(email, password);
      saveUser(data.user, "user", data.token);
      navigate("/home");
    } catch (err) {
      // 🌟 PERBAIKAN: Ambil pesan error asli dari backend Laravel
      setError(err.message || "Terjadi kesalahan pada server");
    } finally {
      setLoading(false);
    }
  };

  const handleAdminLogin = async () => {
    setError("");
    setLoading(true);
    try {
      const data = await loginAdmin(email, password);
      saveUser(data.admin, "admin", data.token);
      navigate("/admin/dashboard");
    } catch (err) {
      // 🌟 PERBAIKAN: Ambil pesan error asli dari backend Laravel
      setError(err.message || "Terjadi kesalahan pada server");
    } finally {
      setLoading(false);
    }
  };


  return (
    <div className="grid min-h-screen bg-[#eef3f7] md:grid-cols-2">
      {/* LEFT */}
      <div className="hidden h-screen md:block">
        <img
          src="https://images.unsplash.com/photo-1509440159596-0249088772ff?q=80&w=1400&auto=format&fit=crop"
          className="h-full w-full object-cover"
        />
      </div>

      {/* RIGHT */}
      <div className="flex items-center justify-center px-10">
        <div className="w-full max-w-md">
          <p className="text-sm uppercase tracking-[4px] text-[#8b6b5c]">
            Maison Aiss
          </p>

          <h1 className="mt-4 text-5xl font-semibold leading-tight text-[#5e463d]">
            Welcome back.
          </h1>

          <p className="mt-4 text-gray-500">
            Sign in to continue your artisan bakery experience.
          </p>

          {error && (
            <p className="mt-4 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-600">
              {error}
            </p>
          )}

          <div className="mt-10 space-y-5">
            <input
              type="email"
              placeholder="Email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-2xl border border-gray-300 bg-white px-5 py-4 outline-none"
            />

            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-2xl border border-gray-300 bg-white px-5 py-4 outline-none"
            />

            <button
              onClick={handleLogin}
              disabled={loading}
              className="w-full rounded-2xl bg-[#8b6b5c] py-4 text-sm font-medium text-white disabled:opacity-60"
            >
              {loading ? "Signing in..." : "Sign In"}
            </button>

            <button
              onClick={handleAdminLogin}
              disabled={loading}
              className="w-full rounded-2xl border border-gray-300 bg-white py-4 text-sm font-medium text-[#5e463d] disabled:opacity-60"
            >
              Login as Admin
            </button>

            <p className="text-center text-sm text-gray-500">
              Don't have an account?
              <Link to="/register" className="ml-1 text-[#8b6b5c]">
                Sign Up
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;
