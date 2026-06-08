const BASE_URL = "http://localhost:8080/api";

const getToken = () => localStorage.getItem("token");

const authHeaders = () => ({
  "Content-Type": "application/json",
  Authorization: `Bearer ${getToken()}`,
});

// auth
export const loginUser = async (email, password) => {
  const res = await fetch(`${BASE_URL}/user/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || "Login gagal");
  return data;
};

export const registerUser = async (payload) => {
  const res = await fetch(`${BASE_URL}/user/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || "Register gagal");
  return data;
};

export const loginAdmin = async (email, password) => {
  const res = await fetch(`${BASE_URL}/admin/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || "Login admin gagal");
  return data;
};

export const logout = async () => {
  try {
    await fetch(`${BASE_URL}/logout`, {
      method: "POST",
      headers: authHeaders(),
    });
  } catch (_) {}
  localStorage.removeItem("token");
  localStorage.removeItem("user");
  localStorage.removeItem("role");
};

// profile
export const updateProfile = async (payload) => {
  const res = await fetch(`${BASE_URL}/profile`, {
    method: "PUT",
    headers: authHeaders(),
    body: JSON.stringify(payload),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || "Gagal update profil");
  return data;
};

// products
export const getProducts = async () => {
  const res = await fetch(`${BASE_URL}/home`, { headers: authHeaders() });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || "Gagal mengambil produk");
  return Array.isArray(data) ? data : data.product || [];
};

export const getCategories = async () => {
  const res = await fetch(`${BASE_URL}/categories`, { headers: authHeaders() });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || "Gagal mengambil kategori");
  return data.categories || [];
};

export const getProductsByCategory = async (id) => {
  const res = await fetch(`${BASE_URL}/products/category/${id}`, {
    headers: authHeaders(),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || "Gagal");
  return data.product || [];
};

// checkout

export const checkout = async (
  items,
  payment_method,
  payment_proof
) => {

  const formData = new FormData();

  formData.append(
    "payment_method",
    payment_method
  );

  formData.append(
    "payment_proof",
    payment_proof
  );

  formData.append(
    "items",
    JSON.stringify(items)
  );

  const res = await fetch(
    `${BASE_URL}/checkout`,
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${getToken()}`
      },
      body: formData
    }
  );

  const data = await res.json();

  if (!res.ok) {
    throw new Error(
      data.message || "Checkout gagal"
    );
  }

  return data;
};

// admin

export const getDashboardStats = async () => {
  const res = await fetch(`${BASE_URL}/admin/stats`, {
    headers: authHeaders(),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message);
  return data;
};

export const getAdminOrders = async () => {
  const res = await fetch(`${BASE_URL}/admin/orders`, {
    headers: authHeaders(),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message);
  return data.orders || [];
};

export const addCategory = async (name_category) => {
  const res = await fetch(`${BASE_URL}/admin/category`, {
    method: "POST",
    headers: authHeaders(),
    body: JSON.stringify({ name_category }),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || "Gagal menambah kategori");
  return data;
};

export const updateCategory = async (id, name_category) => {
  const res = await fetch(`${BASE_URL}/admin/category/${id}`, {
    method: "PUT",
    headers: authHeaders(),
    body: JSON.stringify({ name_category }),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || "Gagal update kategori");
  return data;
};

export const deleteCategory = async (id) => {
  const res = await fetch(`${BASE_URL}/admin/category/${id}`, {
    method: "DELETE",
    headers: authHeaders(),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || "Gagal hapus kategori");
  return data;
};

export const addProduct = async (formData) => {
  const res = await fetch(`${BASE_URL}/admin/product`, {
    method: "POST",
    headers: { Authorization: `Bearer ${getToken()}` },
    body: formData,
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || "Gagal menambah produk");
  return data;
};

export const updateProduct = async (id, formData) => {
  const res = await fetch(`${BASE_URL}/admin/product/${id}`, {
    method: "POST",
    headers: { Authorization: `Bearer ${getToken()}` },
    body: formData,
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || "Gagal update produk");
  return data;
};

export const deleteProduct = async (id) => {
  const res = await fetch(`${BASE_URL}/admin/product/${id}`, {
    method: "DELETE",
    headers: authHeaders(),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || "Gagal hapus produk");
  return data;
};

export const getProductById = async (id) => {
  const res = await fetch(`${BASE_URL}/products/${id}`, {
    headers: authHeaders(),
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.message || "Gagal mengambil produk");
  }

  return data;
};

export const getSalesAnalytics = async () => {
  const res = await fetch(`${BASE_URL}/admin/sales`, {
    headers: authHeaders(),
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.message);
  }

  return data;
};

export const getOrderHistory = async () => {
  const res = await fetch(`${BASE_URL}/orders/history`, {
    headers: authHeaders(),
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.message);
  }

  return data.orders;
};

export const updateOrderStatus = async (id, status) => {
  const res = await fetch(`${BASE_URL}/admin/orders/${id}/status`, {
    method: "PUT",
    headers: authHeaders(),
    body: JSON.stringify({
      status,
    }),
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.message);
  }

  return data;
};

export const uploadPaymentProof = async (id, file) => {
  const formData = new FormData();

  formData.append("payment_proof", file);

  const res = await fetch(`${BASE_URL}/payment/upload/${id}`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${getToken()}`,
    },
    body: formData,
  });

  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.message || "Gagal mengupload bukti pembayaran");
  }
  return data;
};
