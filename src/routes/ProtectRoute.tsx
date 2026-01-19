import type { ReactNode } from "react";
import FullPageLoader from "../components/FullPageLoader";
import { useUser } from "../hooks/useAuthService";
import { Navigate } from "react-router";

const ProtectRoute = ({ children }: { children: ReactNode }) => {
  const { user, isPending } = useUser();

  if (isPending) return <FullPageLoader />;

  if (!user) return <Navigate to="/login" replace />;

  return children;
};
export default ProtectRoute;
