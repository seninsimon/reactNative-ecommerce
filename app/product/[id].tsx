import {
  View,
  Text,
  Image,
  ScrollView,
  Dimensions,
  ActivityIndicator,
  TouchableOpacity,
} from "react-native";
import { useLocalSearchParams } from "expo-router";
import { useProduct } from "@/src/hooks/useProducts";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
import { useState } from "react";

const { width } = Dimensions.get("window");

export default function ProductDetails() {
  const { id } = useLocalSearchParams();
  const { data: product, isLoading } = useProduct(id as string);

  const [activeIndex, setActiveIndex] = useState(0);
  const insets = useSafeAreaInsets();

  if (isLoading) {
    return (
      <SafeAreaView style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <ActivityIndicator size="large" />
      </SafeAreaView>
    );
  }

  if (!product) {
    return (
      <SafeAreaView style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <Text>Product not found</Text>
      </SafeAreaView>
    );
  }

  const title = product.title || product.Title || product.name || "No Title";
  const price = product.price || product.Price || 0;

  const rawDesc = product.description || product.Description || "";
  const description =
    typeof rawDesc === "string"
      ? rawDesc.replace(/<[^>]+>/g, "")
      : "No description available";

  const images =
    product.images?.length
      ? product.images
      : product.Images?.length
      ? product.Images
      : product.image
      ? [product.image]
      : product.Image
      ? [product.Image]
      : [];

  const BASE_URL =
    process.env.EXPO_PUBLIC_BASE_URL || "http://192.168.1.8:5000";

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#F9FAFB" }}>
      
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingBottom: 120, // 👈 prevents overlap with buttons
        }}
      >
        {/* 🖼 Image Slider */}
        <ScrollView
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          onScroll={(e) => {
            const index = Math.round(
              e.nativeEvent.contentOffset.x / width
            );
            setActiveIndex(index);
          }}
          scrollEventThrottle={16}
        >
          {images.length > 0 ? (
            images.map((img: string, index: number) => (
              <Image
                key={index}
                source={{ uri: `${BASE_URL}${img}` }}
                style={{
                  width,
                  height: 300,
                  backgroundColor: "#fff",
                }}
                resizeMode="contain"
              />
            ))
          ) : (
            <View
              style={{
                width,
                height: 300,
                justifyContent: "center",
                alignItems: "center",
                backgroundColor: "#fff",
              }}
            >
              <Text>No Image</Text>
            </View>
          )}
        </ScrollView>

        {/* 🔵 Dots */}
        <View style={{ flexDirection: "row", justifyContent: "center", marginTop: 8 }}>
          {images.map((_: any, i: number) => (
            <View
              key={i}
              style={{
                width: 8,
                height: 8,
                borderRadius: 4,
                marginHorizontal: 4,
                backgroundColor: i === activeIndex ? "#1F2937" : "#D1D5DB",
              }}
            />
          ))}
        </View>

        {/* 📦 Product Info */}
        <View style={{ marginTop: 12, backgroundColor: "#fff", padding: 16 }}>
          <Text style={{ fontSize: 16, fontWeight: "600", color: "#1F2937" }}>
            {title}
          </Text>

          <Text
            style={{
              marginTop: 8,
              fontSize: 22,
              fontWeight: "700",
              color: "#1F2937",
            }}
          >
            ₹{price}
          </Text>
        </View>

        {/* 📝 Description */}
        <View style={{ marginTop: 12, backgroundColor: "#fff", padding: 16 }}>
          <Text style={{ fontSize: 16, fontWeight: "600", color: "#1F2937" }}>
            Description
          </Text>

          <Text
            style={{
              marginTop: 8,
              fontSize: 14,
              color: "#6B7280",
              lineHeight: 20,
            }}
          >
            {description}
          </Text>
        </View>
      </ScrollView>

      {/* 🛒 Bottom Buttons (FIXED ABOVE TABS) */}
      <View
        style={{
          position: "absolute",
          bottom: insets.bottom + 60, // 👈 KEY FIX (above tab bar)
          width: "100%",
          flexDirection: "row",
          backgroundColor: "#fff",
          borderTopWidth: 1,
          borderColor: "#E5E7EB",
        }}
      >
        <TouchableOpacity
          style={{
            flex: 1,
            padding: 16,
            alignItems: "center",
            backgroundColor: "#F59E0B",
          }}
        >
          <Text style={{ color: "#fff", fontWeight: "600" }}>
            Add to Cart
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={{
            flex: 1,
            padding: 16,
            alignItems: "center",
            backgroundColor: "#FB641B",
          }}
        >
          <Text style={{ color: "#fff", fontWeight: "600" }}>
            Buy Now
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}