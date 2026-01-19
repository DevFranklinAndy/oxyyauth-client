import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  emailVerifyWithOtpApi,
  forgotPasswordApi,
  getLoggedInUserApi,
  loginApi,
  logoutApi,
  registerApi,
  resendOtpCodeApi,
  resetPasswordApi,
} from "../services/authService";
import { toast } from "react-toastify";
import { useNavigate } from "react-router";

export const useRegister = () => {
  const { mutate: register, isPending } = useMutation({
    mutationFn: registerApi,
    onSuccess: (res) => toast.success(res.message),
    onError: (err) => toast.error(err.message),
  });

  return { register, isPending };
};

export const useEmailVerifyWithOtp = () => {
  const { mutate: verifyWithOtp, isPending } = useMutation({
    mutationFn: emailVerifyWithOtpApi,
    onSuccess: (res) => toast.success(res.message),
    onError: (err) => toast.error(err.message),
  });

  return { verifyWithOtp, isPending };
};

export const useResendOtpCode = () => {
  const { mutate: resendOtp, isPending: isResending } = useMutation({
    mutationFn: resendOtpCodeApi,
    onSuccess: (res) => toast.success(res.message),
    onError: (err) => toast.error(err.message),
  });

  return { resendOtp, isResending };
};

export const useLogin = () => {
  const { mutate: login, isPending } = useMutation({
    mutationFn: loginApi,
    onSuccess: (res) => toast.success(res.message),
    onError: (err) => toast.error(err.message),
  });

  return { login, isPending };
};

export const useUser = () => {
  const {
    isPending,
    data: user,
    error,
    isError,
  } = useQuery({
    queryKey: ["userKey"],
    queryFn: getLoggedInUserApi,
    retry: false,
  });

  return { isPending, user, isError, error };
};

export const useForgotPassword = () => {
  const { isPending, mutate: forgotPassword } = useMutation({
    mutationFn: forgotPasswordApi,
    onSuccess: (res) => toast.success(res.message),
    onError: (err) => toast.error(err.message),
  });

  return { isPending, forgotPassword };
};

export const useResetPassword = () => {
  const { isPending, mutate: resetPassword } = useMutation({
    mutationFn: resetPasswordApi,
    onSuccess: (res) => toast.success(res.message),
    onError: (err) => toast.error(err.message),
  });

  return { isPending, resetPassword };
};

export const useLogout = () => {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const { mutate: logout, isPending } = useMutation({
    mutationFn: logoutApi,
    onSuccess: (res) => {
      queryClient.removeQueries();
      toast.success(res.message);
      navigate("/login", { replace: true });
    },

    onError: (err) => toast.error(err.message),
  });

  return { logout, isPending };
};
