import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ProductCard from "../components/ProductCard";
import { getProducts, getCategories } from "../services/api";
 
const CAT_IMAGES = [
  "https://images.unsplash.com/photo-1509440159596-0249088772ff?q=80&w=1200&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1555507036-ab1f4038808a?q=80&w=1200&auto=format&fit=crop",
  "https://i.pinimg.com/736x/fe/7c/a6/fe7ca6c78c84c1dca88efdaeef924420.jpg",
  "https://i.pinimg.com/736x/f6/3d/22/f63d2211b7f2334d0a8384c7a4bddce0.jpg",
];
 
function Home() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
 
  useEffect(() => {
    getProducts().then((d) => setProducts((d || []).slice(0, 3))).catch(() => {});
    getCategories().then(setCategories).catch(() => {});
  }, []);
 
  const toCard = (p) => ({
    id: p.id_product,
    name: p.name,
    price: `Rp ${Number(p.price).toLocaleString("id-ID")}`,
    image: p.picture ? `http://localhost:8080/uploads/${p.picture}` : CAT_IMAGES[0],
    _raw: p,
  });
 
  return (
    <div>
      <Navbar />
      <section className="relative h-screen overflow-hidden">
        <img src={CAT_IMAGES[0]} className="absolute h-full w-full object-cover" />
        <div className="absolute inset-0 bg-black/30" />
        <div className="relative z-10 flex h-full items-center justify-center text-center">
          <div className="max-w-3xl px-6 text-white">
            <h1 className="text-6xl font-semibold leading-tight">The master's touch<br />in every knead.</h1>
            <p className="mt-6 text-lg text-gray-200">Handcrafted artisan pastries and breads baked fresh every morning.</p>
            <a href="#shop">
              <button className="mt-10 rounded-full bg-white px-8 py-4 text-sm font-medium text-[#5e463d]">Explore The Shop</button>
            </a>
          </div>
        </div>
      </section>
 
      {/* categories */}
      <section id="shop" className="mx-auto max-w-7xl px-8 py-20">
        <div className="mb-12">
          <h1 className="text-5xl font-semibold text-[#5e463d]">Categories</h1>
          <p className="mt-4 text-gray-500">Explore our bakery collection.</p>
        </div>
 
        <div className="grid gap-5 md:grid-cols-2">
          {categories[0] ? (
            <Link to={`/products/category/${categories[0].id_category}`}
              className="group relative h-[420px] overflow-hidden rounded-[28px] block">
              <img src={CAT_IMAGES[0]} className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500" />
              <div className="absolute inset-0 bg-black/20" />
              <h2 className="absolute bottom-8 left-8 text-3xl font-semibold text-white">{categories[0].name_category}</h2>
            </Link>
          ) : (
            <div className="relative h-[420px] overflow-hidden rounded-[28px]">
              <img src={CAT_IMAGES[0]} className="h-full w-full object-cover" />
              <div className="absolute inset-0 bg-black/20" />
              <h2 className="absolute bottom-8 left-8 text-3xl font-semibold text-white">Roti</h2>
            </div>
          )}
 
          <div className="grid gap-5">
            {(categories[1] ? (
              <Link to={`/products/category/${categories[1].id_category}`}
                className="group relative h-[200px] overflow-hidden rounded-[28px] block">
                <img src={CAT_IMAGES[1]} className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute inset-0 bg-black/20" />
                <h2 className="absolute bottom-6 left-6 text-2xl font-semibold text-white">{categories[1].name_category}</h2>
              </Link>
            ) : (
              <div className="relative h-[200px] overflow-hidden rounded-[28px]">
                <img src={CAT_IMAGES[1]} className="h-full w-full object-cover" />
                <div className="absolute inset-0 bg-black/20" />
                <h2 className="absolute bottom-8 left-8 text-3xl font-semibold text-white">Pastry</h2>
              </div>
            ))}
 
            <div className="grid gap-5 md:grid-cols-2">
              {[2, 3].map((i) => categories[i] ? (
                <Link key={i} to={`/products/category/${categories[i].id_category}`}
                  className="group relative h-[200px] overflow-hidden rounded-[28px] block">
                  <img src={CAT_IMAGES[i]} className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute inset-0 bg-black/20" />
                  <h2 className="absolute bottom-6 left-6 text-xl font-semibold text-white">{categories[i].name_category}</h2>
                </Link>
              ) : (
                <div key={i} className="relative h-[200px] overflow-hidden rounded-[28px]">
                  <img src={CAT_IMAGES[i]} className="h-full w-full object-cover" />
                  <div className="absolute inset-0 bg-black/20" />
                  <h2 className="absolute bottom-6 left-6 text-xl font-semibold text-white">{["Donut","Cookies"][i-2]}</h2>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-8 py-10">
        <div className="mb-10 flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-semibold text-[#5e463d]">Our Maison Collection</h1>
            <p className="mt-3 text-gray-500">Freshly baked creations prepared daily.</p>
          </div>
          <Link to="/products" className="text-sm text-[#8b6b5c] hover:underline">View all →</Link>
        </div>
        <div className="grid gap-7 md:grid-cols-3">
          {products.map((p) => <ProductCard key={p.id_product} product={toCard(p)} />)}
        </div>
      </section>
 
      <Footer />
    </div>
  );
}
 
export default Home;