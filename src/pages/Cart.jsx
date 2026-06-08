import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { FaTrash } from "react-icons/fa";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
 
const fmt = (n) => `Rp ${Number(n).toLocaleString("id-ID")}`;
 
function Cart() {
  const { cart, removeFromCart, updateQty, toggleSelect, selectAll, selectedItems, totalPrice } = useCart();
  const allSelected = cart.length > 0 && cart.every((i) => i.selected);
 
  return (
    <div>
      <Navbar />
      <section className="mx-auto max-w-7xl px-8 py-14">
        <h1 className="mt-5 text-5xl font-semibold text-[#5e463d]">Your Basket</h1>
 
        {cart.length === 0 ? (
          <div className="mt-16 text-center text-gray-500">
            <p className="text-xl">Your basket is empty.</p>
            <Link to="/products" className="mt-4 inline-block text-[#8b6b5c] underline">Browse products</Link>
          </div>
        ) : (
          <>
            <div className="mt-8 flex items-center gap-3">
              <input type="checkbox" checked={allSelected} onChange={(e) => selectAll(e.target.checked)} className="w-4 h-4 cursor-pointer" />
              <span className="text-sm text-gray-500">Select all ({cart.length} items)</span>
            </div>
 
            <div className="mt-4 space-y-5">
              {cart.map(({ product, qty, selected }) => (
                <div key={product.id_product}
                  className={`flex items-center gap-4 rounded-[22px] p-5 transition ${selected ? "bg-[#ede8e4]" : "bg-[#f9f6f3]"}`}>
                  <input type="checkbox" checked={!!selected} onChange={() => toggleSelect(product.id_product)} className="w-4 h-4 cursor-pointer shrink-0" />
                  <img src={product.picture ? `http://localhost:8080/uploads/${product.picture}` : "https://images.unsplash.com/photo-1509440159596-0249088772ff?q=80&w=400"}
                    className="h-20 w-20 rounded-xl object-cover shrink-0" />
                  <div className="flex-1">
                    <h2 className="text-xl font-semibold text-[#5e463d]">{product.name}</h2>
                    <p className="text-sm text-gray-500">{fmt(product.price)} / item</p>
                    <div className="mt-3 flex items-center rounded-xl border border-gray-300 w-fit">
                      <button className="px-4 py-2" onClick={() => updateQty(product.id_product, qty - 1)}>-</button>
                      <span className="px-4">{qty}</span>
                      <button className="px-4 py-2" onClick={() => updateQty(product.id_product, qty + 1)}>+</button>
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <button onClick={() => removeFromCart(product.id_product)}>
                      <FaTrash className="text-gray-400 hover:text-red-500" />
                    </button>
                    <p className="mt-10 font-semibold text-[#7d5c50]">{fmt(product.price * qty)}</p>
                  </div>
                </div>
              ))}
            </div>
 
            <div className="mt-8 flex items-center justify-between rounded-[22px] bg-[#dfeaf1] px-8 py-6">
              <div>
                <p className="text-sm text-gray-500">{selectedItems.length} item dipilih</p>
                <p className="text-2xl font-semibold text-[#5e463d]">Total: {fmt(totalPrice)}</p>
              </div>
              {selectedItems.length > 0 ? (
                <Link to="/checkout/delivery">
                  <button className="rounded-full bg-[#8b6b5c] px-8 py-4 text-sm font-medium text-white">
                    Checkout ({selectedItems.length} item)
                  </button>
                </Link>
              ) : (
                <button disabled className="rounded-full bg-gray-300 px-8 py-4 text-sm font-medium text-white cursor-not-allowed">
                  Pilih item dulu
                </button>
              )}
            </div>
          </>
        )}
      </section>
      <Footer />
    </div>
  );
}
 
export default Cart;