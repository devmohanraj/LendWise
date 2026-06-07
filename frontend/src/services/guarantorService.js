import api from "./api";

export const guarantorService = {
  create: (payload) => api.post("/api/guarantors", payload).then((res) => res.data),
  byLoan: (loanId) => api.get(`/api/guarantors/loan/${loanId}`).then((res) => res.data),
};
