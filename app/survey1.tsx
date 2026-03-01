import { View, Text, TextInput, TouchableOpacity, Image } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { router } from "expo-router";

export default function Survey1() {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#ffffffff" }}>
      <View style={{ flex: 1, alignItems: "center", paddingTop: 40 }}>

        {/* 🔴 Logo Bulat */}
        <View
          style={{
            width: 70,
            height: 70,
            borderRadius: 35,
            justifyContent: "center",
            alignItems: "center",
            marginBottom: 20,
            elevation: 5,
          }}
        >
          <Image
            source={require("../assets/images/Group 166.png")}
            style={{ width: 80, height: 80, resizeMode: "contain" }}
          />
        </View>

        {/* CARD */}
        <View
          style={{
            width: "85%",
            backgroundColor: "#fff",
            borderRadius: 20,
            padding: 20,
            elevation: 4,
          }}
        >
          <Text style={{ marginBottom: 25, color: "#6D6A6D", fontSize: 20, marginLeft: 2 }}>
            Nama bisnis kamu apa?
          </Text>

          <TextInput
            placeholder="Nama Bisnis"
            style={{
              backgroundColor: "#ffffffff",
              borderWidth: 1,
              borderColor: "#ceccccff",
              padding: 13,
              borderRadius: 12,
              marginBottom: 445,
                shadowColor: "#000",
              shadowOffset: {
                width: 0,
                height: 2,
              },
              shadowOpacity: 0.3,
              shadowRadius: 2,
            }}
          />

          <TouchableOpacity
            onPress={() => router.push("/survey2")}
            style={{
              backgroundColor: "#BB1624",
              padding: 15,
              borderRadius: 20,
              alignItems: "center",
            }}
          >
            <Text style={{ color: "#fff" }}>Lanjut</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}