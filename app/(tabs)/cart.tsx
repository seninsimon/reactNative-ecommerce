import {
  View,
  Text,
  FlatList,
  Image,
  TouchableOpacity,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useCart } from "@/src/context/CartContext";
import { router } from "expo-router";
import { useAuthContext } from "@/src/context/AuthContext";

export default function Cart() {
  const { items, removeFromCart, updateQuantity } = useCart();
  const { token } = useAuthContext(); // ✅ get auth state

  const BASE_URL = process.env.EXPO_PUBLIC_BASE_URL;

  const total = items.reduce(
    (sum: number, item: any) => sum + item.price * item.quantity,
    0
  );

  if (items.length === 0) {
    return (
      <View
        style={{
          flex: 1,
          justifyContent: "center",
          alignItems: "center",
          backgroundColor: "#F9FAFB",
        }}
      >
        <Text style={{ fontSize: 16, color: "#6B7280" }}>
          Your cart is empty 🛒
        </Text>
      </View>
    );
  }

  return (
    <View style={{ flex: 1, backgroundColor: "#F9FAFB" }}>
      {/* CART LIST */}
      <FlatList
        data={items}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ padding: 12 }}
        renderItem={({ item }) => (
          <View
            style={{
              flexDirection: "row",
              backgroundColor: "#fff",
              borderRadius: 8,
              padding: 12,
              marginBottom: 12,
              alignItems: "center",
            }}
          >
            {/* IMAGE */}
            <Image
              source={{
                uri: `${BASE_URL}${item.image}`,
              }}
              style={{
                width: 80,
                height: 80,
                borderRadius: 8,
                backgroundColor: "#f3f4f6",
              }}
              resizeMode="contain"
            />

            {/* INFO */}
            <View style={{ flex: 1, marginLeft: 12 }}>
              <Text
                numberOfLines={2}
                style={{
                  fontSize: 14,
                  fontWeight: "600",
                  color: "#1F2937",
                }}
              >
                {item.title}
              </Text>

              <Text
                style={{
                  marginTop: 4,
                  fontSize: 16,
                  fontWeight: "700",
                  color: "#1F2937",
                }}
              >
                ₹{item.price}
              </Text>

              {/* QUANTITY */}
              <View
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                  marginTop: 8,
                }}
              >
                <TouchableOpacity
                  onPress={() => {
                    if (item.quantity > 1) {
                      updateQuantity(item.id, item.quantity - 1);
                    } else {
                      removeFromCart(item.id);
                    }
                  }}
                  style={{
                    width: 28,
                    height: 28,
                    borderRadius: 6,
                    backgroundColor: "#E5E7EB",
                    justifyContent: "center",
                    alignItems: "center",
                  }}
                >
                  <Text>-</Text>
                </TouchableOpacity>

                <Text style={{ marginHorizontal: 10, fontWeight: "600" }}>
                  {item.quantity}
                </Text>

                <TouchableOpacity
                  onPress={() =>
                    updateQuantity(item.id, item.quantity + 1)
                  }
                  style={{
                    width: 28,
                    height: 28,
                    borderRadius: 6,
                    backgroundColor: "#E5E7EB",
                    justifyContent: "center",
                    alignItems: "center",
                  }}
                >
                  <Text>+</Text>
                </TouchableOpacity>
              </View>
            </View>

            {/* REMOVE */}
            <TouchableOpacity onPress={() => removeFromCart(item.id)}>
              <Text style={{ color: "#EF4444", fontWeight: "600" }}>
                Remove
              </Text>
            </TouchableOpacity>
          </View>
        )}
      />

      {/* BOTTOM BAR */}
      <View
        style={{
          borderTopWidth: 1,
          borderColor: "#E5E7EB",
          padding: 16,
          backgroundColor: "#fff",
        }}
      >
        <Text style={{ fontSize: 16, fontWeight: "600" }}>
          Total: ₹{total.toLocaleString()}
        </Text>

        {/* ✅ CHECKOUT BUTTON */}
        <TouchableOpacity
          onPress={() => {
            if (!token) {
              // 🔥 not logged in → go to login
              router.push({
                pathname: "/login",
                params: { redirect: "/address" },
              });
            } else {
  
              router.push("/address");
            }
          }}
          style={{
            marginTop: 10,
            backgroundColor: "#FB641B",
            padding: 14,
            borderRadius: 8,
            alignItems: "center",
          }}
        >
          <Text style={{ color: "#fff", fontWeight: "600" }}>
            Checkout
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}