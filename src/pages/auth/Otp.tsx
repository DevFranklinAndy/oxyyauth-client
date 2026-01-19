import Container from "../../components/Container";
import Button from "../../components/Button";
import IntroBg from "../../components/IntroBg";
import {
  useRef,
  type ClipboardEvent,
  type FormEvent,
  type KeyboardEvent,
} from "react";
import { useNavigate, useParams } from "react-router";
import { Controller, useForm } from "react-hook-form";
import {
  useEmailVerifyWithOtp,
  useResendOtpCode,
} from "../../hooks/useAuthService";
import { jwtDecode } from "jwt-decode";

interface OtpFormValues {
  otp: string[];
}

const Otp = () => {
  const navigate = useNavigate();
  const { token } = useParams();
  const otpArray = Array(6).fill("");
  const inputRefs = useRef(otpArray);
  const { control, handleSubmit, reset, setValue } = useForm<OtpFormValues>({
    defaultValues: { otp: otpArray },
  });
  const { isPending, verifyWithOtp } = useEmailVerifyWithOtp();
  const { isResending, resendOtp } = useResendOtpCode();

  const onEmailVerifyWithOtp = (data: OtpFormValues) =>
    verifyWithOtp(
      { otp: data.otp.join(""), otpToken: token! },
      {
        onSuccess: () => {
          reset();
          navigate("/login");
        },
      },
    );

  const payload = jwtDecode<{ id: string }>(token!);
  const onResendOtp = () => resendOtp(payload.id);

  const handleInput = (e: FormEvent<HTMLInputElement>, index: number) => {
    if (
      e.currentTarget.value.length > 0 &&
      index < inputRefs.current.length - 1
    )
      inputRefs.current[index + 1].focus();
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>, index: number) => {
    if (e.key === "Backspace" && e.currentTarget.value === "" && index > 0)
      inputRefs.current[index - 1].focus();
    console.log(e.currentTarget.value);
  };

  const handlePaste = (e: ClipboardEvent) => {
    const paste = e.clipboardData.getData("text");
    console.log(paste);
    const pasteArray = paste.split("");
    pasteArray.forEach((char, index) => {
      if (inputRefs.current[index]) {
        // inputRefs.current[index].value = char;
        setValue(`otp.${index}`, char);
        inputRefs.current[index].focus();
      }
    });
  };
  return (
    <>
      <IntroBg
        heading="We care about your account security."
        description="We are glad to see you again! Get access to your Orders, Wishlist and Recommendations."
      />
      <Container onPaste={handlePaste}>
        <h2 className="text-[2.8rem] font-semibold mb-10">Validate OTP</h2>
        <p className="text-grey-light my-10">
          Please enter the OTP (one time password) to verify your account. A
          Code has been sent to *******179
        </p>
        <form
          className="grid gap-8"
          onSubmit={handleSubmit(onEmailVerifyWithOtp)}
        >
          <div className="flex gap-5 max-custom-tablet-sm:gap-2">
            {otpArray.map((_, index) => (
              <Controller
                name={`otp.${index}`}
                key={index}
                control={control}
                render={({ field }) => (
                  <input
                    {...field}
                    key={index}
                    ref={(e) => {
                      inputRefs.current[index] = e;
                    }}
                    onInput={(e) => handleInput(e, index)}
                    onKeyDown={(e) => handleKeyDown(e, index)}
                    maxLength={1}
                    type="text"
                    className=" text-grey border-border border p-6 max-custom-tablet-md:px-2 rounded-lg focus:border-transparent focus:shadow-[0_0_8px_rgba(128,189,255,.5)] focus:outline-1 outline-border-2 transition-all duration-300 w-full text-center"
                  />
                )}
              />
            ))}
          </div>
          <Button disabled={isPending}>
            {isPending ? "Loading..." : "Verify"}
          </Button>
          <p className="text-grey-light text-center">
            Not received your code?{" "}
            <button
              onClick={onResendOtp}
              className="underline hover:text-blue-hover text-blue transition-all duration-300"
            >
              {isResending ? "Resending..." : "Resend code"}
            </button>
          </p>
        </form>
      </Container>
    </>
  );
};
export default Otp;
