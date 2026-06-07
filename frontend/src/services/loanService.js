import api from "./api";

export const loanService = {
  list: (params) => api.get("/api/loans", { params }).then((res) => res.data),
  mine: () => api.get("/api/loans/my").then((res) => res.data),
  get: (loanId) => api.get(`/api/loans/${loanId}`).then((res) => res.data),
  apply: (payload) => api.post("/api/loans", payload).then((res) => res.data),
  decide: (loanId, status) => api.put(`/api/loans/${loanId}/decision`, { status }).then((res) => res.data),
  close: (loanId) => api.put(`/api/loans/${loanId}/close`).then((res) => res.data),
  schedule: (loanId) => api.get(`/api/emi/schedule/${loanId}`).then((res) => res.data),
};
