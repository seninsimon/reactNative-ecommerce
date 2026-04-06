import axios, { AxiosError } from "axios";
import AsyncStorage from "@react-native-async-storage/async-storage"; 

export const api = axios.create({
  baseURL: process.env.EXPO_PUBLIC_API_URL,
  timeout: 10000,
});

api.interceptors.request.use(
  async (config: any) => {
    const token = await AsyncStorage.getItem("token"); 

    if (token) {
      config.headers = {
        ...config.headers,
        Authorization: `Bearer ${token}`, 
      };
    }

    console.log("📤 REQUEST:");
    console.log("URL:", config.baseURL + config.url);
    console.log("METHOD:", config.method);
    console.log("HEADERS:", config.headers);
    console.log("PARAMS:", config.params);
    console.log("DATA:", config.data);

    return config;
  },
  (error) => {
    console.log("REQUEST ERROR:", error);
    return Promise.reject(error);
  }
);


api.interceptors.response.use(
  (response) => {
    console.log("RESPONSE:");
    console.log("URL:", response.config.url);
    console.log("STATUS:", response.status);
    console.log("DATA:", response.data);

    return response;
  },
  (error: AxiosError<any>) => {
    console.log("RESPONSE ERROR");

    if (error.response) {
      console.log("STATUS:", error.response.status);
      console.log("DATA:", error.response.data);
    } else if (error.request) {
      console.log("NO RESPONSE:", error.request);
    } else {
      console.log("ERROR MESSAGE:", error.message);
    }

    const message =
      error.response?.data?.message ||
      error.message ||
      "Something went wrong";

    return Promise.reject(new Error(message));
  }
);