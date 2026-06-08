import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import CheckoutStep from "../../components/CheckoutStep";
import { useCart } from "../../context/CartContext";
import { checkout } from "../../services/api";
import qrisImage from "../../assets/qrisimage.png";

const SHIPPING_COST = 15000;
const METHODS = [
  {
    id: "transfer_bank",
    label: "Transfer Bank",
    detail: (
      <div className="mt-4 space-y-3">
        <div className="rounded-xl bg-white p-4 border">
          <p className="font-semibold">
            Bank BCA
          </p>

          <p className="text-lg mt-2">
            1234567890
          </p>

          <p className="text-sm text-gray-500">
            a.n Maison Aiss
          </p>
        </div>

        <p className="text-sm text-gray-500">
          Silakan transfer sesuai total pembayaran lalu upload bukti transfer.
        </p>
      </div>
    )
  },

  {
  id: "qris",
  label: "QRIS",
  detail: (
      <div className="mt-4 flex flex-col items-center">
        <p className="mb-3 text-sm text-gray-500">
          Scan QR menggunakan GoPay, OVO, DANA, ShopeePay, dll
        </p>

        <img
          src={qrisImage}
          alt="QRIS"
          className="w-64 rounded-xl border bg-white p-2 shadow-sm"
        />
      </div>
    )
  }
  
];

const fmt = (n) => `Rp ${Number(n).toLocaleString("id-ID")}`;

function Payment() {
  const navigate = useNavigate();
  const { selectedItems, clearCart, totalPrice } = useCart();
  const [method, setMethod] = useState("transfer_bank");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [paymentProof, setPaymentProof] = useState(null);

  const handlePay = async () => {

    if (method !== "cod" && !paymentProof) {
      setError("Upload bukti pembayaran terlebih dahulu");
      return;
    }

    setError("");
    setLoading(true);

    try {

      const items = selectedItems.map((i) => ({
        id_product: i.product.id_product,
        qty: i.qty
      }));

      const data = await checkout(
        items,
        method,
        paymentProof
      );

      clearCart();

      localStorage.setItem(
        "lastOrder",
        JSON.stringify(data)
      );

      navigate(
        "/checkout/confirmation",
        {
          state: data
        }
      );

    } catch (e) {

      setError(e.message);

    } finally {

      setLoading(false);

    }
  };

  const selected = METHODS.find((m) => m.id === method);

  return (
    <div>
      <Navbar />
      <section className="mx-auto max-w-4xl px-8 py-14">
        <CheckoutStep step={2} />
        <div className="mt-8 rounded-[22px] bg-[#f9f6f3] p-8">
          <h1 className="text-3xl font-semibold text-[#5e463d]">Payment Method</h1>
          {error && <p className="mt-4 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-600">{error}</p>}

          <div className="mt-6 space-y-4">
            {METHODS.map((m) => (
              <label key={m.id} onClick={() => setMethod(m.id)}
                className={`flex cursor-pointer items-center gap-4 rounded-2xl border p-5 transition ${method === m.id ? "border-[#8b6b5c] bg-[#f1ebe7]" : "border-gray-200 bg-white"}`}>
                <div className={`h-5 w-5 rounded-full border-2 flex items-center justify-center shrink-0 ${method === m.id ? "border-[#8b6b5c]" : "border-gray-300"}`}>
                  {method === m.id && <div className="h-2.5 w-2.5 rounded-full bg-[#8b6b5c]" />}
                </div>
                <span className="font-medium text-[#5e463d]">{m.label}</span>
              </label>
            ))}
          </div>

          {/* Detail metode yang dipilih */}
          <div className="mt-6 rounded-2xl bg-[#dfeaf1] p-6">
            <p className="text-sm font-semibold text-[#5e463d]">{selected.label}</p>
            {selected.detail}
            {method !== "cod" && (

              <div className="mt-5">

                <label className="block text-sm font-medium mb-2">
                  Upload Bukti Pembayaran
                </label>

                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) =>
                    setPaymentProof(
                      e.target.files[0]
                    )
                  }
                  className="w-full rounded-xl border bg-white p-3"
                />

              </div>

            )}
          </div>

          <div className="mt-6 border-t pt-6">

            <div className="space-y-3 mb-6">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>{fmt(totalPrice)}</span>
              </div>

              <div className="flex justify-between">
                <span>Shipping</span>
                <span>{fmt(15000)}</span>
              </div>

              <div className="flex justify-between text-xl font-semibold">
                <span>Total</span>
                <span>{fmt(totalPrice + 15000)}</span>
              </div>
            </div>

            <div className="flex justify-end">
              <button
                onClick={handlePay}
                disabled={loading}
                className="rounded-full bg-[#8b6b5c] px-10 py-4 text-sm font-medium text-white disabled:opacity-60"
              >
                {loading ? "Processing..." : "Pay Now"}
              </button>
            </div>

          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}

export default Payment;
