import Home from "./pages/Home";
import { Routes, Route } from "react-router-dom";
import Layout from "./components/layout/Layout";
import NotFound from "./pages/NotFound";
import Login from "./pages/Login";
import Register from "./pages/Register";
// Here now we use routing properly.
// Using Routes and Route from "react-router-dom"
import { useEffect } from "react";
import { api } from "./api/client";
import ProtectedRoute from "./routes/ProtectedRoute";
import Dashboard from './pages/Dashboard';
import GuestRoute from "./routes/GuestRoute";
import Students from "./pages/Students";
import RoleRoute from "./routes/RoleRoute";
import AdminUsers from "./pages/AdminUsers"

export default function App() {
  useEffect(() => {
    api("/health").then(console.log).catch(console.error);
  }, []);

  return (
    <Routes>
      <Route element={<Layout />}>
        {/*yo jun path xa naam home vako yo sable herna pauxa so yesma kunai kisim ko protection */}
        <Route path="/" element={<Home />} />
        {/*Login ra register guest haru ko lagi ho athawa possible users ko lagi, athawa yesto  */}
        <Route element={<GuestRoute />}>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
        </Route>
        <Route element={<ProtectedRoute />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/students" element={<Students/>}/>
          <Route element={<RoleRoute roles={["admin"]} />}>
            <Route path="/admin/users" element={<AdminUsers />} />
          </Route>
        </Route>
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}