import React, { useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import { Toaster } from "react-hot-toast";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import ErrorBoundary from "./utils/errorBoundary";
import ComingSoon from "./pages/ComingSoon";

const App = () => {
  useEffect(() => {
    require("bootstrap/dist/js/bootstrap.bundle.min.js");
  }, []);

  return (
    <Router>
      <ErrorBoundary>
        <>
          <Toaster position="top-right" />
          <Routes>
            <Route path="*" element={<ComingSoon />} />
          </Routes>
        </>
      </ErrorBoundary>
    </Router>
  );
};

export default App;