import { View, Image } from "react-native";
import { useEffect } from "react";
import { router } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";

export default function Splash() {
  useEffect(() => {
    setTimeout(() => {
      router.replace("/started");
    }, 2000);
  }, []);

  return (
    <LinearGradient
        colors={["#9E0E1A", "#C5162B"]}
        style={{ flex: 1 }}
        >
        <SafeAreaView style={{ flex: 1 }}>
            <View
            style={{
                flex: 1,
                justifyContent: "center",
                alignItems: "center",
            }}
            >
            <Image
                source={require("../assets/images/Group 59.png")}
                style={{
                width: 190,
                height: 190,
                resizeMode: "contain",
                }}
            />
            </View>
        </SafeAreaView>
    </LinearGradient>
  );
}