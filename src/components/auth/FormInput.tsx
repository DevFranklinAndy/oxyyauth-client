import { forwardRef, type InputHTMLAttributes } from "react";

interface FormInputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
}

const FormInput = forwardRef<HTMLInputElement, FormInputProps>(
  ({ label, error, ...props }, ref) => {
    return (
      <div className="grid gap-3">
        <label className="text-grey">{label}</label>
        <input
          ref={ref}
          {...props}
          className={`text-grey border p-6 rounded-lg focus:border-transparent focus:outline-1 ${error ? "border-red-500 outline-red-500 shadow-[0_0_8px_rgba(220,53,69,.5)]" : "border-border outline-border-2 focus:shadow-[0_0_8px_rgba(128,189,255,.5)]"}  transition-all duration-300`}
        />
        {error && (
          <span className="text-rose-500 mt-2 inline-block">{error}</span>
        )}
      </div>
    );
  },
);
export default FormInput;
