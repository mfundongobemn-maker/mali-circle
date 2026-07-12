import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { useNavigation } from "@react-navigation/native";

export default function LoginScreen() {
  const navigation = useNavigation<any>();

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: "#0B6B43",
        justifyContent: "center",
        alignItems: "center",
        padding: 20,
      }}
    >
      <Text
        style={{
          color: "white",
          fontSize: 34,
          fontWeight: "bold",
          marginBottom: 10,
        }}
      >
        MALI CIRCLE
      </Text>

      <Text
        style={{
          color: "white",
          fontSize: 18,
          marginBottom: 60,
        }}
      >
        Save Together. Grow Together.
      </Text>

      <TouchableOpacity
        onPress={() => navigation.navigate("Dashboard")}
        style={{
          backgroundColor: "#FFD54F",
          width: "100%",
          padding: 15,
          borderRadius: 10,
          marginBottom: 15,
        }}
      >
        <Text
          style={{
            textAlign: "center",
            fontWeight: "bold",
            fontSize: 18,
          }}
        >
          Login
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        onPress={() => navigation.navigate("Register")}
        style={{
          backgroundColor: "white",
          width: "100%",
          padding: 15,
          borderRadius: 10,
        }}
      >
        <Text
          style={{
            textAlign: "center",
            fontWeight: "bold",
            color: "#0B6B43",
            fontSize: 18,
          }}
        >
          Create Account
        </Text>
      </TouchableOpacity>
    </View>
  );
}
