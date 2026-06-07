import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import { AuthProvider } from "./context/AuthContext";
import ProtectedRoute from "./components/common/ProtectedRoute";
import Layout from "./components/layout/Layout";
import Login from "./pages/Login";
import Register from "./pages/Register";
import AdminDashboard from "./pages/AdminDashboard";
import CustomerDashboard from "./pages/CustomerDashboard";
import LoanList from "./pages/LoanList";
import LoanDetails from "./pages/LoanDetails";
import ApplyLoan from "./pages/ApplyLoan";
import PaymentHistory from "./pages/PaymentHistory";
import CustomerProfile from "./pages/CustomerProfile";
import LoanTypes from "./pages/LoanTypes";
import GuarantorDetails from "./pages/GuarantorDetails";
import Customers from "./pages/Customers";

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route path="/" element={<Navigate to="/login" replace />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          <Route
            element={
              <ProtectedRoute allowedRoles={["ADMIN"]}>
                <Layout />
              </ProtectedRoute>
            }
          >
            <Route path="/admin" element={<AdminDashboard />} />
            <Route path="/admin/customers" element={<Customers />} />
            <Route path="/admin/loans" element={<LoanList />} />
            <Route path="/admin/loans/:loanId" element={<LoanDetails />} />
            <Route path="/admin/payments" element={<PaymentHistory />} />
            <Route path="/admin/loan-types" element={<LoanTypes />} />
          </Route>

          <Route
            element={
              <ProtectedRoute allowedRoles={["CUSTOMER"]}>
                <Layout />
              </ProtectedRoute>
            }
          >
            <Route path="/customer" element={<CustomerDashboard />} />
            <Route path="/customer/apply-loan" element={<ApplyLoan />} />
            <Route path="/customer/loans" element={<LoanList mine />} />
            <Route path="/customer/loans/:loanId" element={<LoanDetails />} />
            <Route
              path="/customer/payments"
              element={<PaymentHistory mine />}
            />
            <Route path="/customer/profile" element={<CustomerProfile />} />
            <Route path="/customer/guarantors" element={<GuarantorDetails />} />
          </Route>

          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
        <Toaster
          position="top-center"
          toastOptions={{
            duration: 2200,
          }}
        />
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
