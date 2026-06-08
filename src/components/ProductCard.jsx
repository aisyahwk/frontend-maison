import { FaShoppingBag } from "react-icons/fa";
import { useCart } from "../context/CartContext";
import { Link } from "react-router-dom";
 
function ProductCard({ product }) {
  const { addToCart, showToast } = useCart();
 
  const handleAdd = () => {
    const raw = product._raw || { id_product: product.id, name: product.name, price: 0, picture: null };
    addToCart(raw, 1);
    showToast(`${product.name} ditambahkan ke keranjang!`);
  };
 
  return (
    <div className="overflow-hidden rounded-[18px] bg-[#f9f6f3] shadow-sm">
      <Link to={`/products/${product.id}`}>
        <img src={product.image} className="h-[220px] w-full object-cover" />
      </Link>

      <div className="p-5">
        <div className="flex items-start justify-between gap-2">
          <Link to={`/products/${product.id}`}>
            <h1 className="text-xl font-semibold leading-tight text-[#5e463d] hover:underline">{product.name}</h1>
          </Link>
          <h2 className="shrink-0 text-lg font-semibold text-[#7d5c50]">{product.price}</h2>
        </div>

        <p className="mt-3 text-sm leading-relaxed text-gray-500 line-clamp-2">
          {product._raw?.description || "Fresh handmade bakery crafted daily."}
        </p>

        <button onClick={handleAdd}className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-[#7d5c50] py-3 text-sm font-medium text-white hover:bg-[#6c4f45]">
          <FaShoppingBag /> Add to Cart
        </button>
      </div>
    </div>
  );
}
 
export default ProductCard;
 