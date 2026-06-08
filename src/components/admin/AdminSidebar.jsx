import { NavLink, useNavigate } from "react-router-dom";
import {
  HiOutlineHome,
  HiOutlineCube,
  HiOutlineChartBar,
  HiOutlineClipboardList,
  HiOutlineLogout,
  HiOutlineTag
} from "react-icons/hi";

function AdminSidebar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    navigate("/login");
  };

  return (
    <aside className="w-[280px] h-screen bg-[#DCEAF3] flex flex-col border-r border-gray-200">

      {/* Logo */}
      <div className="p-8">
        <h1 className="text-3xl font-light tracking-wide text-[#5E463D]">
          Maison Aiss
        </h1>
      </div>

      {/* Admin Card */}
      <div className="px-6">
        <div className="bg-white rounded-3xl p-5 shadow-sm">
          <div className="flex items-center gap-4">
            <div>
              <h3 className="font-medium text-gray-800">
                Admin
              </h3>

              <p className="text-sm text-gray-400">
                System Administrator
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Menu */}
      <nav className="mt-8 flex-1 px-4">

        <NavLink
          to="/admin/dashboard"
          className={({ isActive }) =>
            `flex items-center gap-3 p-4 rounded-2xl mb-2 transition ${
              isActive
                ? "bg-white shadow-sm text-[#5E463D]"
                : "hover:bg-white/60 text-gray-700"
            }`
          }
        >
          <HiOutlineHome size={20} />
          Dashboard
        </NavLink>

        <NavLink
          to="/admin/products"
          className={({ isActive }) =>
            `flex items-center gap-3 p-4 rounded-2xl mb-2 transition ${
              isActive
                ? "bg-white shadow-sm text-[#5E463D]"
                : "hover:bg-white/60 text-gray-700"
            }`
          }
        >
          <HiOutlineCube size={20} />
          Product Management
        </NavLink>

        <NavLink
          to="/admin/categories"
          className={({ isActive }) =>
            `flex items-center gap-3 p-4 rounded-2xl mb-2 transition ${
              isActive
                ? "bg-white shadow-sm text-[#5E463D]"
                : "hover:bg-white/60 text-gray-700"
            }`
          }
        >
          <HiOutlineTag size={20} />
          Categories
        </NavLink>

        <NavLink
          to="/admin/orders"
          className={({ isActive }) =>
            `flex items-center gap-3 p-4 rounded-2xl mb-2 transition ${
              isActive
                ? "bg-white shadow-sm text-[#5E463D]"
                : "hover:bg-white/60 text-gray-700"
            }`
          }
        >
          <HiOutlineClipboardList size={20} />
          Orders
        </NavLink>

        <NavLink
          to="/admin/sales"
          className={({ isActive }) =>
            `flex items-center gap-3 p-4 rounded-2xl mb-2 transition ${
              isActive
                ? "bg-white shadow-sm text-[#5E463D]"
                : "hover:bg-white/60 text-gray-700"
            }`
          }
        >
          <HiOutlineChartBar size={20} />
          Sales & Profit
        </NavLink>

      </nav>

      <div className="p-4 border-t">
        <button
          onClick={handleLogout}
          className="flex items-center gap-3 text-red-500 p-3 rounded-xl hover:bg-white w-full transition"
        >
          <HiOutlineLogout size={20} />
          Logout
        </button>
      </div>

    </aside>
  );
}

export default AdminSidebar;