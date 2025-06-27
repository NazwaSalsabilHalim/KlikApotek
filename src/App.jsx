import "./assets/tailwind.css";
import { Route, Routes } from 'react-router-dom';
import React, { Suspense } from "react";



// Lazy-loaded Pages
const WaitingForConfirmation = React.lazy(() => import("./pages/auth/Confirmation"));
const LoginUser = React.lazy(() => import("./pages/auth/LoginUser"));
const DaftarAkunUser = React.lazy(() => import("./pages/auth/DaftarAkunUser"));
const DashboardGuest = React.lazy(() => import("./pages/DashboardGuest"));
const DashboardAdmin = React.lazy(() => import("./pages/DashboardAdmin"));
const ProductCatalog = React.lazy(() => import("./pages/ProductCatalog"));
const HubungiKami = React.lazy(() => import("./pages/HubungiKami"));
const ProductDetail = React.lazy(() => import("./pages/ProductDetail"));
const HistoryPemesanan = React.lazy(() => import("./pages/HistoryPemesanan"));

const Keranjang = React.lazy(() => import ("./pages/Keranjang"));

const Keranjang = React.lazy(() => import("./pages/Keranjang"));


// Layouts
const GuestLayout = React.lazy(() => import("./layouts/GuestLayout"));
// const AuthLayout = React.lazy(() => import("./layouts/AuthLayout")); // Uncomment if used later


function App() {
  return (


function App() {
  return (

const WaitingForConfirmation = React.lazy(() => import("./pages/auth/Confirmation"))
const LoginUser = React.lazy(() => import("./pages/auth/LoginUser"))
const DaftarAkunUser = React.lazy(() => import("./pages/auth/DaftarAkunUser"))
const DashboardGuest = React.lazy(() => import("./pages/DashboardGuest"))
const DashboardAdmin = React.lazy(() => import("./pages/DashboardAdmin"))
const AuthLayout = React.lazy(() => import("./layouts/AuthLayout"))

const ProductCatalog = React.lazy(() => import("./pages/ProductCatalog"))
const ProductDetail = React.lazy(() => import("./pages/ProductDetail"))
const Keranjang = React.lazy(() => import ('./pages/Keranjang'));

const ProductCatalog = React.lazy(() => import ("./pages/ProductCatalog"))
const HubungiKami = React.lazy(() => import ("./pages/HubungiKami"))
const ProductDetail = React.lazy(() => import ("./pages/ProductDetail"))

const HistoryPemesanan = React.lazy(() => import ("./pages/HistoryPemesanan"))

const GuestLayout = React.lazy(() => import("./layouts/GuestLayout"))

function App() {
  return (

    //  <Suspense fallback={<Loading />}>
    <Routes>
      <Route element={<GuestLayout />}>
        <Route path="/" element={<DashboardGuest />} />
        <Route path="/Admin" element={<DashboardAdmin />} />
        <Route path="/Product" element={<ProductCatalog />} />
        <Route path="/Product/:slug" element={<ProductDetail />} />
        <Route path="/keranjang" element={<Keranjang />} />                  {/* <Route path="/orders" element={<Orders />} />


        //  <Suspense fallback={<Loading />}>
              <Routes>
                <Route element={<GuestLayout/>}>
                  <Route path="/" element={<DashboardGuest />} />
                  <Route path="/Admin" element={<DashboardAdmin />} />
                  <Route path="/Product" element={<ProductCatalog />} />
                  <Route path="/ContactUs" element={<HubungiKami />} />
                  <Route path="/HistoryPemesanan" element={<HistoryPemesanan />} />
                  <Route path="/Product/:nie" element={<ProductDetail />} />
 
                  {/* <Route path="/orders" element={<Orders />} />

                  <Route path="/customers" element={<Customers />} />
                  <Route path="/Users" element={<Users />} /> */}


      </Route>

      {/* <Route element={<AuthLayout/>}> */}
      <Route path="/LoginGuest" element={<LoginUser />} />
      {/* <Route path="/register" element={<Register/>} />

              {/* <Route element={<AuthLayout/>}> */}
                  <Route path="/LoginGuest" element={<LoginUser />} />
                  <Route path="/DaftarAkun" element={<DaftarAkunUser />} />
                  <Route path="/Confirmation" element={<WaitingForConfirmation />} />
                  {/* <Route path="/register" element={<Register/>} />

                  <Route path="/forgot" element={<Forgot/>} /> */}
      {/* </Route> */}
      {/* <Route element={<GuestLayout/>}>
                  <Route path="/Guest" element={<Guest/>} />
                  <Route path="/About" element={<About/>} />
                  <Route path="/Product" element={<Product/>} />
                  <Route path="/Testimoni" element={<Testimoni/>} />
                  <Route path="/Member" element={<CekMember/>} />
               </Route>

               <Route element={<ErrorLayout/>}>
               <Route path="*" element={<NotFound/>}/>
                    <Route path="/400" element={<ErrorPage code="400"
        description="Anda tidak memiliki izin untuk mengakses halaman ini. Silakan login atau hubungi admin."
        imageSrc="/img/400.jpg" />}/>
                    <Route path="/401" element={<ErrorPage code="401"
        description="Anda tidak memiliki izin untuk mengakses halaman ini. Silakan login atau hubungi admin."
        imageSrc="/img/401.png" />}/>
                    <Route path="/403" element={<ErrorPage code="403"
        description="Anda tidak memiliki izin untuk mengakses halaman ini. Silakan login atau hubungi admin."
        imageSrc="/img/403.jpg" />}/>
               </Route> */}





    </Routes>


    // </Suspense>



  )


    <Suspense fallback={<div>Loading...</div>}>
      <Routes>
        {/* Layout untuk guest (tamu dan umum) */}
        <Route element={<GuestLayout />}>
          <Route path="/" element={<DashboardGuest />} />
          <Route path="/Admin" element={<DashboardAdmin />} />
          <Route path="/Product" element={<ProductCatalog />} />
          <Route path="/ContactUs" element={<HubungiKami />} />
          <Route path="/HistoryPemesanan" element={<HistoryPemesanan />} />
          <Route path="/Product/:slug" element={<ProductDetail />} />
          <Route path="/Keranjang" element={<Keranjang />} />
        </Route>

        {/* Auth Pages (tidak pakai layout) */}
        <Route path="/LoginGuest" element={<LoginUser />} />
        <Route path="/DaftarAkun" element={<DaftarAkunUser />} />
        <Route path="/Confirmation" element={<WaitingForConfirmation />} />
      </Routes>
    </Suspense>
  );
}

export default App;