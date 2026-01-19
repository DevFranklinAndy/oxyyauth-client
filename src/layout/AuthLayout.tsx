import { Outlet } from "react-router";

const AuthLayout = () => {
  return (
    <div className="h-full w-full grid grid-cols-2 max-custom-tablet-sm:grid-cols-1">
      <Outlet />
    </div>
  );
};
export default AuthLayout;
