import { Stack } from "expo-router";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { StatusBar } from "expo-status-bar";
import { View } from "react-native";

import CommonHeader from "@/src/components/CommonHeader";
import { CartProvider } from "@/src/context/CartContext";
import { AuthProvider } from "@/src/context/AuthContext"; // ✅ ADD THIS

const queryClient = new QueryClient();

export default function RootLayout() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider> 
        <CartProvider>
          <StatusBar style="dark" />
          <View style={{ flex: 1 }}>
            <CommonHeader />
            <Stack screenOptions={{ headerShown: false }} />
          </View>
        </CartProvider>
      </AuthProvider>
    </QueryClientProvider>
  );
}