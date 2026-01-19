import type { ReactNode } from "react";
import { jwtDecode } from "jwt-decode";
import { Navigate, useParams } from "react-router";

const now = (): number => Date.now();

const IntentGuardRoutes = ({ children }: { children: ReactNode }) => {
  const { token } = useParams();
  console.log(token);
  let isValid = true;

  if (!token) isValid = false;
  else {
    try {
      const decode = jwtDecode(token);
      console.log(decode);
      const isExpired = decode.exp! * 1000 < now();

      if (isExpired) isValid = false;
    } catch {
      isValid = false;
    }
  }

  if (!isValid) return <Navigate to="/login" replace />;

  return children;
};
export default IntentGuardRoutes;
