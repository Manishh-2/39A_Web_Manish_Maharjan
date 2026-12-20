import { Outlet } from "react-router-dom";
import { useAuth } from "../hooks/UseAuth";
import Forbidden from "../pages/Forbidden";
export default function RoleRoute({ roles }) {
  const { user } = useAuth();
  if (!user || !roles.includes(user.role)) {
    return <Forbidden />;
  }
  return <Outlet />;
}
