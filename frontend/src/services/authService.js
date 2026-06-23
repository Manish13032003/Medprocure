import api from "@/services/api";
async function loginUser(payload) {
  const response = await api.post("/auth/login", payload);
  return response.data;
}
async function registerUser(payload) {
  const response = await api.post("/auth/register", payload);
  return response.data;
}
async function registerSupplierUser(payload) {
  const formData = new FormData();
  formData.append("fullName", payload.fullName);
  formData.append("email", payload.email);
  formData.append("password", payload.password);
  formData.append("role", payload.role);
  formData.append("companyName", payload.companyName);
  formData.append("gstNumber", payload.gstNumber.toUpperCase());
  formData.append("panNumber", payload.panNumber.toUpperCase());
  formData.append("drugLicenseNumber", payload.drugLicenseNumber);
  formData.append("supplierType", payload.supplierType);
  formData.append("businessDescription", payload.businessDescription);
  formData.append("address", payload.address);
  formData.append("city", payload.city);
  formData.append("state", payload.state);
  formData.append("country", payload.country);
  formData.append("pincode", payload.pincode);
  formData.append("productCategories", payload.productCategories);
  if (payload.isoCertification) formData.append("isoCertification", payload.isoCertification);
  if (payload.gstCertificate) formData.append("gstCertificate", payload.gstCertificate);
  if (payload.panCard) formData.append("panCard", payload.panCard);
  if (payload.drugLicense) formData.append("drugLicense", payload.drugLicense);
  if (payload.isoCertificate) formData.append("isoCertificate", payload.isoCertificate);
  if (payload.logo) formData.append("logo", payload.logo);
  const response = await api.post("/suppliers/register", formData, {
    headers: { "Content-Type": "multipart/form-data" }
  });
  return response.data;
}
export {
  loginUser,
  registerSupplierUser,
  registerUser
};
