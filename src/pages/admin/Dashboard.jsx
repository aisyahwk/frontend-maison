import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import AdminSidebar from "../../components/admin/AdminSidebar";
import StatCard from "../../components/admin/StatCard";
import { getDashboardStats, getAdminOrders, logout } from "../../services/api";
import { useAuth } from "../../context/AuthContext";

const fmt = (n) => `Rp ${Number(n).toLocaleString("id-ID")}`;

function Dashboard() {
  const { user, clearUser } = useAuth();
  const navigate = useNavigate();
  const [stats, setStats] = useState(null);
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    getDashboardStats().then(setStats).catch(() => {});
    getAdminOrders().then((d) => setOrders((d || []).slice(0, 5))).catch(() => {});
  }, []);

  const handleLogout = async () => {
    await logout();
    clearUser();
    navigate("/login");
  };

  return (
    <div className="flex min-h-screen bg-[#EEF3F7]">
      <AdminSidebar />
      <div className="flex-1 p-10">
        <div className="flex justify-between items-start mb-10">
          <div>
            <h1 className="text-5xl font-semibold text-slate-800">Hello, Admin</h1>
            <p className="text-gray-500 mt-3 text-lg">Here's an overview of today's bakery operations.</p>
          </div>
          <button onClick={handleLogout}
            className="rounded-full border border-red-300 px-5 py-2 text-sm text-red-500 hover:bg-red-50">
            Logout
          </button>
        </div>

        <div className="grid grid-cols-4 gap-6">
          <StatCard title="Total Revenue" value={stats ? fmt(stats.total_revenue) : "—"} change="" />
          <StatCard title="Orders" value={stats?.total_orders ?? "—"} change="" />
          <StatCard title="Customers" value={stats?.total_users ?? "—"} change="" />
          <StatCard title="Products" value={stats?.total_products ?? "—"}  change="" />
        </div>

        <div className="bg-white rounded-[28px] p-8 mt-8 shadow-sm">
          <h2 className="text-2xl font-semibold mb-6">Recent Orders</h2>
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-gray-500 border-b">
                <th className="pb-3">Order ID</th><th>Customer</th><th>Date</th><th>Total</th><th>Payment</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((o) => (
                <tr key={o.id_order} className="border-b">
                  <td className="py-4">#{o.id_order}</td>
                  <td>{o.user?.nama}</td>
                  <td>{new Date(o.tanggal_order).toLocaleDateString("id-ID")}</td>
                  <td>{fmt(o.total_harga)}</td>
                  <td><span className="rounded-full bg-green-100 text-green-700 px-3 py-1 text-xs">{o.payment?.method || "—"}</span></td>
                </tr>
              ))}
              {orders.length === 0 && <tr><td colSpan={5} className="py-8 text-center text-gray-400">Belum ada order</td></tr>}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;