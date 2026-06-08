import { useState, useEffect, useRef } from "react";
import AdminSidebar from "../../components/admin/AdminSidebar";
import { getAdminOrders } from "../../services/api";
import { updateOrderStatus } from "../../services/api";
import * as XLSX from "xlsx";

const fmt = (n) => `Rp ${Number(n).toLocaleString("id-ID")}`;

function OrderManagement() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const printRef = useRef();

  useEffect(() => {
    getAdminOrders().then(setOrders).catch(() => {}).finally(() => setLoading(false));
  }, []);

  const handleStatus = async (id,status) => {
    try {
      await updateOrderStatus(id, status);
    setOrders((prev) =>
      prev.map((o) =>
        o.id_order === id ? { ...o, status } : o
      )
    );
    } catch (err) {
      alert(err.message);
    }
  };

  const paid = orders.filter((o) => o.payment).length;
  const pending = orders.length - paid;

  return (
    <div className="flex min-h-screen bg-[#EEF3F7]">
      <AdminSidebar />
      <div className="flex-1 p-10">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-5xl font-semibold text-slate-800">Orders</h1>
            <p className="text-gray-500 mt-2">Manage customer orders</p>
          </div>
          <div className="flex gap-3">
            <button 
              className="rounded-2xl border border-[#8b6b5c] px-5 py-3 text-sm text-[#8b6b5c] hover:bg-[#f9f6f3]">
                Export Excel
            </button>
            <button 
              className="rounded-2xl bg-[#8B6B5C] text-white px-5 py-3 text-sm">
                Export PDF
            </button>
          </div>
        </div>

        <div className="grid grid-cols-4 gap-6 mt-8">
          {[
            { label: "Total Orders", val: orders.length },
            { label: "Pending", val: pending },
            { label: "Paid", val: paid },
            { label: "Revenue", val: fmt(orders.reduce((s, o) => s + Number(o.total_harga), 0)) },
          ].map((s) => (
            <div key={s.label} className="bg-white rounded-[28px] p-6 shadow-sm">
              <p className="text-gray-400 text-sm">{s.label}</p>
              <h2 className="text-3xl font-semibold mt-2">{s.val}</h2>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-[28px] p-8 mt-8 shadow-sm">
          <div ref={printRef}>
            <h2 className="text-xl font-semibold mb-4">Daftar Order — Maison Aiss</h2>
            <table className="w-full text-sm">
              <thead>
                  <tr className="text-left text-gray-500 border-b">
                    <th className="pb-3">Order ID</th>
                    <th>Customer</th>
                    <th>Tanggal</th>
                    <th>Items</th>
                    <th>Total</th>
                    <th>Payment</th>
                    <th>Status Order</th>
                  </tr>
              </thead>

              <tbody>
                  {orders.map((o) => (
                    <tr key={o.id_order}className="border-b">
                      <td className="py-4">#{o.id_order}</td>
                      <td>{o.user?.nama}
                        <br />
                        <span className="text-xs text-gray-400">
                          {o.user?.email}
                        </span>
                      </td>

                      <td>{new Date(o.tanggal_order).toLocaleDateString("id-ID")}</td>
                      <td>{o.order_details?.length || 0} item</td>
                      <td className="font-medium">{fmt(o.total_harga)}</td>
                      <td>{o.payment?.payment_proof ? (
                        <a href={`http://localhost:8080/payments/${o.payment.payment_proof}`}target="_blank"el="noreferrer"
                          className="bg-green-100 text-green-700 px-3 py-2 rounded-xl text-xs">
                            Lihat Bukti
                        </a>
                      ) : (
                        <span className="bg-red-100 text-red-700 px-3 py-2 rounded-xl text-xs">
                            Belum Upload
                        </span>
                      )}
                      </td>

                      <td>
                        <select value={o.status} onChange={(e)=>handleStatus(o.id_order, e.target.value)}>
                          <option value="pending_payment">Menunggu Pembayaran</option>
                          <option value="waiting_verification">Menunggu Verifikasi</option>
                          <option value="processing">Diproses</option>
                          <option value="shipping">Dikirim</option>
                          <option value="completed">Selesai</option>
                          <option value="cancelled">Dibatalkan</option>
                        </select>
                      </td>
                    </tr>
                  ))}

                  {!loading && orders.length === 0 && (
                    <tr>
                      <td colSpan={7} className=" py-10 text-center text-gray-400">Belum ada order</td>
                    </tr>
                  )}
                  {loading && (
                    <tr>
                      <td colSpan={7} className=" py-10 text-center text-gray-400">Loading...</td>
                    </tr>
                  )}
                </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

export default OrderManagement;