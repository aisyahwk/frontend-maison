import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import CheckoutStep from "../../components/CheckoutStep";
import { Link } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import { useAuth } from "../../context/AuthContext";
 
const fmt = (n) => `Rp ${Number(n).toLocaleString("id-ID")}`;
 
function Delivery() {
  const { selectedItems, totalPrice } = useCart();
  const { user } = useAuth();
 
  return (
    <div>
      <Navbar />
      <section className="mx-auto max-w-7xl px-8 py-14">
        <CheckoutStep step={1} />
        <div className="grid gap-8 md:grid-cols-[1fr_320px]">
          <div className="space-y-8">
            <div className="rounded-[22px] bg-[#f9f6f3] p-8">
              <h1 className="text-3xl font-semibold text-[#5e463d]">Order Summary</h1>
              {selectedItems.map(({ product, qty }) => (
                <div key={product.id_product} className="mt-6 flex items-center gap-5 rounded-2xl bg-white p-4 shadow-sm">
                  <img src={product.picture ? `http://localhost:8080/uploads/${product.picture}` : "https://images.unsplash.com/photo-1578985545062-69928b1d9587?q=80&w=400"}
                    className="h-[80px] w-[80px] rounded-xl object-cover" />
                  <div className="flex-1">
                    <h2 className="text-lg font-semibold">{product.name}</h2>
                    <p className="mt-1 text-sm text-gray-500">{fmt(product.price)} / item</p>
                  </div>
                  <h2 className="font-semibold">Qty: {qty}</h2>
                </div>
              ))}
              {selectedItems.length === 0 && <p className="mt-4 text-sm text-gray-400">Tidak ada item dipilih.</p>}
            </div>
 
            <div className="rounded-[22px] bg-[#f9f6f3] p-8">
              <h1 className="text-3xl font-semibold text-[#5e463d]">Delivery Address</h1>
              <div className="mt-8 rounded-[18px] border border-[#8b6b5c] bg-[#dfeaf1] p-5">
                <h2 className="font-semibold">{user?.nama || "—"}</h2>
                <p className="mt-2 text-sm text-gray-600">{user?.alamat || "No address saved"}<br />{user?.no_hp || ""}</p>
              </div>
            </div>
          </div>
 
          <div className="rounded-[22px] bg-[#dfeaf1] p-8">
            <h1 className="text-2xl font-semibold text-[#5e463d]">Payment Details</h1>
            <div className="mt-8 space-y-4 text-sm">
              <div className="flex justify-between"><span>Subtotal</span><span>{fmt(totalPrice)}</span></div>
              <div className="flex justify-between"><span>Shipping</span><span>Rp 15.000</span></div>
            </div>
            <div className="mt-8 flex justify-between border-t pt-5">
              <span className="text-xl font-semibold">Total</span>
              <span className="text-3xl font-semibold text-[#7d5c50]">{fmt(totalPrice + 15000)}</span>
            </div>
            <Link to="/checkout/payment">
              <button className="mt-10 w-full rounded-full bg-[#8b6b5c] py-4 text-sm font-medium text-white">Continue to Payment</button>
            </Link>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}
 
export default Delivery;
 