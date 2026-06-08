import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ProductCard from "../components/ProductCard";
import { FaSearch } from "react-icons/fa";
import { getProducts, getCategories, getProductsByCategory } from "../services/api";
 
function Products() {
  const { categoryId } = useParams();
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCat, setSelectedCat] = useState(categoryId ? Number(categoryId) : null);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
 
  useEffect(() => { getCategories().then(setCategories).catch(() => {}); }, []);
 
  useEffect(() => {
    setLoading(true);
    const req = selectedCat ? getProductsByCategory(selectedCat) : getProducts();
    req.then((d) => setProducts(d || [])).catch((e) => setError(e.message)).finally(() => setLoading(false));
  }, [selectedCat]);
 
  const filtered = products.filter((p) => p.name?.toLowerCase().includes(search.toLowerCase()));
 
  const toCard = (p) => ({
    id: p.id_product,
    name: p.name,
    price: `Rp ${Number(p.price).toLocaleString("id-ID")}`,
    image: `http://localhost:8080/uploads/${p.picture}` ,
    _raw: p,
  });
 
  return (
    <div>
      <Navbar />
      <section className="mx-auto max-w-7xl px-8 py-10">
        <div className="mb-10 flex justify-center">
          <div className="flex w-[420px] items-center rounded-full bg-[#dfeaf1] px-5 py-3">
            <input type="text" placeholder="Search pastries..." value={search} onChange={(e) => setSearch(e.target.value)}
              className="flex-1 bg-transparent text-sm outline-none" />
            <FaSearch className="text-gray-500" />
          </div>
        </div>
 
        <div className="grid gap-10 md:grid-cols-[240px_1fr]">
          <div>
            <h2 className="mb-6 text-sm font-semibold uppercase tracking-wide text-gray-500">Category</h2>
            <div className="space-y-4">
              <label className="flex items-center gap-3 text-sm cursor-pointer">
                <input type="radio" name="cat" checked={!selectedCat} onChange={() => setSelectedCat(null)} /> All
              </label>
              {categories.map((c) => (
                <label key={c.id_category} className="flex items-center gap-3 text-sm cursor-pointer">
                  <input type="radio" name="cat" checked={selectedCat === c.id_category} onChange={() => setSelectedCat(c.id_category)} />
                  {c.name_category}
                  {c.products_count !== undefined && <span className="text-xs text-gray-400">({c.products_count})</span>}
                </label>
              ))}
            </div>
          </div>
 
          <div>
            <div className="mb-8">
              <h1 className="text-4xl font-semibold text-[#5e463d]">Our Artisan Selection</h1>
              <p className="mt-3 text-gray-500">{loading ? "Loading..." : `${filtered.length} products`}</p>
            </div>
            {error && <p className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-600 mb-4">{error}</p>}
            <div className="grid gap-7 md:grid-cols-3">
              {filtered.map((p) => <ProductCard key={p.id_product} product={toCard(p)} />)}
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}
 
export default Products;