import api from "./api";

export const loanTypeService = {
  list: () => api.get("/api/loan-types").then((res) => res.data),
  create: (payload) => api.post("/api/loan-types", payload).then((res) => res.data),
  update: (id, payload) => api.put(`/api/loan-types/${id}`, payload).then((res) => res.data),
  remove: (id) => api.delete(`/api/loan-types/${id}`).then((res) => res.data),
};
