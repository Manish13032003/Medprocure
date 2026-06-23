import api from "@/services/api";

async function getSupplierProfile() {
  const response = await api.get("/suppliers/profile");
  return response.data;
}

async function getSupplierStatus() {
  const response = await api.get("/suppliers/status");
  return response.data;
}

export {
  getSupplierProfile,
  getSupplierStatus
};
