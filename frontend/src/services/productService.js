import api from "@/services/api";
const appendProductPayload = (formData, payload) => {
  Object.entries(payload).forEach(([key, value]) => {
    if (key !== "images") {
      formData.append(key, String(value));
    }
  });
  Array.from(payload.images || []).forEach((file) => {
    formData.append("images", file);
  });
};
async function getSupplierProducts() {
  const response = await api.get("/supplier/products");
  return response.data;
}
async function getPublicProducts() {
  const response = await api.get("/products");
  return response.data;
}
async function getPublicProduct(id) {
  const response = await api.get(`/products/${id}`);
  return response.data;
}
async function createSupplierProduct(payload) {
  const formData = new FormData();
  appendProductPayload(formData, payload);
  const response = await api.post("/supplier/products", formData, {
    headers: { "Content-Type": "multipart/form-data" }
  });
  return response.data;
}
async function updateSupplierProduct(id, payload) {
  const formData = new FormData();
  appendProductPayload(formData, payload);
  const response = await api.put(`/supplier/products/${id}`, formData, {
    headers: { "Content-Type": "multipart/form-data" }
  });
  return response.data;
}
async function updateProductInventory(id, payload) {
  const response = await api.put(`/supplier/products/${id}/inventory`, payload);
  return response.data;
}
async function deleteSupplierProduct(id) {
  await api.delete(`/supplier/products/${id}`);
}
const productImageUrl = (image) => {
  if (!image) return "/placeholder.svg";
  if (image.startsWith("http")) return image;
  const baseUrl = (import.meta.env.VITE_API_URL ?? "http://localhost:8080/api").replace(/\/api\/?$/, "");
  return `${baseUrl}${image}`;
};
export {
  createSupplierProduct,
  deleteSupplierProduct,
  getPublicProduct,
  getPublicProducts,
  getSupplierProducts,
  productImageUrl,
  updateProductInventory,
  updateSupplierProduct
};
