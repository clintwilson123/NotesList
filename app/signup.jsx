import { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet, KeyboardAvoidingView, Platform } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { auth } from "../firebaseConfig";
import { createUserWithEmailAndPassword, signOut } from "firebase/auth";

export default function Signup() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleSignup = async () => {
    try {
      await createUserWithEmailAndPassword(auth, email, password);

      // Immediately log out after signup
      await signOut(auth);

      alert("Account created! Please log in.");
      router.replace("/"); // go to login page
    } catch (error) {
      alert("Signup failed: " + error.message);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <View style={styles.card}>
        <Text style={styles.title}>Create Account</Text>

        <TextInput
          style={styles.input}
          placeholder="Email"
          keyboardType="email-address"
          autoCapitalize="none"
          value={email}
          onChangeText={setEmail}
        />

        <View style={styles.passwordContainer}>
          <TextInput
            style={styles.inputPassword}
            placeholder="Password"
            secureTextEntry={!showPassword}
            value={password}
            onChangeText={setPassword}
          />
          <TouchableOpacity
            onPress={() => setShowPassword(!showPassword)}
            style={styles.eyeIcon}
          >
            <Ionicons name={showPassword ? "eye-off-outline" : "eye-outline"} size={22} color="#555" />
          </TouchableOpacity>
        </View>

        <TouchableOpacity style={styles.button} onPress={handleSignup}>
          <Text style={styles.buttonText}>Sign Up</Text>
        </TouchableOpacity>

        <Text style={styles.switchText}>
          Already have an account?
          <Text style={styles.link} onPress={() => router.push("/")}> Login</Text>
        </Text>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", backgroundColor: "#f0f4f7", padding: 20 },
  card: { backgroundColor: "#fff", borderRadius: 15, padding: 25, shadowColor: "#000", shadowOpacity: 0.1, shadowOffset: { width: 0, height: 5 }, shadowRadius: 10, elevation: 5 },
  title: { fontSize: 26, fontWeight: "bold", marginBottom: 25, textAlign: "center", color: "#1976d2" },
  input: { borderWidth: 1, borderColor: "#ddd", padding: 15, borderRadius: 10, marginBottom: 20, backgroundColor: "#fff" },
  passwordContainer: { flexDirection: "row", alignItems: "center", borderWidth: 1, borderColor: "#ddd", borderRadius: 10, backgroundColor: "#fff", marginBottom: 20 },
  inputPassword: { flex: 1, padding: 15 },
  eyeIcon: { paddingHorizontal: 12 },
  button: { backgroundColor: "#1976d2", padding: 16, borderRadius: 12, alignItems: "center", marginBottom: 15 },
  buttonText: { color: "#fff", fontWeight: "600", fontSize: 16 },
  switchText: { textAlign: "center", color: "#555", fontSize: 14 },
  link: { color: "#1976d2", fontWeight: "bold" },
});
