import type { ReactNode } from "react";

const Button = ({
  children,
  disabled = false,
}: {
  children: ReactNode;
  disabled: boolean;
}) => {
  return (
    <button
      disabled={disabled}
      type="submit"
      className="font-medium text-white bg-blue py-[1.4rem] px-[3.2rem] rounded-lg hover:bg-blue-hover transition-all duration-500 mt-5"
    >
      {children}
    </button>
  );
};
export default Button;
