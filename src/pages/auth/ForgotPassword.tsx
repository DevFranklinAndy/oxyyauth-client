import AuthInfo from "../../components/auth/AuthInfo";
import FormInput from "../../components/auth/FormInput";
import Container from "../../components/Container";
import Button from "../../components/Button";
import IntroBg from "../../components/IntroBg";
import { useForm } from "react-hook-form";
import type { User } from "../../utils/interface";
import { useForgotPassword } from "../../hooks/useAuthService";

const ForgotPassword = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<User>();
  const { forgotPassword, isPending } = useForgotPassword();

  const onForgotPassword = (data: User) =>
    forgotPassword(data, { onSuccess: () => reset() });
  return (
    <>
      <IntroBg
        heading="Don't worry,"
        description="We are here help you to recover your password."
      />

      <Container>
        <h2 className="text-[2.8rem] font-semibold">Reset Password</h2>
        <p className="text-grey-light my-10">
          Enter the email address or mobile number associated with your account.
        </p>

        <form onSubmit={handleSubmit(onForgotPassword)} className="grid gap-8">
          <FormInput
            disabled={isPending}
            label="Email or Mobile Number"
            type="email"
            placeholder="Enter Email or Mobile Number"
            {...register("email", {
              required: "Please enter your email address",
              pattern: {
                message: "Please enter a valid email address",
                value: /\S+@\S+\.\S+/,
              },
            })}
            error={errors.email?.message}
          />
          <Button disabled={isPending}>
            {isPending ? "Loading..." : "Continue"}
          </Button>
          <AuthInfo text="Return to" link="/login" label="Log in" />
        </form>
      </Container>
    </>
  );
};
export default ForgotPassword;
