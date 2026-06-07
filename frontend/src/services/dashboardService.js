import api from "./api";

export const dashboardService = {
  admin: () => api.get("/api/dashboard/admin").then((res) => res.data),
  customer: () => api.get("/api/dashboard/customer").then((res) => res.data),
};
