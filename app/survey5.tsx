import { View, Text, TouchableOpacity, Image } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { router } from "expo-router";
import { useState } from "react";

export default function Survey3() {
  const [selected, setSelected] = useState("Basic: Baru memulai");

  const categories = [
    "Basic: Baru memulai",
    "Menengah: Paham dasar keuangan",
    "Mahir: Paham perencanaan dan analisis",
  ];

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#ffffffff" }}>
      <View style={{ flex: 1, alignItems: "center", paddingTop: 60 }}>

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

        <View style={{
          width: "85%",
          backgroundColor: "#fff",
          borderRadius: 20,
          padding: 20,
          elevation: 4
        }}>
          <Text style={{ marginBottom: 80, fontSize: 20, color: "#6D6A6D", marginLeft: 3, lineHeight: 28, fontWeight: "400" }}>
            Kemampuan Finansial Anda saat ini (pilih yang paling sesuai):
          </Text>

          {categories.map((item) => {
            const isSelected = selected === item;

            return (
              <TouchableOpacity
                key={item}
                onPress={() => setSelected(item)}
                style={{
                  backgroundColor: isSelected ? "#BB1624D4" : "#ffffffff",
                    padding: 12,
                    borderWidth: 1,
                    borderColor: "#ceccccff",
                    borderRadius: 15,
                    marginBottom: 10,
                    alignItems: "center",
                    shadowColor: "#000",
                shadowOffset: {
                    width: 0,
                    height: 2,
                },
                shadowOpacity: 0.3,
                shadowRadius: 2,
                }}
              >
                <Text style={{ color: isSelected ? "#fff" : "#555" }}>
                  {item}
                </Text>
              </TouchableOpacity>
            );
          })}

          <TouchableOpacity
            onPress={() => router.push("/congrats")}
            style={{
              backgroundColor: "#BB1624",
              padding: 15,
              borderRadius: 20,
              alignItems: "center",
              marginTop: 200,
              shadowOffset: {
                width: 0,
                height: 4,
              },
              shadowOpacity: 0.3,
              shadowRadius: 2,
              
            }}
          >
            <Text style={{ color: "#fff" }}>Lanjut</Text>
          </TouchableOpacity>
        </View>

      </View>
    </SafeAreaView>
  );
}