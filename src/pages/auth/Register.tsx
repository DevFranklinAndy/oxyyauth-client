import AuthInfo from "../../components/auth/AuthInfo";
import FormInput from "../../components/auth/FormInput";
import Container from "../../components/Container";
import Button from "../../components/Button";
import IntroBg from "../../components/IntroBg";
import { useForm } from "react-hook-form";
import type { User } from "../../utils/interface";
import { useRegister } from "../../hooks/useAuthService";

const Register = () => {
  const {
    register,
    formState: { errors },
    handleSubmit,
    reset,
  } = useForm<User>();
  const { register: registerUser, isPending } = useRegister();

  const onRegister = (user: User) =>
    registerUser(user, { onSuccess: () => reset() });

  return (
    <>
      <IntroBg
        heading="Looks like you're new here!"
        description="Join our group in few minutes! Sign up with your details to get started"
      />
      <Container>
        <h2 className="text-[2.8rem] font-semibold mb-10">Sign Up</h2>
        <form onSubmit={handleSubmit(onRegister)} className="grid gap-8">
          <FormInput
            disabled={isPending}
            label="Full Name"
            type="text"
            placeholder="Enter your name"
            {...register("fullname", {
              required: "Please enter your full name",
            })}
            error={errors.fullname?.message}
          />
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
              minLength: {
                value: 6,
                message: "Password needs minimum of 6 characters",
              },
            })}
            error={errors.password?.message}
          />
          <Button disabled={isPending}>
            {isPending ? "Loading..." : "Sign Up"}
          </Button>
          <AuthInfo
            text="Already have an account?"
            link="/login"
            label="Log in"
          />
        </form>
      </Container>
    </>
  );
};
export default Register;
