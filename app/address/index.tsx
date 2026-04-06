import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  TextInput,
  Alert,
  Modal,
} from "react-native";
import { useEffect, useState } from "react";
import { WebView } from "react-native-webview";

import { getAddresses, addAddress } from "@/src/api/address";
import { createOrderAPI, verifyPaymentAPI } from "@/src/api/payment";
import { useCart } from "@/src/context/CartContext";

export default function AddressScreen() {
  const [addresses, setAddresses] = useState<any[]>([]);
  const [selected, setSelected] = useState<any>(null);

  const { items } = useCart();

  const total = items.reduce(
    (sum: number, item: any) => sum + item.price * item.quantity,
    0
  );

  const [form, setForm] = useState({
    name: "",
    phone: "",
    city: "",
    state: "",
    house: "",
    area: "",
    pincode: "",
  });

  // ✅ WebView states
  const [showWebView, setShowWebView] = useState(false);
  const [paymentHtml, setPaymentHtml] = useState("");

  const fetchAddresses = async () => {
    const res = await getAddresses();
    setAddresses(res.data);
  };

  useEffect(() => {
    fetchAddresses();
  }, []);

  const handleAdd = async () => {
    await addAddress(form);
    setForm({
      name: "",
      phone: "",
      city: "",
      state: "",
      house: "",
      area: "",
      pincode: "",
    });
    fetchAddresses();
  };

  // 🔥 PAYMENT FLOW (EXPO SAFE)
  const handlePayment = async () => {
    try {
      if (!selected) {
        Alert.alert("Please select an address");
        return;
      }

      // ✅ 1. Create order
      const orderRes = await createOrderAPI({
        items,
        totalAmount: total,
        address: selected,
      });

      const { orderId, razorpayOrderId, amount } = orderRes.data;

      // ✅ 2. Razorpay HTML (IMPORTANT)
      const html = `
        <html>
          <body>
            <script src="https://checkout.razorpay.com/v1/checkout.js"></script>
            <script>
              var options = {
                key: "rzp_test_Sa7Zi73O3P1P9M",
                amount: "${amount}",
                currency: "INR",
                name: "Your App",
                description: "Order Payment",
                order_id: "${razorpayOrderId}",
                handler: function (response) {
                  response.orderId = "${orderId}";
                  window.ReactNativeWebView.postMessage(JSON.stringify(response));
                },
                prefill: {
                  name: "${selected.name}",
                  contact: "${selected.phone}"
                },
                theme: {
                  color: "#1F2937"
                }
              };
              var rzp = new Razorpay(options);
              rzp.open();
            </script>
          </body>
        </html>
      `;

      setPaymentHtml(html);
      setShowWebView(true);
    } catch (err: any) {
      console.log("PAYMENT ERROR:", err);
      Alert.alert("Error", err.message);
    }
  };

  return (
    <View style={{ flex: 1, backgroundColor: "#F9FAFB", padding: 16 }}>
      <FlatList
        data={addresses}
        keyExtractor={(item) => item._id}
        ListHeaderComponent={
          <>
            <Text style={{ fontSize: 16, fontWeight: "600" }}>
              Select Address
            </Text>

            {addresses.map((item) => (
              <TouchableOpacity
                key={item._id}
                onPress={() => setSelected(item)}
                style={{
                  marginTop: 10,
                  padding: 12,
                  borderRadius: 8,
                  backgroundColor:
                    selected?._id === item._id ? "#E0F2FE" : "#fff",
                  borderWidth: 1,
                  borderColor: "#E5E7EB",
                }}
              >
                <Text>{item.name}</Text>
                <Text>{item.city}</Text>
              </TouchableOpacity>
            ))}

            {/* 🔥 PAY BUTTON */}
            {selected && (
              <TouchableOpacity
                onPress={handlePayment}
                style={{
                  backgroundColor: "#FB641B",
                  padding: 16,
                  borderRadius: 8,
                  marginTop: 20,
                }}
              >
                <Text
                  style={{
                    color: "#fff",
                    textAlign: "center",
                    fontWeight: "600",
                  }}
                >
                  Pay ₹{total}
                </Text>
              </TouchableOpacity>
            )}

            <Text style={{ marginTop: 20, fontWeight: "600" }}>
              Add New Address
            </Text>

            {Object.keys(form).map((key) => (
              <TextInput
                key={key}
                placeholder={key}
                value={(form as any)[key]}
                onChangeText={(text) =>
                  setForm({ ...form, [key]: text })
                }
                style={{
                  borderWidth: 1,
                  borderColor: "#D1D5DB",
                  padding: 10,
                  borderRadius: 8,
                  marginTop: 10,
                }}
              />
            ))}

            <TouchableOpacity
              onPress={handleAdd}
              style={{
                backgroundColor: "#1F2937",
                padding: 14,
                borderRadius: 8,
                marginTop: 10,
              }}
            >
              <Text style={{ color: "#fff", textAlign: "center" }}>
                Add Address
              </Text>
            </TouchableOpacity>
          </>
        }
        renderItem={() => null}
      />

      {/* 🔥 RAZORPAY WEBVIEW */}
      <Modal visible={showWebView} animationType="slide">
        <WebView
          originWhitelist={["*"]}
          source={{ html: paymentHtml }}
          onMessage={async (event) => {
            try {
              const data = JSON.parse(event.nativeEvent.data);

              console.log("PAYMENT SUCCESS:", data);

              await verifyPaymentAPI({
                razorpay_order_id: data.razorpay_order_id,
                razorpay_payment_id: data.razorpay_payment_id,
                razorpay_signature: data.razorpay_signature,
                orderId: data.orderId,
              });

              setShowWebView(false);

              Alert.alert("Success", "Order placed successfully 🎉");
            } catch (error) {
              console.log("VERIFY ERROR:", error);
              Alert.alert("Verification Failed");
              setShowWebView(false);
            }
          }}
          onError={(err) => {
            console.log("WEBVIEW ERROR:", err);
            Alert.alert("Payment Failed");
            setShowWebView(false);
          }}
        />
      </Modal>
    </View>
  );
}