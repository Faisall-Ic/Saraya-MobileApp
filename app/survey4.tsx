import { View, Text, TouchableOpacity, Image, ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useState } from "react";
import { router } from "expo-router";
import { LinearGradient } from "expo-linear-gradient";

export default function Survey4() {
  const [selected, setSelected] = useState<string[]>([]);

  const topics = [
    { title: "Kelola Keuangan", image: require("../assets/images/Group 105.png") },
    { title: "Akses Modal", image: require("../assets/images/undraw_pitching_re_fpgk 1.png") },
    { title: "Investasi", image: require("../assets/images/undraw_investment_re_rpk5 1.png") },
    { title: "Tabungan", image: require("../assets/images/undraw_vault_re_s4my 1.png") },
    { title: "Kelola Arus Kas", image: require("../assets/images/undraw_receipt_re_fre3 (1) 1.png") },
    { title: "Perencanaan Pajak", image: require("../assets/images/undraw_predictive_analytics_re_wxt8 1.png") },
    { title: "Asuransi Bisnis", image: require("../assets/images/undraw_security_on_re_e491 1.png") },
    { title: "Menyusun Anggaran", image: require("../assets/images/undraw_growth_chart_r99m 1.png") },
    { title: "Perencanaan Ekspansi", image: require("../assets/images/undraw_progress_data_re_rv4p 1.png") },
    { title: "Pemasaran Konten kon ten kopoff", image: require("../assets/images/undraw_social_media_re_sulg 1.png") },
    { title: "Strategi KOL", image: require("../assets/images/undraw_mobile_marketing_re_p77p 2.png") },
    { title: "Pemasaran Digital", image: require("../assets/images/undraw_marketing_re_7f1g 2.png") },
  ];

  const toggleSelect = (item: string) => {
    if (selected.includes(item)) {
      setSelected(selected.filter((i) => i !== item));
    } else if (selected.length < 3) {
      setSelected([...selected, item]);
    }
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#ffffffff" }}>
      <ScrollView contentContainerStyle={{ alignItems: "center", paddingTop: 40 }}>

        {/* 🔴 Logo */}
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
        <View style={{
          width: "90%",
          backgroundColor: "#fff",
          borderRadius: 20,
          padding: 20,
          elevation: 4
        }}>

          <Text style={{ marginBottom: 15,fontSize: 20, color: "#6D6A6D", lineHeight: 28, fontWeight: "400" }}>
            Apa jenis topik edukasi yang paling Anda butuhkan?
          </Text>

          <Text style={{ color: "#888", marginBottom: 40 }}>
            Pilih 3
          </Text>

          <View style={{ flexDirection: "row", flexWrap: "wrap", justifyContent: "space-between" }}>
            {topics.map((item) => {
              const isSelected = selected.includes(item.title);

              return (
                <TouchableOpacity
                key={item.title}
                onPress={() => toggleSelect(item.title)}
                style={{
                    width: "48%",
                    marginBottom: 15,
                    borderRadius: 15,
                    overflow: "hidden",
                }}
                >
                <LinearGradient
                    colors={
                    isSelected
                        ? ["#ff0011ff", "#97000fff"]   // lebih gelap kalau selected
                        : ["#BB1624", "#550A10"]   // merah gradient normal
                    }
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    style={{
                    padding: 15,
                    alignItems: "center",
                    }}
                >
                    <Image
                    source={item.image}
                    style={{ width: 100, height: 40, marginBottom: 8 }}
                    resizeMode="contain"
                    />

                    <Text
                    style={{
                        color: "#fff",
                        fontSize: 12,
                        textAlign: "center",
                    }}
                    >
                    {item.title}
                    </Text>
                </LinearGradient>
                </TouchableOpacity>
              );
            })}
          </View>

          <TouchableOpacity
            onPress={() => router.push("/survey5")}
            style={{
              backgroundColor: "#BB1624",
              padding: 15,
              borderRadius: 25,
              alignItems: "center",
              marginTop: 20
            }}
          >
            <Text style={{ color: "#fff" }}>Lanjut</Text>
          </TouchableOpacity>

        </View>
      </ScrollView>
    </SafeAreaView>
  );
}