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
import {
  SafeAreaView,
  useSafeAreaInsets,
} from "react-native-safe-area-context";
import { useState } from "react";
import { useCart } from "@/src/context/CartContext";
import { router } from "expo-router";

const { width } = Dimensions.get("window");

export default function ProductDetails() {
  const { id } = useLocalSearchParams();
  const { data: product, isLoading } = useProduct(id as string);
  const insets = useSafeAreaInsets();

  const [activeIndex, setActiveIndex] = useState(0);
  const { addToCart } = useCart();

  if (isLoading) {
    return (
      <SafeAreaView
        style={{ flex: 1, justifyContent: "center", alignItems: "center" }}
      >
        <ActivityIndicator size="large" />
      </SafeAreaView>
    );
  }

  if (!product) {
    return (
      <SafeAreaView
        style={{ flex: 1, justifyContent: "center", alignItems: "center" }}
      >
        <Text>Product not found</Text>
      </SafeAreaView>
    );
  }

  const title = product.title || product.Title || "";
  const price = product.price || product.Price || 0;

  const rawDescription = product.description || product.Description || "";

  const description =
    typeof rawDescription === "string"
      ? rawDescription.replace(/<[^>]+>/g, "")
      : "No description available";

  const images = product.images?.length
    ? product.images
    : product.image
      ? [product.image]
      : [];

  const BASE_URL = process.env.EXPO_PUBLIC_BASE_URL;

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#F9FAFB" }}>
      <ScrollView contentContainerStyle={{ paddingBottom: 120 }}>
        {/* 🖼 IMAGE SLIDER */}
        <ScrollView
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          onScroll={(e) => {
            const index = Math.round(e.nativeEvent.contentOffset.x / width);
            setActiveIndex(index);
          }}
        >
          {images.map((img: string, index: number) => (
            <Image
              key={index}
              source={{ uri: `${BASE_URL}${img}` }}
              style={{ width, height: 300, backgroundColor: "#fff" }}
              resizeMode="contain"
            />
          ))}
        </ScrollView>

        <View
          style={{
            flexDirection: "row",
            justifyContent: "center",
            marginTop: 8,
          }}
        >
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

        {/* 📦 PRODUCT INFO */}
        <View style={{ marginTop: 10, backgroundColor: "#fff", padding: 16 }}>
          <Text style={{ fontSize: 16, fontWeight: "600", color: "#1F2937" }}>
            {title}
          </Text>

          <Text
            style={{
              marginTop: 10,
              fontSize: 22,
              fontWeight: "700",
              color: "#1F2937",
            }}
          >
            ₹{price}
          </Text>
        </View>

        <View style={{ marginTop: 10, backgroundColor: "#fff", padding: 16 }}>
          <Text style={{ fontWeight: "600", color: "#1F2937" }}>
            Description
          </Text>

          <Text style={{ marginTop: 6, color: "#6B7280", lineHeight: 20 }}>
            {description}
          </Text>
        </View>
      </ScrollView>

      <View
        style={{
          position: "absolute",
          bottom: 0,
          width: "100%",
          flexDirection: "row",
          backgroundColor: "#fff",
          borderTopWidth: 1,
          borderColor: "#E5E7EB",
          paddingBottom: insets.bottom,
        }}
      >
        {/* ADD TO CART */}
        <TouchableOpacity
          onPress={() =>
            addToCart({
              id: id as string,
              title,
              price,
              image: images[0],
              quantity: 1,
            })
          }
          style={{
            flex: 1,
            padding: 16,
            alignItems: "center",
            backgroundColor: "#F59E0B",
          }}
        >
          <Text style={{ color: "#fff", fontWeight: "600" }}>Add to Cart</Text>
        </TouchableOpacity>

        {/* BUY NOW */}
        <TouchableOpacity
          onPress={() => {
            addToCart({
              id: id as string,
              title,
              price,
              image: images[0],
              quantity: 1,
            });
            router.push("/cart"); // go to cart directly
          }}
          style={{
            flex: 1,
            padding: 16,
            alignItems: "center",
            backgroundColor: "#FB641B",
          }}
        >
          <Text style={{ color: "#fff", fontWeight: "600" }}>Buy Now</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}
