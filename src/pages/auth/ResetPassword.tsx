import FormInput from "../../components/auth/FormInput";
import Container from "../../components/Container";
import Button from "../../components/Button";
import IntroBg from "../../components/IntroBg";
import { useNavigate, useParams } from "react-router";
import { useForm } from "react-hook-form";
import type { User } from "../../utils/interface";
import { useResetPassword } from "../../hooks/useAuthService";

const ResetPassword = () => {
  const navigate = useNavigate();
  const { token } = useParams();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<User>();
  const { isPending, resetPassword } = useResetPassword();

  const onResetPassword = (user: User) =>
    resetPassword(
      { resetToken: token!, user },
      { onSuccess: () => navigate("/login") },
    );

  return (
    <>
      <IntroBg
        heading="OTP Validated"
        description="Successful One Time Password verification, type in your new password."
      />
      <Container>
        <h2 className="text-[2.8rem] font-semibold mb-10">New Password</h2>
        <form onSubmit={handleSubmit(onResetPassword)} className="grid gap-8">
          <FormInput
            disabled={isPending}
            label="Password"
            type="password"
            placeholder="Enter new password"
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
            {isPending ? "Loading..." : "Reset"}
          </Button>
        </form>
      </Container>
    </>
  );
};
export default ResetPassword;
