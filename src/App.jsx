import "./assets/tailwind.css";
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import React, { Suspense } from "react";
import OrderHistory from "./pages/OrderHistory";


const WaitingForConfirmation = React.lazy(() => import("./pages/auth/Confirmation"));
const LoginUser = React.lazy(() => import("./pages/auth/LoginUser"));
const DaftarAkunUser = React.lazy(() => import("./pages/auth/DaftarAkunUser"));
const DashboardGuest = React.lazy(() => import("./pages/DashboardGuest"));
const DashboardAdmin = React.lazy(() => import("./pages/DashboardAdmin"));
const AuthLayout = React.lazy(() => import("./layouts/AuthLayout"));
const ProductCatalog = React.lazy(() => import ("./pages/ProductCatalog"));
const HubungiKami = React.lazy(() => import ("./pages/HubungiKami"));
const ProductDetail = React.lazy(() => import ("./pages/ProductDetail"));
const GuestLayout = React.lazy(() => import("./layouts/GuestLayout"));
const Keranjang = React.lazy(() => import ("./pages/Keranjang"));
const Bayar = React.lazy(() => import ("./pages/Payment"));
const AdminLayout = React.lazy(() => import ("./layouts/AdminLayout"));
const KelolaObat = React.lazy(()=> import("./pages/KelolaObat"));
const KonfirmasiPemesanan = React.lazy(()=> import("./pages/KonfirmasiPemesanan"));
const LoginAdmin = React.lazy(() => import("./pages/auth/LoginAdmin"));

function App() {
  return (
    <Suspense fallback={<div className="spinner">Loading...</div>}>
      <Routes>
        {/* Guest Layout Routes */}
        <Route element={<GuestLayout />}>
          <Route path="/" element={<DashboardGuest />} />
          <Route path="/Product" element={<ProductCatalog />} />
          <Route path="/ContactUs" element={<HubungiKami />} />
          <Route path="/Keranjang" element={<Keranjang />} />
          <Route path="/Bayar" element={<Bayar />} />
          <Route path="/product/:nie" element={<ProductDetail />} />
          <Route path="/OrderHistory" element={<OrderHistory/>} />
        </Route>

        {/* Admin Route (ensure it's only accessible by admin users) */}
         {/* Layout untuk ADMIN */}
        <Route element={<AdminLayout />}>
          <Route path="/Admin" element={<DashboardAdmin />} />
          <Route path="/KelolaObat" element={<KelolaObat />} />
          <Route path="/KonfirmasiPemesanan" element={<KonfirmasiPemesanan />} />
        </Route>
        {/* Authentication Layout Routes */}
        {/* <Route element={<AuthLayout />}> */}
          <Route path="/LoginAdmin" element={<LoginAdmin />} />
          <Route path="/LoginGuest" element={<LoginUser />} />
          <Route path="/DaftarAkun" element={<DaftarAkunUser />} />
          <Route path="/Confirmation" element={<WaitingForConfirmation />} />
        {/* </Route> */}
      </Routes>
    </Suspense>
  );
}

export default App;
