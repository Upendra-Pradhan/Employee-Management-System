import Header from "./components/Header";
import Footer from "./components/Footer";
import ListEmployee from "./components/ListEmployee";
import Employee from "./components/Employee";
import Login from "./pages/Login";
import Dashboard from "./components/Dashboard";
import PrivateRoute from "./utils/PrivateRoute";

import { BrowserRouter, Routes, Route } from "react-router-dom";
import 'bootstrap/dist/css/bootstrap.min.css';

function App() {
  return (
    <BrowserRouter>
      <Header />

      <Routes>

        {/* PUBLIC */}
        <Route path="/login" element={<Login />} />

        {/* PROTECTED - USER + ADMIN */}
        <Route path="/employees" element={
          <PrivateRoute allowedRoles={["ROLE_USER", "ROLE_ADMIN"]}>
            <ListEmployee />
          </PrivateRoute>
        } />

        {/* ADMIN ONLY */}
        <Route path="/add-employee" element={
          <PrivateRoute allowedRoles={["ROLE_ADMIN"]}>
            <Employee />
          </PrivateRoute>
        } />

        <Route path="/edit-employee/:id" element={
          <PrivateRoute allowedRoles={["ROLE_ADMIN"]}>
            <Employee />
          </PrivateRoute>
        } />

        <Route path="/dashboard" element={
          <PrivateRoute allowedRoles={["ROLE_ADMIN"]}>
            <Dashboard />
          </PrivateRoute>
        } />

        {/* DEFAULT */}
        <Route path="/" element={<Login />} />

      </Routes>

      <Footer />
    </BrowserRouter>
  );
}

export default App;