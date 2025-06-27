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
<<<<<<< HEAD
<<<<<<< HEAD
const HistoryPemesanan = React.lazy(() => import ("./pages/HistoryPemesanan"))
=======
>>>>>>> dffc6fe50879b7c7af6adde7bffd03d50664c125
=======

const HistoryPemesanan = React.lazy(() => import ("./pages/HistoryPemesanan"))

>>>>>>> 083722e69fbf5ba7b8e08cf17cb23b18b39a0c63
const GuestLayout = React.lazy(() => import("./layouts/GuestLayout"))

function App() {
  return (
<<<<<<< HEAD
<<<<<<< HEAD
=======

>>>>>>> 083722e69fbf5ba7b8e08cf17cb23b18b39a0c63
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
<<<<<<< HEAD
=======
=======
>>>>>>> 083722e69fbf5ba7b8e08cf17cb23b18b39a0c63
    <Suspense fallback={<div>Loading...</div>}>
      <Routes>
        <Route element={<GuestLayout />}>
          <Route path="/" element={<DashboardGuest />} />
          <Route path="/Admin" element={<DashboardAdmin />} />
          <Route path="/Product" element={<ProductCatalog />} />
          <Route path="/ContactUs" element={<HubungiKami />} />
          
          {/* Corrected the route definition */}
          <Route path="/product/:nie" element={<ProductDetail />} />
        </Route>

        <Route path="/LoginGuest" element={<LoginUser />} />
        <Route path="/DaftarAkun" element={<DaftarAkunUser />} />
        <Route path="/Confirmation" element={<WaitingForConfirmation />} />
      </Routes>
    </Suspense>
  );
<<<<<<< HEAD
>>>>>>> dffc6fe50879b7c7af6adde7bffd03d50664c125
=======

>>>>>>> 083722e69fbf5ba7b8e08cf17cb23b18b39a0c63
}

export default App;
