import React, { useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import { Toaster } from "react-hot-toast";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Footer from "./components/footer/Footer";
import Home from "./pages/home/Home";
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";
import ForgetPassword from "./pages/auth/ForgetPassword";
import ResetPassword from "./pages/auth/ResetPassword";
import Dashboard from "./pages/admin/Dashboard";
import Contact from "./pages/admin/Contact";
import Call from "./pages/admin/Call";
import Task from "./pages/admin/Task";
import ProtectedRoutes from "./components/protectedroutes/ProtectedRoutes";
import Account from "./pages/admin/Account";
import Deal from "./pages/admin/Deal";
import Product from "./pages/admin/Product";
import DealsDetails from "./pages/admin/DealsDetails";
import ContactDetails from "./pages/admin/ContactDetails";
import CallDetails from "./pages/admin/CallDetails";
import TaskDetails from "./pages/admin/TaskDetails";

const App = () => {
  useEffect(() => {
    require("bootstrap/dist/js/bootstrap.bundle.min.js");
  }, []);
  return (
    <Router>
      <>
        <Toaster position="top-right" />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/forget/password" element={<ForgetPassword />} />
          <Route path="/reset/password" element={<ResetPassword />} />

          <Route
            path="/dashboard"
            element={
              <ProtectedRoutes>
                <Dashboard />
              </ProtectedRoutes>
            }
          />
          <Route
            path="/contact"
            element={
              <ProtectedRoutes>
                <Contact />
              </ProtectedRoutes>
            }
          />
          <Route
            path="/call"
            element={
              <ProtectedRoutes>
                <Call />
              </ProtectedRoutes>
            }
          />
          <Route
            path="/task"
            element={
              <ProtectedRoutes>
                <Task />
              </ProtectedRoutes>
            }
          />

          <Route
            path="/account"
            element={
              <ProtectedRoutes>
                <Account />
              </ProtectedRoutes>
            }
          />

          <Route
            path="/deal"
            element={
              <ProtectedRoutes>
                <Deal />
              </ProtectedRoutes>
            }
          />

          <Route
            path="/product"
            element={
              <ProtectedRoutes>
                <Product />
              </ProtectedRoutes>
            }
          />
          <Route
            path="/deal/details"
            element={
              <ProtectedRoutes>
                <DealsDetails />
              </ProtectedRoutes>
            }
          />
          <Route
            path="/contact/details"
            element={
              <ProtectedRoutes>
                <ContactDetails />
              </ProtectedRoutes>
            }
          />

          <Route
            path="/call/details"
            element={
              <ProtectedRoutes>
                <CallDetails />
              </ProtectedRoutes>
            }
          />
            <Route
            path="/task/details"
            element={
              <ProtectedRoutes>
                <TaskDetails />
              </ProtectedRoutes>
            }
          />
        </Routes>

        {/* <Footer /> */}
      </>
    </Router>
  );
};

export default App;
