import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useCart } from "../context/CartContext";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

import { getProductById } from "../services/api";

function ProductDetail() {
  const { id } = useParams();
  const { addToCart, showToast } = useCart();

  const [product, setProduct] = useState(null);
  const [qty, setQty] = useState(1);

  useEffect(() => {
    getProductById(id)
      .then((data) => {
        setProduct(data);
      })
      .catch(console.error);
  }, [id]);

  if (!product) {
    return <div>Loading...</div>;
  }

  const handleAddToCart = () => {
  addToCart(product, qty);

  showToast(
    `${qty} ${product.name} ditambahkan ke keranjang! 🛒`
  );
};

  return (
    <div>
      <Navbar />

      <section className="mx-auto max-w-7xl px-8 py-14">
        <div className="grid gap-14 md:grid-cols-2">

          <div>
            <img
              src={
                product.picture
                  ? `http://localhost:8080/uploads/${product.picture}`
                  : "https://images.unsplash.com/photo-1578985545062-69928b1d9587?q=80&w=1200"
              }
              className="rounded-[22px] shadow-lg"
            />
          </div>

          <div>

            <h1 className="mt-5 text-5xl font-semibold text-[#5e463d]">
              {product.name}
            </h1>

            <h2 className="mt-5 text-3xl font-semibold text-[#7d5c50]">
              Rp {Number(product.price).toLocaleString("id-ID")}
            </h2>

            <div className="mt-8 rounded-[20px] bg-[#dfeaf1] p-6">
              <p>
                {product.description}
              </p>
            </div>

            <div className="mt-8 flex items-center gap-5">

  <div className="flex items-center overflow-hidden rounded-xl border border-gray-300">

    <button
      onClick={() => setQty((prev) => Math.max(1, prev - 1))}
      className="px-5 py-3 text-lg hover:bg-gray-100"
    >
      -
    </button>

    <span className="px-6 font-semibold">
      {qty}
    </span>

    <button
      onClick={() => setQty((prev) => prev + 1)}
      className="px-5 py-3 text-lg hover:bg-gray-100"
    >
      +
    </button>

  </div>

  <button
    onClick={handleAddToCart}
    className="rounded-xl bg-[#7d5c50] px-8 py-3 font-medium text-white transition hover:bg-[#6d4f43]"
  >
    🛒 Add To Cart
  </button>

</div>

          </div>

        </div>
      </section>

      <Footer />
    </div>
  );
}

export default ProductDetail;