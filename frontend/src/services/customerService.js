import api from "./api";

export const customerService = {
  list: () => api.get("/api/customers").then((res) => res.data),
  profile: () => api.get("/api/customers/me").then((res) => res.data),
  updateProfile: (payload) => api.put("/api/customers/me", payload).then((res) => res.data),
};
