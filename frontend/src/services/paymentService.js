import api from "./api";

export const paymentService = {
  record: (payload) =>
    api.post("/api/payments", payload).then((res) => res.data),
  byLoan: (loanId) =>
    api.get(`/api/payments/loan/${loanId}`).then((res) => res.data),
  list: () => api.get("/api/payments").then((res) => res.data),
  mine: () => api.get("/api/payments/my").then((res) => res.data),
};
