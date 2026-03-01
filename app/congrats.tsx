import {
  View,
  Text,
  TouchableOpacity,
  Image,
  StatusBar,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";

export default function Congrats() {
  return (
    <View style={{ flex: 1, backgroundColor: "#C5162B" }}>
      <StatusBar barStyle="light-content" />

      {/* 🔴 TOP RED BACKGROUND */}
      <LinearGradient
        colors={["#D21F2B", "#9E0F20"]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={{
          height: 280,
        }}
      />

      {/* ⚪ WHITE CARD */}
      <View
        style={{
          flex: 1,
          backgroundColor: "#fff",
          borderTopLeftRadius: 30,
          borderTopRightRadius: 30,
          marginTop: -40, // naik biar nyatu
          paddingHorizontal: 30,
          paddingTop: 140, // kasih ruang buat image
          alignItems: "center",
        }}
      >
        <Text
          style={{
            fontSize: 30,
            color: "#C5162B",
            marginBottom: 15,
          }}
        >
          Congratulations!
        </Text>

        <Text
          style={{
            textAlign: "center",
            color: "#333",
            lineHeight: 22,
            marginBottom: 10,
          }}
        >
          Terima kasih sudah mengisi survei.
        </Text>

        <Text
          style={{
            textAlign: "center",
            color: "#333",
            lineHeight: 22,
          }}
        >
          Mulai belajar dan raih hadiah untuk berkembang lebih cepat!
        </Text>

        <Text style={{ color: "#888", marginBottom: 15, marginTop: 200 }}>
          Rekomendasi kelas untuk kamu sudah siap
        </Text>

        <TouchableOpacity
          onPress={() => router.push("/(tabs)")}
          style={{
            backgroundColor: "#BB1624",
            width: "100%",
            paddingVertical: 16,
            borderRadius: 30,
            alignItems: "center",
            elevation: 6,
            shadowColor: "#000",
            shadowOffset: { width: 0, height: 4 },
            shadowOpacity: 0.3,
            shadowRadius: 4,
            marginBottom: 30,
          }}
        >
          <Text style={{ color: "#fff", fontSize: 16 }}>
            Belajar Sekarang!
          </Text>
        </TouchableOpacity>
      </View>

      {/* 🎉 IMAGE OVERLAY (NYATU MERAH & PUTIH) */}
      <View
        style={{
          position: "absolute",
          top: 120,
          width: "100%",
          alignItems: "center",
        }}
      >
        <Image
          source={require("../assets/images/undraw_winners_re_wr1l 1.png")}
          style={{
            width: 300,
            height: 220,
            resizeMode: "contain",
          }}
        />
      </View>
    </View>
  );
}