import {
  View,
  TextInput,
  Button,
  Text,
  StyleSheet,
  Pressable,
} from "react-native";
import { useState } from "react";
import { useLogin } from "../../src/hooks/useAuth";
import { useRouter } from "expo-router";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();

  const { mutate: loginUser, isPending, error } = useLogin();

  const handleLogin = () => {
    loginUser(
      { email, password },
      {
        onSuccess: (res) => {
          console.log("TOKEN:", res.data.token);
        },
      },
    );
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Login</Text>

      <View style={styles.form}>
        <TextInput
          placeholder="Email"
          placeholderTextColor="#9CA3AF"
          style={styles.input}
          value={email}
          onChangeText={setEmail}
        />

        <TextInput
          placeholder="Password"
          placeholderTextColor="#9CA3AF"
          style={styles.input}
          value={password}
          onChangeText={setPassword}
          secureTextEntry
        />

        {error && <Text style={styles.error}>{error.message}</Text>}

        <View style={styles.buttonWrapper}>
          <Button
            title={isPending ? "Logging in..." : "Login"}
            onPress={handleLogin}
            color="#1F2937"
          />
        </View>
      </View>

      <Pressable onPress={() => router.push("/register")}>
        <Text style={styles.registerText}>
          Don't have an account?
          <Text style={styles.registerLink}>Register</Text>
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F9FAFB",
    justifyContent: "center",
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: "600",
    color: "#1F2937",
    marginBottom: 20,
    textAlign: "center",
  },
  form: {
    backgroundColor: "#FFFFFF",
    padding: 20,
    borderRadius: 8,
    gap: 16,
  },
  input: {
    borderWidth: 1,
    borderColor: "#D1D5DB",
    borderRadius: 8,
    padding: 12,
    fontSize: 14,
    backgroundColor: "#FFFFFF",
  },
  error: {
    color: "#DC2626",
    fontSize: 13,
  },
  buttonWrapper: {
    marginTop: 8,
    borderRadius: 8,
    overflow: "hidden",
  },
  registerText: {
    marginTop: 20,
    textAlign: "center",
    fontSize: 14,
    color: "#6B7280",
  },
  registerLink: {
    color: "#1F2937",
    fontWeight: "600",
  },
});
