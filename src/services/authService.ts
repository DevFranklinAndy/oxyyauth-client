import axios, { AxiosError } from "axios";
import type { LoginFormValues, User } from "../utils/interface";

const API_URL = "http://localhost:5000";

export const registerApi = async (user: User) => {
  try {
    const response = await axios.post(`${API_URL}/api/v1/auth/register`, user);
    return response.data;
  } catch (error) {
    if (error instanceof AxiosError) throw error.response?.data;
    if (error instanceof Error) throw error.message;
  }
};

export const emailVerifyWithOtpApi = async ({
  otp,
  otpToken,
}: {
  otp: string;
  otpToken: string;
}) => {
  try {
    const response = await axios.post(
      `${API_URL}/api/v1/auth/verify-otp/${otpToken}`,
      { otp },
    );

    return response.data;
  } catch (error) {
    if (error instanceof AxiosError) throw error.response?.data;
    if (error instanceof Error) throw error.message;
  }
};

export const resendOtpCodeApi = async (userId: string) => {
  try {
    const response = await axios.post(
      `${API_URL}/api/v1/auth/resend-otp/${userId}`,
    );

    return response.data;
  } catch (error) {
    if (error instanceof AxiosError) throw error.response?.data;
    if (error instanceof Error) throw error.message;
  }
};

export const loginApi = async (user: LoginFormValues) => {
  try {
    const response = await axios.post(
      `${API_URL}/api/v1/auth/login`,
      {
        email: user.email,
        password: user.password,
      },
      { withCredentials: true },
    );

    return response.data;
  } catch (error) {
    if (error instanceof AxiosError) throw error.response?.data;
    if (error instanceof Error) throw error.message;
  }
};

export const getLoggedInUserApi = async () => {
  try {
    const response = await axios.get(`${API_URL}/api/v1/user`, {
      withCredentials: true,
    });
    return response.data.data;
  } catch (error) {
    if (error instanceof AxiosError) throw error.response?.data;
    if (error instanceof Error) throw error.message;
  }
};

export const forgotPasswordApi = async (user: User) => {
  try {
    const response = await axios.post(
      `${API_URL}/api/v1/auth/send-reset-mail`,
      { email: user.email },
    );
    return response.data;
  } catch (error) {
    if (error instanceof AxiosError) throw error.response?.data;
    if (error instanceof Error) throw error.message;
  }
};

export const resetPasswordApi = async ({
  user,
  resetToken,
}: {
  user: User;
  resetToken: string;
}) => {
  try {
    const response = await axios.post(
      `${API_URL}/api/v1/auth/reset-password/${resetToken}`,
      {
        password: user.password,
      },
    );

    return response.data;
  } catch (error) {
    if (error instanceof AxiosError) throw error.response?.data;
    if (error instanceof Error) throw error.message;
  }
};

export const logoutApi = async () => {
  try {
    axios.defaults.withCredentials = true;
    const response = await axios.post(`${API_URL}/api/v1/auth/logout`);

    return response.data;
  } catch (error) {
    if (error instanceof AxiosError) throw error.response?.data;
    if (error instanceof Error) throw error.message;
  }
};
