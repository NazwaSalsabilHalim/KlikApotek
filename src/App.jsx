import "./assets/tailwind.css";
import { Route, Routes } from 'react-router-dom';
import React, { Suspense } from "react";

const WaitingForConfirmation = React.lazy(() => import("./pages/auth/Confirmation"))
const LoginUser = React.lazy(() => import("./pages/auth/LoginUser"))
const DaftarAkunUser = React.lazy(() => import("./pages/auth/DaftarAkunUser"))
const DashboardGuest = React.lazy(() => import("./pages/DashboardGuest"))
const DashboardAdmin = React.lazy(() => import("./pages/DashboardAdmin"))
const AuthLayout = React.lazy(() => import("./layouts/AuthLayout"))
const ProductCatalog = React.lazy(() => import ("./pages/ProductCatalog"))
const HubungiKami = React.lazy(() => import ("./pages/HubungiKami"))
const ProductDetail = React.lazy(() => import ("./pages/ProductDetail"))
const GuestLayout = React.lazy(() => import("./layouts/GuestLayout"))
const Keranjang = React.lazy(() => import ("./pages/Keranjang"));
function App() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <Routes>
        <Route element={<GuestLayout />}>
          <Route path="/" element={<DashboardGuest />} />
          <Route path="/Admin" element={<DashboardAdmin />} />
          <Route path="/Product" element={<ProductCatalog />} />
          <Route path="/ContactUs" element={<HubungiKami />} />
          <Route path="/Keranjang" element={<Keranjang />} />
          {/* Corrected the route definition */}
          <Route path="/product/:nie" element={<ProductDetail />} />
        </Route>

        <Route path="/LoginGuest" element={<LoginUser />} />
        <Route path="/DaftarAkun" element={<DaftarAkunUser />} />
        <Route path="/Confirmation" element={<WaitingForConfirmation />} />
      </Routes>
    </Suspense>
  );
}

export default App;
