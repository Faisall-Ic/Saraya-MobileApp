import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { ArrowLeft, Bell } from "lucide-react-native";
import { useNavigation } from "@react-navigation/native";

export default function Notifikasi() {
  const navigation = useNavigation();

  return (
    <SafeAreaView
      style={{
        flex: 1,
        backgroundColor: "#EDEDED",
        paddingHorizontal: 20,
      }}
    >
      {/* HEADER */}
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          marginTop: 20,
          marginBottom: 25,
        }}
      >
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <ArrowLeft size={24} color="#111" />
        </TouchableOpacity>

        <Text
          style={{
            fontSize: 18,
            fontWeight: "600",
            marginLeft: 15,
          }}
        >
          Notifikasi
        </Text>
      </View>

      {/* CONTENT */}
      <View
        style={{
          flex: 1,
          backgroundColor: "#F5F5F5",
          borderRadius: 20,
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <Text
          style={{
            fontSize: 16,
            fontWeight: "500",
            marginBottom: 40,
          }}
        >
          Notifikasi
        </Text>

        <Bell size={110} color="#C4C4C4" strokeWidth={1.5} />

        <Text
          style={{
            marginTop: 25,
            color: "#9E9E9E",
            fontSize: 14,
          }}
        >
          Belum ada notifikasi
        </Text>
      </View>
    </SafeAreaView>
  );
}