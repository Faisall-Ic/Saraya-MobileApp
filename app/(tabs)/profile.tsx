import React from "react";
import { View, Text, Image, ScrollView, TouchableOpacity } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { BookOpen, Flame, Target } from "lucide-react-native";

export default function ProfileScreen() {
  return (
    <View style={{ flex: 1, backgroundColor: "#F5F5F5" }}>
      <ScrollView showsVerticalScrollIndicator={false}>
        
        {/* ===== HEADER ===== */}
        <LinearGradient
          colors={["#0D1B3E", "#0B2554"]}
          style={{
            paddingTop: 120,
            paddingHorizontal: 20,
            paddingBottom: 40,
            borderBottomLeftRadius: 40,
            borderBottomRightRadius: 40,
          }}
        >
          <View style={{ flexDirection: "row", alignItems: "center" }}>
            
            <Image
              source={require("../../assets/images/fdef365b64261acd3dc830f88ea103670a8c769e.jpg")}
              style={{
                width: 80,
                height: 80,
                borderRadius: 40,
                borderWidth: 3,
                borderColor: "#F5A623",
              }}
            />

            <View style={{ marginLeft: 15, flex: 1 }}>
              <Text
                style={{
                  color: "white",
                  fontSize: 18,
                  fontWeight: "600",
                }}
              >
                Gloria Mairani
              </Text>

              <Text style={{ color: "#C9D3F5", marginTop: 4 }}>
                Kopi Konco
              </Text>
            </View>

            <TouchableOpacity>
              <Text style={{ color: "white" }}>Ubah</Text>
            </TouchableOpacity>
          </View>
        </LinearGradient>

        {/* ===== STATISTIK ===== */}
        <View style={{ paddingHorizontal: 25, marginTop: 25 }}>
          <Text
            style={{
              color: "#C62828",
              fontWeight: "600",
              marginBottom: 15,
            }}
          >
            Statistik
          </Text>

          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              flexWrap: "wrap",
            }}
          >
            {/* LESSON */}
           <View style={{ width: "48%", marginBottom: 20 }}>
            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
              }}
            >
              <View
                style={{
                  backgroundColor: "#C62828",
                  width: 60,
                  height: 60,
                  borderRadius: 30,
                  alignItems: "center",
                  justifyContent: "center",
                  marginRight: 12,
                }}
              >
                <BookOpen size={24} color="white" />
              </View>

                <View>
                  <Text style={{ fontWeight: "700", fontSize: 16 }}>
                    10
                  </Text>
                  <Text style={{ color: "#666" }}>
                    Lesson
                  </Text>
                </View>
              </View>
            </View>


            {/* STREAK */}
            <View style={{ width: "48%", marginBottom: 20 }}>
            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
              }}
            >
              <View
                style={{
                  backgroundColor: "#C62828",
                  width: 60,
                  height: 60,
                  borderRadius: 30,
                  alignItems: "center",
                  justifyContent: "center",
                  marginRight: 12,
                }}
              >
                <Flame size={24} color="white" />
              </View>

                <View>
                  <Text style={{ fontWeight: "700", fontSize: 16 }}>
                    20
                  </Text>
                  <Text style={{ color: "#666" }}>
                    Streak
                  </Text>
                </View>
              </View>
            </View>

            {/* XP (IMAGE) */}
            <View style={{ width: "48%", marginBottom: 20 }}>
            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
              }}
            >
              <View
                style={{
                  backgroundColor: "#C62828",
                  width: 60,
                  height: 60,
                  borderRadius: 30,
                  alignItems: "center",
                  justifyContent: "center",
                  marginRight: 12,
                }}
              >
              <Image
                source={require("../../assets/images/Group 153.png")}
                style={{ width: 26, height: 26 }}
                resizeMode="contain"
              />

              </View>

                <View>
                  <Text style={{ fontWeight: "700", fontSize: 16 }}>
                    120
                  </Text>
                  <Text style={{ color: "#666" }}>
                    XP
                  </Text>
                </View>
              </View>
            </View>

            {/* AKURASI */}
             <View style={{ width: "48%", marginBottom: 20 }}>
            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
              }}
            >
              <View
                style={{
                  backgroundColor: "#C62828",
                  width: 60,
                  height: 60,
                  borderRadius: 30,
                  alignItems: "center",
                  justifyContent: "center",
                  marginRight: 12,
                }}
              >
                <Target size={24} color="white" />
              </View>

                <View>
                  <Text style={{ fontWeight: "700", fontSize: 16 }}>
                    70%
                  </Text>
                  <Text style={{ color: "#666" }}>
                    Akurasi
                  </Text>
                </View>
              </View>
            </View>
          </View>
        </View>

        {/* ===== AKUN ===== */}
        <View style={{ paddingHorizontal: 25, marginTop: 10 }}>
          <Text
            style={{
              color: "#C62828",
              fontWeight: "600",
              marginBottom: 15,
            }}
          >
            Akun
          </Text>

          {["Detail Bisnis", "Ubah Kata Sandi"].map((item, index) => (
            <TouchableOpacity
              key={index}
              style={{
                paddingVertical: 15,
                borderBottomWidth: 0.5,
                borderColor: "#ddd",
                flexDirection: "row",
                justifyContent: "space-between",
              }}
            >
              <Text>{item}</Text>
              <Text>{">"}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* ===== TENTANG ===== */}
        <View style={{ paddingHorizontal: 25, marginTop: 20 }}>
          <Text
            style={{
              color: "#C62828",
              fontWeight: "600",
              marginBottom: 15,
            }}
          >
            Tentang
          </Text>

          {[
            "Keuntungan Belajar di Saraya",
            "Syarat dan Ketentuan",
            "Kebijakan Privasi",
          ].map((item, index) => (
            <TouchableOpacity
              key={index}
              style={{
                paddingVertical: 15,
                borderBottomWidth: 0.5,
                borderColor: "#ddd",
                flexDirection: "row",
                justifyContent: "space-between",
              }}
            >
              <Text>{item}</Text>
              <Text>{">"}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* ===== BUTTON KELUAR ===== */}
        <View style={{ paddingHorizontal: 25, marginTop: 30 }}>
          <TouchableOpacity
            style={{
              backgroundColor: "#6E8BC3",
              paddingVertical: 15,
              borderRadius: 15,
              alignItems: "center",
              shadowColor: "#000",
              shadowOpacity: 0.2,
              shadowRadius: 6,
              elevation: 4,
            }}
          >
            <Text style={{ color: "white", fontWeight: "600" }}>
              Keluar
            </Text>
          </TouchableOpacity>
        </View>

        <View style={{ height: 80 }} />
      </ScrollView>
    </View>
  );
}
