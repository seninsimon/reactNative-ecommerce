import {
  View,
  Text,
  TextInput,
  ScrollView,
  FlatList,
  Image,
  ActivityIndicator,
  TouchableOpacity,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useState, useEffect } from "react";
import { router } from "expo-router";

import { useProducts, useSearchProducts } from "@/src/hooks/useProducts";
import { useCategories } from "@/src/hooks/useCategories";

export default function Home() {
  const { data: products, isLoading: productsLoading } = useProducts();
  const { data: categories, isLoading: categoriesLoading } = useCategories();

  // 🔍 SEARCH STATE
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");

  // ✅ debounce (no library)
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search);
    }, 400);

    return () => clearTimeout(timer);
  }, [search]);

  const { data: searchResults, isLoading: searchLoading } =
    useSearchProducts(debouncedSearch);

  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  // ✅ Normalize products
  const formattedProducts =
    products?.map((item: any) => ({
      id: item._id,
      title: item.Title,
      price: item.Price,
      image: item.Image,
      category: item.category,
    })) || [];

  // ✅ Normalize categories
  const formattedCategories =
    categories?.map((item: any) => ({
      id: item._id,
      name: item.name || item.Name,
    })) || [];

  // ✅ Filter products
  const filteredProducts = selectedCategory
    ? formattedProducts.filter((p: any) => p.category === selectedCategory)
    : formattedProducts;

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <ScrollView style={{ flex: 1, backgroundColor: "#F9FAFB" }}>
        
        {/* 🔍 SEARCH BAR */}
        <View style={{ padding: 16, backgroundColor: "#F9FAFB" }}>
          <TextInput
            placeholder="Search products..."
            value={search}
            onChangeText={setSearch}
            style={{
              backgroundColor: "white",
              borderRadius: 8,
              padding: 10,
              borderWidth: 1,
              borderColor: "#D1D5DB",
            }}
          />

          {/* 🔽 SEARCH DROPDOWN */}
          {debouncedSearch.length > 0 && (
            <View
              style={{
                backgroundColor: "white",
                marginTop: 6,
                borderRadius: 8,
                borderWidth: 1,
                borderColor: "#E5E7EB",
                maxHeight: 200,
              }}
            >
              {searchLoading ? (
                <ActivityIndicator style={{ padding: 10 }} />
              ) : searchResults?.length === 0 ? (
                <Text style={{ padding: 10, color: "#6B7280" }}>
                  No results found
                </Text>
              ) : (
                searchResults?.map((item: any) => (
                  <TouchableOpacity
                    key={item._id}
                    onPress={() => {
                      setSearch("");
                      router.push({
                        pathname: "/product/[id]",
                        params: { id: item._id },
                      });
                    }}
                    style={{
                      padding: 12,
                      borderBottomWidth: 1,
                      borderBottomColor: "#F3F4F6",
                    }}
                  >
                    <Text style={{ fontSize: 14, color: "#1F2937" }}>
                      {item.name}
                    </Text>
                  </TouchableOpacity>
                ))
              )}
            </View>
          )}
        </View>

        {/* 🧭 CATEGORIES */}
        {categoriesLoading ? (
          <ActivityIndicator style={{ marginTop: 10 }} />
        ) : (
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            <View style={{ flexDirection: "row", padding: 10 }}>
              {formattedCategories.map((cat: any) => {
                const isActive = selectedCategory === cat.name;

                return (
                  <TouchableOpacity
                    key={cat.id}
                    onPress={() =>
                      setSelectedCategory(isActive ? null : cat.name)
                    }
                    style={{
                      marginRight: 10,
                      paddingVertical: 6,
                      paddingHorizontal: 14,
                      borderRadius: 20,
                      backgroundColor: isActive ? "#1F2937" : "#E5E7EB",
                    }}
                  >
                    <Text
                      style={{
                        color: isActive ? "white" : "#1F2937",
                        fontWeight: "500",
                      }}
                    >
                      {cat.name}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          </ScrollView>
        )}

        {/* 🛍 PRODUCT GRID */}
        {productsLoading ? (
          <ActivityIndicator style={{ marginTop: 20 }} />
        ) : (
          <FlatList
            data={filteredProducts}
            numColumns={2}
            keyExtractor={(item) => item.id}
            scrollEnabled={false}
            contentContainerStyle={{ padding: 8 }}
            renderItem={({ item }) => (
              <TouchableOpacity
                style={{
                  flex: 1,
                  margin: 6,
                  backgroundColor: "white",
                  borderRadius: 8,
                  padding: 10,
                  elevation: 2,
                }}
                onPress={() =>
                  router.push({
                    pathname: "/product/[id]",
                    params: { id: item.id },
                  })
                }
              >
                <Image
                  source={{
                    uri: `${process.env.EXPO_PUBLIC_BASE_URL}${item.image}`,
                  }}
                  style={{
                    height: 140,
                    borderRadius: 8,
                  }}
                  resizeMode="cover"
                />

                <Text
                  numberOfLines={1}
                  style={{
                    marginTop: 8,
                    fontWeight: "600",
                    fontSize: 14,
                  }}
                >
                  {item.title}
                </Text>

                <Text
                  style={{
                    marginTop: 4,
                    color: "#1F2937",
                    fontWeight: "700",
                  }}
                >
                  ₹{item.price}
                </Text>
              </TouchableOpacity> 
            )}
          />
        )}
      </ScrollView>
    </SafeAreaView>
  );
}