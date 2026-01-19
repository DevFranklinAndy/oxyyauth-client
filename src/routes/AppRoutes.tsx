import { createBrowserRouter } from "react-router";
import { lazy } from "react";
import AuthLayout from "../layout/AuthLayout";
import RootLayout from "../layout/RootLayout";
import RootErrorBoundary from "../pages/errors/RootErrorBoundary";
import ProtectRoute from "./ProtectRoute";
import IntentGuardRoutes from "./IntentGuardRoutes";
const App = lazy(() => import("../App"));
const Register = lazy(() => import("../pages/auth/Register"));
const Login = lazy(() => import("../pages/auth/Login"));
const Otp = lazy(() => import("../pages/auth/Otp"));
const ForgotPassword = lazy(() => import("../pages/auth/ForgotPassword"));
const ResetPassword = lazy(() => import("../pages/auth/ResetPassword"));
const NotFound = lazy(() => import("../pages/errors/NotFound"));

const AppRoutes = createBrowserRouter([
  {
    Component: RootLayout,
    ErrorBoundary: RootErrorBoundary,
    children: [
      {
        path: "/",
        Component: () => (
          <ProtectRoute>
            <App />
          </ProtectRoute>
        ),
      },
      {
        Component: AuthLayout,
        children: [
          { path: "register", Component: Register },
          { path: "login", Component: Login },
          {
            path: "otp/:token",
            Component: () => (
              <IntentGuardRoutes>
                <Otp />
              </IntentGuardRoutes>
            ),
          },
          { path: "forgot-password", Component: ForgotPassword },
          {
            path: "reset-password/:token",
            Component: () => (
              <IntentGuardRoutes>
                <ResetPassword />
              </IntentGuardRoutes>
            ),
          },
        ],
      },
      { path: "*", Component: NotFound },
    ],
  },
]);

export default AppRoutes;
