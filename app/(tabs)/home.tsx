import {
  View,
  Text,
  ScrollView,
  FlatList,
  Image,
  ActivityIndicator,
  TouchableOpacity,
  Dimensions,
  StatusBar,
} from "react-native";
import { useState } from "react";
import { router } from "expo-router";

import { useProducts } from "@/src/hooks/useProducts";
import { useCategories } from "@/src/hooks/useCategories";

const { width } = Dimensions.get("window");

export default function Home() {
  const { data: products, isLoading: productsLoading } = useProducts();
  const { data: categories, isLoading: categoriesLoading } = useCategories();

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
    <>
      <StatusBar barStyle="dark-content" />

      <ScrollView style={{ flex: 1 }} showsVerticalScrollIndicator={false}>
        
        {/* Categories */}
        <View
          style={{
            backgroundColor: "white",
            marginTop: 8,
            paddingVertical: 12,
          }}
        >
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ paddingHorizontal: 12 }}
          >
            {categoriesLoading ? (
              <ActivityIndicator />
            ) : (
              <>
                <TouchableOpacity
                  onPress={() => setSelectedCategory(null)}
                  style={{
                    marginRight: 12,
                    paddingVertical: 6,
                    paddingHorizontal: 16,
                    borderRadius: 20,
                    backgroundColor: !selectedCategory ? "#2874F0" : "#E5E7EB",
                  }}
                >
                  <Text
                    style={{
                      color: !selectedCategory ? "white" : "#1F2937",
                      fontWeight: "500",
                    }}
                  >
                    All
                  </Text>
                </TouchableOpacity>

                {formattedCategories.map((cat: any) => (
                  <TouchableOpacity
                    key={cat.id}
                    onPress={() =>
                      setSelectedCategory(
                        selectedCategory === cat.name ? null : cat.name
                      )
                    }
                    style={{
                      marginRight: 12,
                      paddingVertical: 6,
                      paddingHorizontal: 16,
                      borderRadius: 20,
                      backgroundColor:
                        selectedCategory === cat.name ? "#2874F0" : "#E5E7EB",
                    }}
                  >
                    <Text
                      style={{
                        color:
                          selectedCategory === cat.name ? "white" : "#1F2937",
                        fontWeight: "500",
                      }}
                    >
                      {cat.name}
                    </Text>
                  </TouchableOpacity>
                ))}
              </>
            )}
          </ScrollView>
        </View>

        {/* Products Grid */}
        <View style={{ padding: 8 }}>
          {productsLoading ? (
            <ActivityIndicator
              style={{ marginTop: 40 }}
              size="large"
              color="#2874F0"
            />
          ) : filteredProducts.length === 0 ? (
            <View style={{ padding: 40, alignItems: "center" }}>
              <Text style={{ color: "#666", fontSize: 16 }}>
                No products found
              </Text>
            </View>
          ) : (
            <FlatList
              data={filteredProducts}
              numColumns={2}
              keyExtractor={(item) => item.id}
              scrollEnabled={false}
              contentContainerStyle={{ padding: 4 }}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={{
                    flex: 1,
                    margin: 6,
                    backgroundColor: "white",
                    borderRadius: 12,
                    padding: 12,
                    shadowColor: "#000",
                    shadowOffset: { width: 0, height: 2 },
                    shadowOpacity: 0.1,
                    shadowRadius: 4,
                    elevation: 3,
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
                      height: 150,
                      borderRadius: 8,
                      backgroundColor: "#f5f5f5",
                    }}
                    resizeMode="contain"
                  />

                  <Text
                    numberOfLines={2}
                    style={{
                      marginTop: 8,
                      fontWeight: "600",
                      fontSize: 14,
                      color: "#212121",
                    }}
                  >
                    {item.title}
                  </Text>

                  <Text
                    style={{
                      marginTop: 4,
                      color: "#2874F0",
                      fontWeight: "700",
                      fontSize: 16,
                    }}
                  >
                    ₹{item.price.toLocaleString()}
                  </Text>
                </TouchableOpacity>
              )}
            />
          )}
        </View>

        <View />
      </ScrollView>
      </>
   
  );
}