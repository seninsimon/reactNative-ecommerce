import {
  View,
  TextInput,
  TouchableOpacity,
  FlatList,
  Text,
  ActivityIndicator,
  Platform,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useState, useEffect } from "react";
import { router } from "expo-router";
import { useCart } from "@/src/context/CartContext";

import { useSearchProducts } from "@/src/hooks/useProducts";

export default function CommonHeader() {
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [showDropdown, setShowDropdown] = useState(false);

  // debounce
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search);
    }, 400);

    return () => clearTimeout(timer);
  }, [search]);

  const { data: searchResults, isLoading } = useSearchProducts(debouncedSearch);

  // ✅ CART LOGIC
  const { items } = useCart();
  const cartCount = items.reduce(
    (sum: number, item: any) => sum + item.quantity,
    0
  );

  return (
    <View style={{ zIndex: 100 }}>
      {/* HEADER */}
      <SafeAreaView style={{ backgroundColor: "#2874F0" }}>
        <View style={{ padding: 12 }}>
          <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
            {/* SEARCH */}
            <View style={{ flex: 1 }}>
              <View
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                  backgroundColor: "white",
                  borderRadius: 8,
                  paddingHorizontal: 10,
                  height: 40,
                }}
              >
                <Ionicons name="search" size={18} color="#666" />

                <TextInput
                  placeholder="Search for products..."
                  value={search}
                  onChangeText={(text) => {
                    setSearch(text);
                    setShowDropdown(true);
                  }}
                  onFocus={() => setShowDropdown(true)}
                  onBlur={() => {
                    setTimeout(() => setShowDropdown(false), 150);
                  }}
                  placeholderTextColor="#9CA3AF"
                  style={{
                    flex: 1,
                    padding: 10,
                  }}
                />

                {search.length > 0 && (
                  <TouchableOpacity
                    onPress={() => {
                      setSearch("");
                      setShowDropdown(false);
                    }}
                  >
                    <Ionicons
                      name="close-circle"
                      size={18}
                      color="#9CA3AF"
                    />
                  </TouchableOpacity>
                )}
              </View>

              {/* DROPDOWN */}
              {showDropdown && debouncedSearch.length > 0 && (
                <View
                  style={{
                    marginTop: 6,
                    backgroundColor: "#fff",
                    borderRadius: 8,
                    maxHeight: 250,
                    borderWidth: 1,
                    borderColor: "#E5E7EB",
                    overflow: "hidden",
                    ...Platform.select({
                      ios: {
                        shadowColor: "#000",
                        shadowOffset: { width: 0, height: 2 },
                        shadowOpacity: 0.1,
                        shadowRadius: 4,
                      },
                      android: {
                        elevation: 4,
                      },
                    }),
                  }}
                >
                  {isLoading ? (
                    <ActivityIndicator
                      style={{ padding: 16 }}
                      color="#2874F0"
                    />
                  ) : searchResults?.length === 0 ? (
                    <Text
                      style={{
                        padding: 16,
                        color: "#6B7280",
                        textAlign: "center",
                      }}
                    >
                      No products found
                    </Text>
                  ) : (
                    <FlatList
                      data={searchResults}
                      keyExtractor={(item) => item._id}
                      keyboardShouldPersistTaps="handled"
                      showsVerticalScrollIndicator={false}
                      renderItem={({ item }) => (
                        <TouchableOpacity
                          onPress={() => {
                            setShowDropdown(false);
                            setSearch("");
                            router.push({
                              pathname: "/product/[id]",
                              params: { id: item._id },
                            });
                          }}
                          style={{
                            paddingVertical: 12,
                            paddingHorizontal: 14,
                            borderBottomWidth: 1,
                            borderBottomColor: "#F3F4F6",
                            flexDirection: "row",
                            alignItems: "center",
                          }}
                        >
                          <Ionicons
                            name="search-outline"
                            size={16}
                            color="#9CA3AF"
                          />

                          <Text
                            numberOfLines={1}
                            style={{
                              marginLeft: 10,
                              fontSize: 14,
                              color: "#1F2937",
                              flex: 1,
                            }}
                          >
                            {item.name}
                          </Text>
                        </TouchableOpacity>
                      )}
                    />
                  )}
                </View>
              )}
            </View>

            {/* 🛒 CART WITH BADGE */}
            <View style={{ position: "relative" }}>
              <TouchableOpacity onPress={() => router.push("/cart")}>
                <Ionicons name="cart-outline" size={24} color="white" />
              </TouchableOpacity>

              {cartCount > 0 && (
                <View
                  style={{
                    position: "absolute",
                    top: -6,
                    right: -8,
                    backgroundColor: "#EF4444",
                    borderRadius: 10,
                    minWidth: 18,
                    height: 18,
                    justifyContent: "center",
                    alignItems: "center",
                    paddingHorizontal: 4,
                  }}
                >
                  <Text
                    style={{
                      color: "#fff",
                      fontSize: 10,
                      fontWeight: "600",
                    }}
                  >
                    {cartCount > 99 ? "99+" : cartCount}
                  </Text>
                </View>
              )}
            </View>
          </View>
        </View>
      </SafeAreaView>
    </View>
  );
}