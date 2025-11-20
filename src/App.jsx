import React, { useContext } from "react";
import { Routes, Route, useLocation, Navigate } from "react-router-dom";
import Home from "./pages/Home";
import Hotels from "./pages/Hotels";
import Rooms from "./pages/Rooms";
import SingleRoom from "./pages/SingleRoom";
import Signup from "./pages/Signup";
import Login from "./pages/Login";
import About from "./pages/About";
import MyBookings from "./pages/MyBookings";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import { Toaster } from "react-hot-toast";
import { AppContext } from "./context/AppContext";

import OwnerLayout from "./pages/owner/OwnerLayout";
import AllHotels from "./pages/owner/AllHotels";
import RegisterHotel from "./pages/owner/RegisterHotel";
import AllRooms from "./pages/owner/AllRooms";
import AddRoom from "./pages/owner/AddRoom";
import Bookings from "./pages/owner/Bookings";

const App = () => {
  const location = useLocation();
  const { owner } = useContext(AppContext);

  // Owner pages me navbar/footer hide
  const hideNavAndFooter = location.pathname.startsWith("/owner");

  return (
    <div>
      <Toaster />

      {!hideNavAndFooter && <Navbar />}

      <Routes>

        {/* PUBLIC ROUTES */}
        <Route path="/" element={<Home />} />
        <Route path="/hotels" element={<Hotels />} />
        <Route path="/rooms" element={<Rooms />} />
        <Route path="/room/:id" element={<SingleRoom />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />
        <Route path="/about" element={<About />} />
        <Route path="/my-booking" element={<MyBookings />} />

        {/* OWNER LOGIN (Separate) */}
        <Route path="/owner/login" element={<Login />} />

        {/* OWNER PROTECTED ROUTES */}
        <Route
          path="/owner"
          element={
            owner ? <OwnerLayout /> : <Navigate to="/owner/login" replace />
          }
        >
          <Route index element={<AllHotels />} />
          <Route path="register-hotel" element={<RegisterHotel />} />
          <Route path="rooms" element={<AllRooms />} />
          <Route path="add-room" element={<AddRoom />} />
          <Route path="bookings" element={<Bookings />} />
        </Route>

      </Routes>

      {!hideNavAndFooter && <Footer />}
    </div>
  );
};

export default App;
