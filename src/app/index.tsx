import AntDesign from "@expo/vector-icons/AntDesign";
import Entypo from "@expo/vector-icons/Entypo";
import FontAwesome6 from "@expo/vector-icons/FontAwesome6";
import { ArrowRight } from "lucide-react-native";
import React from "react";
import {
  Image,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const index = () => {
  return (
    <SafeAreaView
      style={{
        backgroundColor: "#f6f7f7",
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        padding: 20,
      }}
    >
      <View style={{ width: "100%", alignItems: "center", gap: 30 }}>
        <View className="logo">
          <Image
            source={require("@/assets/logo.png")}
            style={{ width: 50, height: 50 }}
          />
        </View>
        <View
          className="title-description-wrapper"
          style={{ alignItems: "center", gap: 10 }}
        >
          <Text className="title" style={{ fontSize: 32, fontWeight: "bold" }}>
            Sign In
          </Text>
          <Text className="Description" style={{ color: "#7e7e7e" }}>
            Let's experience the joy of telecare AI
          </Text>
        </View>
        <View className="input-wrapper" style={styles.inputWrapper}>
          <View>
            <Text style={styles.label}>Email</Text>
            <TextInput
              placeholder="Enter your email"
              placeholderTextColor="#888"
              style={styles.input}
            />
          </View>
          <View>
            <Text style={styles.label}>Password</Text>
            <TextInput
              placeholder="Enter your password"
              placeholderTextColor="#888"
              style={styles.input}
              secureTextEntry
            />
          </View>
        </View>
        <Pressable
          style={({ pressed }) => {
            return [styles.button, pressed && styles.buttonPressed];
          }}
        >
          <Text style={styles.buttonText}>Sign In</Text>
          <ArrowRight size={18} color="#fff" strokeWidth={2.5} />
        </Pressable>
        <View className="sign-in-options" style={styles.signInOptions}>
          <View style={styles.badge}>
            <Entypo name="instagram" size={24} color="black" />
          </View>
          <View style={styles.badge}>
            <FontAwesome6 name="x-twitter" size={24} color="black" />
          </View>
          <View style={styles.badge}>
            <AntDesign name="google" size={24} color="black" />
          </View>
        </View>
        <View className="sign-up-option" style={styles.signUpText}>
          <Text className="sign-up-text">
            Don't have an account?{" "}
            <Text className="sign-up-link" style={styles.forgotPasswordText}>
              Sign Up
            </Text>
          </Text>
          <Text style={styles.forgotPasswordText}>Forgot your password?</Text>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default index;

const styles = StyleSheet.create({
  inputWrapper: {
    width: "100%",
    gap: 15,
  },
  signInOptions: {
    flexDirection: "row",
    gap: 20,
  },
  label: {
    fontSize: 12,
    fontWeight: "bold",
  },
  input: {
    width: "100%",
    backgroundColor: "#fff",
    padding: 12,
    borderRadius: 16,
    marginVertical: 5,
  },
  badge: {
    padding: 12,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: "#000",
  },
  signUpText: {
    gap: 8,
    justifyContent: "center",
    alignItems: "center",
  },
  forgotPasswordText: {
    color: "#8BC53F",
  },
  button: {
    width: "100%",
    height: 56,
    backgroundColor: "#8BC53F",
    borderRadius: 18,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 8,
  },
  buttonPressed: {
    opacity: 0.8,
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
});
