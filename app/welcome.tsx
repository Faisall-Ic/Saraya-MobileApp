import { View, Text, TouchableOpacity, Image } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { router } from "expo-router";

export default function Welcome() {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#ffffffff" }}>
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <View style={{
          width: "85%",
          backgroundColor: "#fff",
          borderRadius: 20,
          padding: 25,
          alignItems: "center",
          elevation: 4
        }}>

          <Image
            source={require("../assets/images/Group 102.png")}
            style={{ width: 130, height: 130, marginTop: -170, marginBottom: 100 }}
          />

          <Text style={{ fontSize: 24, textAlign: "center", marginBottom: 20 }}>
            Selamat datang di Saraya, Gloria
          </Text>

          <Text style={{ textAlign: "center", color: "#666", marginBottom: 30, lineHeight: 25 }}>
            Mari mulai untuk mempersiapkan konten pilihan sesuai kebutuhan kamu!
          </Text>

          <TouchableOpacity
            onPress={() => router.push("/survey1")}
            style={{
              backgroundColor: "#BB1624",
              paddingVertical: 14,
              paddingHorizontal: 75,
              borderRadius: 25,
               shadowColor: "#000",
              shadowOffset: {
                width: 0,
                height: 4,
              },
              shadowOpacity: 0.3,
              shadowRadius: 2,
            }}
          >
            <Text style={{ color: "#fff" }}>Mulai Sekarang</Text>
          </TouchableOpacity>

        </View>
      </View>
    </SafeAreaView>
  );
}