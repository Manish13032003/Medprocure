const mockOrders = [
  {
    id: "ORD-2024-001",
    date: "2024-12-15",
    status: "delivered",
    items: [{ productId: "prod-001", name: "12-Lead ECG Machine Pro", quantity: 2, price: 45e3 }, { productId: "prod-006", name: "Pulse Oximeter Fingertip", quantity: 10, price: 3500 }],
    total: 125e3,
    shippingAddress: { name: "City Hospital", line1: "45 Medical Lane", city: "Mumbai", state: "Maharashtra", pincode: "400001" },
    trackingId: "TRK-789456"
  },
  {
    id: "ORD-2024-002",
    date: "2025-01-08",
    status: "shipped",
    items: [{ productId: "prod-004", name: "ICU Hospital Bed Elite", quantity: 5, price: 95e3 }],
    total: 475e3,
    shippingAddress: { name: "Metro Clinic", line1: "12 Health Road", city: "Delhi", state: "Delhi", pincode: "110001" },
    trackingId: "TRK-123789"
  },
  {
    id: "ORD-2024-003",
    date: "2025-02-20",
    status: "processing",
    items: [{ productId: "prod-002", name: "ICU Ventilator V500", quantity: 1, price: 25e4 }],
    total: 25e4,
    shippingAddress: { name: "Rural Health Center", line1: "78 Village Road", city: "Pune", state: "Maharashtra", pincode: "411001" }
  }
];
const mockUser = {
  name: "Dr. Priya Sharma",
  email: "priya.sharma@cityhospital.in",
  phone: "+91 98765 43210",
  organization: "City Hospital & Research Center",
  gstin: "27ABCDE1234F1ZN",
  avatar: ""
};
export {
  mockOrders,
  mockUser
};
