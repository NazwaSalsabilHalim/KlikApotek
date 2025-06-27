import "./assets/tailwind.css";
import { Route, Routes } from 'react-router-dom';
import React, { Suspense } from "react";

// Halaman Auth
const WaitingForConfirmation = React.lazy(() => import("./pages/auth/Confirmation"));
const LoginUser = React.lazy(() => import("./pages/auth/LoginUser"));
const DaftarAkunUser = React.lazy(() => import("./pages/auth/DaftarAkunUser"));

// Halaman Utama
const DashboardGuest = React.lazy(() => import("./pages/DashboardGuest"));
const DashboardAdmin = React.lazy(() => import("./pages/DashboardAdmin"));
const ProductCatalog = React.lazy(() => import("./pages/ProductCatalog"));
const ProductDetail = React.lazy(() => import("./pages/ProductDetail"));
const Keranjang = React.lazy(() => import("./pages/Keranjang"));
const HubungiKami = React.lazy(() => import("./pages/HubungiKami"));
const HistoryPemesanan = React.lazy(() => import("./pages/HistoryPemesanan"));

// Layouts
const GuestLayout = React.lazy(() => import("./layouts/GuestLayout"));
// const AuthLayout = React.lazy(() => import("./layouts/AuthLayout")); // Uncomment jika kamu pakai

function App() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <Routes>
        {/* Layout untuk halaman umum (Guest) */}
        <Route element={<GuestLayout />}>
          <Route path="/" element={<DashboardGuest />} />
          <Route path="/Admin" element={<DashboardAdmin />} />
          <Route path="/Product" element={<ProductCatalog />} />
          <Route path="/Product/:slug" element={<ProductDetail />} />
          <Route path="/Keranjang" element={<Keranjang />} />
          <Route path="/ContactUs" element={<HubungiKami />} />
          <Route path="/HistoryPemesanan" element={<HistoryPemesanan />} />
        </Route>

        {/* Halaman Auth terpisah */}
        <Route path="/LoginGuest" element={<LoginUser />} />
        <Route path="/DaftarAkun" element={<DaftarAkunUser />} />
        <Route path="/Confirmation" element={<WaitingForConfirmation />} />
      </Routes>
    </Suspense>
  );
}

export default App;
