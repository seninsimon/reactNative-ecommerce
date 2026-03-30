// src/hooks/useAuth.ts
import { useMutation } from "@tanstack/react-query";
import { loginUser, registerUser } from "../api/auth";
import { router } from "expo-router";
import { useAuthContext } from "../context/AuthContext";



export const useLogin = () => {
  const { login } = useAuthContext()
  return useMutation({
    mutationFn: loginUser,
    onSuccess: async (response) => {
      const token = response.data.token
      await login(token)

      router.replace("/");
    },
  });
};

export const useRegister = () => {
  return useMutation({
    mutationFn: registerUser,
    onSuccess: () => {
      router.push("/login");
    },
  });
};