import { Link } from "react-router-dom";
import { FaShoppingCart, FaUser } from "react-icons/fa";
import { IoReceipt } from "react-icons/io5";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";

function Navbar() {
  const { totalItems } = useCart();
  const { user } = useAuth();

  return (
    <nav className="border-b border-gray-200 bg-[#eef3f7]">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-8 py-5">
        <Link to="/home">
          <h1 className="text-2xl font-semibold tracking-tight text-[#6d4f43]">Maison Aiss</h1>
        </Link>

        <div className="flex items-center gap-10">
          <Link to="/home" className="text-sm font-medium text-[#6d4f43]"> Home</Link>
          <Link to="/products" className="text-sm text-gray-500 hover:text-[#6d4f43]">Categories</Link>
        </div>

        <div className="flex items-center gap-5">
          {user ? (
            <>
              <Link to="/cart" className="relative">
                <FaShoppingCart className="text-lg text-[#6d4f43]" />
                {totalItems > 0 && (
                  <span className="absolute -top-2 -right-2 flex h-4 w-4 items-center justify-center rounded-full bg-[#8b6b5c] text-[10px] font-bold text-white">
                    {totalItems}
                  </span>
                )}
              </Link>

              <div className="flex items-center gap-4">
                <Link to="/orders">
                  <IoReceipt className="text-lg text-[#6d4f43]" />
                </Link>

                <Link to="/profile">
                  <FaUser className="text-lg text-[#6d4f43]" />
                </Link>
              </div>
            </>
            ) : (
              <Link to="/login" className="rounded-full bg-[#8b6b5c] px-5 py-2 text-sm font-medium text-white">Sign In</Link>
            )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
