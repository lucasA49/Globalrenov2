import { Outlet } from "react-router-dom";
import { AuthProvider } from "../contexts/AuthAdminContext";

// La connexion admin n'est chargée que sur /admin, pas pour les visiteurs du site.
export default function AdminRoot() {
  return (
    <AuthProvider>
      <Outlet />
    </AuthProvider>
  );
}
