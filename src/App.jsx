import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Products from "./pages/Products";
import ProductDetail from "./pages/ProductDetail";
import Cart from "./pages/Cart";
import Profile from "./pages/Profile";
import Delivery from "./pages/checkout/Delivery";
import Payment from "./pages/checkout/Payment";
import Confirmation from "./pages/checkout/Confirmation";
import Dashboard from "./pages/admin/Dashboard";
import ProductManagement from "./pages/admin/ProductsManagement";
import CategoryManagement from "./pages/admin/CategoryManagement";
import SalesProfit from "./pages/admin/SalesProfit";
import OrderManagement from "./pages/admin/OrderManagement";
import OrderHistory from "./pages/OrderHistory";
 
function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/home" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/products" element={<Products />} />
      <Route path="/products/category/:categoryId" element={<Products />} />
      <Route path="/products/:id" element={<ProductDetail />} />
      <Route path="/cart" element={<Cart />} />
      <Route path="/profile" element={<Profile />} />
      <Route path="/checkout/delivery" element={<Delivery />} />
      <Route path="/checkout/payment" element={<Payment />} />
      <Route path="/checkout/confirmation" element={<Confirmation />} />
      <Route path="/admin/dashboard" element={<Dashboard />} />
      <Route path="/admin/categories" element={<CategoryManagement />} />
      <Route path="/admin/products" element={<ProductManagement />} />
      <Route path="/admin/orders" element={<OrderManagement />} />
      <Route path="/admin/sales" element={<SalesProfit />} />
      <Route path="/orders" element={<OrderHistory />}
/>
    </Routes>
  );
}
 
export default App;
 