import { View, Image, TouchableOpacity, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { router } from "expo-router";
import { LinearGradient } from "expo-linear-gradient";

export default function GetStarted() {
  return (
      <View style={{ flex: 1 }}>

        {/* 🔴 Background Merah Melengkung */}
        <LinearGradient
          colors={["#450A00", "#BB1624"]}   // warna atas → bawah
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: 295,
            borderBottomLeftRadius: 150,
          }}
        />

        {/* 🔵 Content */}
        <View
          style={{
            flex: 1,
            justifyContent: "center",
            alignItems: "center",
            paddingHorizontal: 24,
          }}
        >
          {/* Image Tengah (logo + tulisan SARAYA kamu) */}
          <Image
            source={require("../assets/images/Group 102.png")}
            style={{
              width: 220,
              height: 220,
              resizeMode: "contain",
              marginBottom: 15,
              marginTop: 30,
            }}
          />

          {/* ✨ Tagline */}
          <Text
            style={{
              textAlign: "center",
              fontSize: 20,
              color: "#000000ff",
              lineHeight: 28,
            }}
          >
            Master Finance, Earn Rewards,{"\n"}
            Grow Faster!
          </Text>

          {/* 🔘 Button */}
          <TouchableOpacity
            onPress={() => router.push("/sigin")}
            style={{
              backgroundColor: "#BB1624",
              paddingVertical: 14,
              paddingHorizontal: 80,
              borderRadius: 30,
              elevation: 3,
              marginTop: 100,
              shadowColor: "#000",
              shadowOffset: {
                width: 0,
                height: 4,
              },
              shadowOpacity: 0.3,
              shadowRadius: 3,
            }}
          >
            <Text style={{ color: "#fff", fontSize: 17, fontWeight: "400" }}>
              Mulai Sekarang!
            </Text>
          </TouchableOpacity>
        </View>

      </View>
  );
}