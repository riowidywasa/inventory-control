// src/App.tsx
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import InventoryPage from "./pages/InventoryPage";
import UserManagementPage from "./pages/UserManagementPage";
import { LoadingProvider } from "./lib/providers/LoadingProvider";
import { ToastContainer } from "react-toastify";

function App() {
  return (
    <LoadingProvider>
      <ToastContainer position="top-right" autoClose={3000} theme="colored" />
      <Router>
        <Navbar />

        <div className="container">
          <Routes>
            <Route path="/" element={<InventoryPage />} />
            <Route path="/users" element={<UserManagementPage />} />
            <Route
              path="*"
              element={
                <div className="text-center mt-5">
                  <h1>404</h1>
                  <p>Halaman Tidak Ditemukan</p>
                </div>
              }
            />
          </Routes>
        </div>
      </Router>
    </LoadingProvider>
  );
}

export default App;
