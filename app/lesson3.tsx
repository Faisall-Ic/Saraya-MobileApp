import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
} from "react-native";
import { ArrowLeft } from "lucide-react-native";
import { useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Lesson3() {
  const router = useRouter();

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#EFEFEF" }}>
      <ScrollView showsVerticalScrollIndicator={false}>
        
        {/* HEADER */}
        <View style={{ padding: 20 }}>
          {/* PROGRESS BAR */}
          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              marginTop: 10,
            }}
          >
            <View
              style={{
                height: 5,
                backgroundColor: "#C62828",
                width: "30%",
                borderRadius: 10,
              }}
            />
            <View
              style={{
                height: 5,
                backgroundColor: "#C62828",
                width: "30%",
                borderRadius: 10,
              }}
            />
            <View
              style={{
                height: 5,
                backgroundColor: "#C62828",
                width: "30%",
                borderRadius: 10,
              }}
            />
          </View>
        </View>

        {/* TITLE */}
        <Text
          style={{
            color: "#C62828",
            fontSize: 18,
            fontWeight: "700",
            marginHorizontal: 20,
            marginTop: 10,
          }}
        >
          Dasar Laporan Keuangan
        </Text>

        {/* CARD CONTENT */}
        <View
          style={{
            backgroundColor: "#E8E8E8",
            margin: 20,
            borderRadius: 25,
            padding: 20,
          }}
        >
          <Text style={{ lineHeight: 22, color: "#444" }}>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit,
            sed do eiusmod tempor incididunt ut labore et dolore magna
            aliqua. Ut enim ad minim veniam, quis nostrud exercitation
            ullamco laboris nisi ut aliquip ex ea commodo consequat.
          </Text>

          {/* BULLET 1 */}
          <View style={{ flexDirection: "row", marginTop: 20 }}>
            <View
              style={{
                width: 8,
                height: 8,
                borderRadius: 10,
                backgroundColor: "#BDBDBD",
                marginTop: 6,
                marginRight: 10,
              }}
            />
            <Text style={{ flex: 1, lineHeight: 22, color: "#444" }}>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit,
            sed do eiusmod tempor incididunt ut labore et dolore magna
            aliqua. Ut enim ad minim veniam, quis nostrud exercitation
            ullamco laboris nisi ut aliquip ex ea commodo consequat.
            </Text>
          </View>

          {/* BULLET 2 */}
          <View style={{ flexDirection: "row", marginTop: 15 }}>
            <View
              style={{
                width: 8,
                height: 8,
                borderRadius: 10,
                backgroundColor: "#BDBDBD",
                marginTop: 6,
                marginRight: 10,
              }}
            />
            <Text style={{ flex: 1, lineHeight: 22, color: "#444" }}>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit,
            sed do eiusmod tempor incididunt ut labore et dolore magna
            aliqua. Ut enim ad minim veniam, quis nostrud exercitation
            ullamco 
            </Text>
          </View>

          {/* BULLET 3 */}
          <View style={{ flexDirection: "row", marginTop: 15 }}>
            <View
              style={{
                width: 8,
                height: 8,
                borderRadius: 10,
                backgroundColor: "#BDBDBD",
                marginTop: 6,
                marginRight: 10,
              }}
            />
            <Text style={{ flex: 1, lineHeight: 22, color: "#444" }}>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit,
            sed do eiusmod tempor incididunt ut labore et dolore magna
            aliqua. Ut enim ad minim veniam, quis nostrud exercitation
            ullamco
            </Text>
          </View>
        </View>

        {/* BUTTON */}
        <TouchableOpacity
            onPress={() => router.push("/quiz")}
          style={{
            backgroundColor: "#6D6D6D",
            marginHorizontal: 40,
            paddingVertical: 15,
            borderRadius: 30,
            alignItems: "center",
            marginBottom: 40,
          }}
        >
          <Text style={{ color: "white", fontWeight: "600" }}>
            Next
          </Text>
        </TouchableOpacity>

      </ScrollView>
    </SafeAreaView>
  );
}