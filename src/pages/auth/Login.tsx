import { Link, useNavigate } from "react-router";
import AuthInfo from "../../components/auth/AuthInfo";
import FormInput from "../../components/auth/FormInput";
import Container from "../../components/Container";
import Button from "../../components/Button";
import IntroBg from "../../components/IntroBg";
import { Check } from "lucide-react";
import { useForm } from "react-hook-form";
import type { LoginFormValues } from "../../utils/interface";
import { useLogin } from "../../hooks/useAuthService";
import { useEffect } from "react";

const REMEMBER_KEY = "remembered_email";

const Login = () => {
  const navigate = useNavigate();
  const {
    register,
    formState: { errors },
    handleSubmit,
    setValue,
  } = useForm<LoginFormValues>();
  const { login, isPending } = useLogin();

  const onLogin = (loginInfo: LoginFormValues) => {
    if (loginInfo.rememberMe)
      localStorage.setItem(REMEMBER_KEY, loginInfo.email);
    else localStorage.removeItem(REMEMBER_KEY);
    login(loginInfo, { onSuccess: () => navigate("/") });
  };

  useEffect(() => {
    const savedEmail = localStorage.getItem(REMEMBER_KEY);
    if (!savedEmail) return;
    setValue("email", savedEmail);
    setValue("rememberMe", true);
  }, [setValue]);
  return (
    <>
      <IntroBg
        heading="Welcome back!"
        description="We are glad to see you again! Get access to your Orders, Wishlist and Recommendations."
      />
      <Container>
        <h2 className="text-[2.8rem] font-semibold mb-10">Log In</h2>
        <form onSubmit={handleSubmit(onLogin)} className="grid gap-8">
          <FormInput
            disabled={isPending}
            label="Email Address"
            type="email"
            placeholder="Enter your email"
            {...register("email", {
              required: "Please enter your email address",
              pattern: {
                value: /\S+@\S+\.\S+/,
                message: "Please enter a valid email address",
              },
            })}
            error={errors.email?.message}
          />
          <FormInput
            disabled={isPending}
            label="Password"
            type="password"
            placeholder="Enter password"
            {...register("password", {
              required: "Please enter your password",
            })}
          />
          <div className="text-grey-light flex items-center justify-between max-custom-mobile:text-[1.3rem]">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                className="peer hidden"
                {...register("rememberMe")}
              />
              <span className="h-6.5 w-6.5 rounded border border-border peer-checked:bg-blue peer-checked:border-blue peer-checked:ring-4 ring-blue/50 transition mr-2 flex items-center justify-center text-white">
                <Check />
              </span>
              <span>Remember Me</span>
            </label>
            <Link
              to="/forgot-password"
              className="underline text-blue hover:text-blue-hover transition-all duration-300"
            >
              Forgot Password?
            </Link>
          </div>
          <Button disabled={isPending}>
            {isPending ? "Loading..." : "Login"}
          </Button>
          <AuthInfo
            text="Don't have an account?"
            link="/register"
            label="Sign Up"
          />
        </form>
      </Container>
    </>
  );
};
export default Login;
