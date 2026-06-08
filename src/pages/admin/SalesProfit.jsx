import AdminSidebar from "../../components/admin/AdminSidebar";
import { useEffect, useState } from "react";
import { getSalesAnalytics } from "../../services/api";

function SalesProfit() {
  const [salesData, setSalesData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getSalesAnalytics()
      .then((data) => {setSalesData(data);})
      .catch((err) => {console.error(err);})
      .finally(() => {setLoading(false);});
  }, []);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">Loading...</div>
    );
  }

  return (
    <div className="flex min-h-screen bg-[#EEF3F7]">
      <AdminSidebar />
      <div className="flex-1 p-10">
        <div>
          <h1 className="text-5xl font-semibold text-slate-800">Sales & Profit Analysis</h1>
          <p className="mt-2 text-gray-500">Revenue and profitability overview</p>
        </div>

        <div className="mt-8 grid grid-cols-3 gap-6">
          <div className="rounded-[28px] bg-white p-7 shadow-sm">
            <p className="text-gray-400">Total Revenue</p>
            <h2 className="mt-3 text-4xl font-semibold">
              Rp{" "}{Number(salesData?.revenue || 0).toLocaleString("id-ID")}
            </h2>
            <p className="mt-3 text-green-600">Revenue</p>
          </div>

          <div className="rounded-[28px] bg-white p-7 shadow-sm">
            <p className="text-gray-400">Total Profit</p>
            <h2 className="mt-3 text-4xl font-semibold">
              Rp{" "}{Number(salesData?.profit || 0).toLocaleString("id-ID")}
            </h2>
            <p className="mt-3 text-green-600">Profit</p>
          </div>

          <div className="rounded-[28px] bg-white p-7 shadow-sm">
            <p className="text-gray-400">Total Expenses</p>
            <h2 className="mt-3 text-4xl font-semibold">
              Rp{" "}{Number(salesData?.expenses || 0).toLocaleString("id-ID")}
            </h2>
            <p className="mt-3 text-red-500">Expenses</p>
          </div>
        </div>

        <div className="mt-8 rounded-[28px] bg-white p-8 shadow-sm">
          <h2 className="text-2xl font-semibold">Monthly Revenue Analytics</h2>
          <p className="text-gray-500">January - December</p>
          <div className="mt-8 flex h[350px] items-center justify-center rounded-3xl bg-[#EEF3F7] text-gray-400">
            Revenue Chart Here
          </div>
        </div>

        <div className="mt-8 rounded-[28px] bg-white p-8 shadow-sm">
          <div className="mb-6 flex items-center justify-between">
            <h2 className="text-2xl font-semibold">Sales Records</h2>
            <button className="rounded-xl bg-[#8B6B5C] px-5 py-3 text-white">Export PDF</button>
          </div>

          <table className="w-full">
            <thead>
              <tr className="text-left text-gray-500">
                <th>Order ID</th>
                <th>Product</th>
                <th>Date</th>
                <th>Qty</th>
                <th>Customer</th>
                <th>Revenue</th>
                <th>Profit</th>
              </tr>
            </thead>

            <tbody>
              {salesData?.sales?.length > 0 ? (
                salesData.sales.map((sale) => (
                  <tr key={sale.id_order_detail}className="border-t">
                    <td className="py-5">#{sale.id_order}</td>
                    <td>{sale.product?.name}</td>
                    <td>{new Date(sale.created_at).toLocaleDateString("id-ID")}</td>
                    <td>{sale.quantity}</td>
                    <td>{sale.order?.user?.name}</td>
                    <td>Rp{" "}{Number(sale.subtotal).toLocaleString("id-ID")}</td>
                    <td className="text-green-600">Rp{" "}{Math.floor(sale.subtotal * 0.35).toLocaleString("id-ID")}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="7" className="py-10 text-center text-gray-400">
                    No sales data available
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default SalesProfit;