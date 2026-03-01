import {
  View,
  Text,
  Image,
  ScrollView,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { TouchableOpacity } from "react-native";

export default function Roadmap() {
    const router = useRouter();
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <View
        style={{
          flex: 1,
          backgroundColor: "#EDEAF3", // warna soft kayak foto
        }}
      >
        <ScrollView showsVerticalScrollIndicator={false}>
          
          {/* HEADER */}
          <View
            style={{
              backgroundColor: "#0A1F44",
              paddingTop: 35,
              paddingBottom: 25,
              borderBottomLeftRadius: 40,
              borderBottomRightRadius: 40,
            }}
          >
            {/* STAR & COIN */}
            <View
              style={{
                flexDirection: "row",
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <Image
                source={require("../assets/images/Group 153.png")}
                style={{ width: 24, height: 24 }}
              />
              <Text
                style={{
                  color: "white",
                  fontSize: 16,
                  marginHorizontal: 8,
                }}
              >
                1000
              </Text>

              <Image
                source={require("../assets/images/1b566dba73e4d7c5be92d3a2d34023e65f539ff1.png")}
                style={{ width: 24, height: 24 }}
              />
              <Text
                style={{
                  color: "white",
                  fontSize: 16,
                  marginLeft: 8,
                }}
              >
                200
              </Text>
            </View>

            {/* GARIS TIPIS */}
            <View
              style={{
                height: 1,
                backgroundColor: "rgba(255,255,255,0.3)",
                marginVertical: 15,
              }}
            />

            <Text
              style={{
                color: "white",
                textAlign: "center",
                fontSize: 15,
              }}
            >
              Dasar Keuangan Bisnis
            </Text>

            {/* BUTTON UBAH */}
            <View
              style={{
                alignSelf: "center",
                marginTop: 8,
                backgroundColor: "#112C5C",
                paddingHorizontal: 15,
                paddingVertical: 5,
                borderRadius: 10,
              }}
            >
              <Text style={{ color: "white", fontSize: 12 }}>
                Ubah Lesson
              </Text>
            </View>
          </View>

          {/* CHECKLIST */}
            <TouchableOpacity
                onPress={() => router.push("/lesson3")}
                style={{ alignItems: "center", marginTop: 50 }}
                >
                <Image
                    source={require("../assets/images/Group 160.png")}
                    style={{ width: 76, height: 80 }}
                />
                <Text style={{ marginTop: 8, fontSize: 13 }}>
                    Definisi Keuangan
                </Text>
            </TouchableOpacity>

          {/* BUKU */}
          <View style={{ alignItems: "center", marginTop: 35 }}>
            <Image
              source={require("../assets/images/Group 142.png")}
              style={{ width: 76, height: 80 }}
            />
            <Text style={{ marginTop: 8, fontSize: 13 }}>
              Prinsip Pengelolaan
            </Text>
          </View>

          {/* CARD LEVEL */}
          <View
            style={{
              backgroundColor: "#F7F7F7",
              margin: 20,
              marginTop: 40,
              borderRadius: 25,
              paddingVertical: 25,
              paddingHorizontal: 15,
              elevation: 8,
            }}
          >
            <Text
              style={{
                textAlign: "center",
                color: "#D32F2F",
                fontSize: 12,
              }}
            >
              Level 1
            </Text>

            <Text
              style={{
                textAlign: "center",
                fontWeight: "700",
                fontSize: 16,
                marginBottom: 25,
                marginTop: 5,
              }}
            >
              Dasar Keuangan
            </Text>

            {/* LOCK ATAS */}
            <View
              style={{
                flexDirection: "row",
                justifyContent: "space-evenly",
              }}
            >
              <View style={{ alignItems: "center" }}>
                <Image
                  source={require("../assets/images/Group 161.png")}
                  style={{ width: 76, height: 80 }}
                />
                <Text style={{ fontSize: 12, marginTop: 5 }}>
                  Dasar Keuangan
                </Text>
              </View>

              <View style={{ alignItems: "center" }}>
                <Image
                  source={require("../assets/images/Group 161.png")}
                  style={{ width: 76, height: 80 }}
                />
                <Text style={{ fontSize: 12, marginTop: 5 }}>
                  Istilah Keuangan
                </Text>
              </View>
            </View>

            {/* LOCK BAWAH TENGAH */}
            <View
              style={{
                alignItems: "center",
                marginTop: 25,
              }}
            >
              <Image
                source={require("../assets/images/Group 161.png")}
                style={{ width: 76, height: 80 }}
              />
            </View>
          </View>

        </ScrollView>
      </View>
    </SafeAreaView>
  );
}