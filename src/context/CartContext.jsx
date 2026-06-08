import { createContext, useContext, useState, useCallback } from "react";
 
const CartContext = createContext(null);
 
export function CartProvider({ children }) {
  const [cart, setCart] = useState([]);
  const [toast, setToast] = useState("");
 
  const showToast = useCallback((msg) => {
    setToast(msg);
    setTimeout(() => setToast(""), 2500);
  }, []);
 
  const addToCart = (product, qty = 1) => {
    setCart((prev) => {
      const ex = prev.find((i) => i.product.id_product === product.id_product);
      if (ex) return prev.map((i) => i.product.id_product === product.id_product ? { ...i, qty: i.qty + qty } : i);
      return [...prev, { product, qty, selected: false }];
    });
  };
 
  const removeFromCart = (id) => setCart((prev) => prev.filter((i) => i.product.id_product !== id));
 
  const updateQty = (id, qty) => {
    if (qty <= 0) { removeFromCart(id); return; }
    setCart((prev) => prev.map((i) => i.product.id_product === id ? { ...i, qty } : i));
  };
 
  const toggleSelect = (id) =>
    setCart((prev) => prev.map((i) => i.product.id_product === id ? { ...i, selected: !i.selected } : i));
 
  const selectAll = (val) => setCart((prev) => prev.map((i) => ({ ...i, selected: val })));
 
  const clearCart = () => setCart([]);
 
  const selectedItems = cart.filter((i) => i.selected);
  const totalItems = cart.reduce((s, i) => s + i.qty, 0);
  const totalPrice = selectedItems.reduce((s, i) => s + i.product.price * i.qty, 0);
 
  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, updateQty, toggleSelect, selectAll, clearCart, selectedItems, totalItems, totalPrice, toast, showToast }}>
      {children}
      {toast && (
        <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 rounded-2xl bg-[#5e463d] px-6 py-4 text-white shadow-xl text-sm font-medium">
          {toast}
        </div>
      )}
    </CartContext.Provider>
  );
}
 
export const useCart = () => useContext(CartContext);
 