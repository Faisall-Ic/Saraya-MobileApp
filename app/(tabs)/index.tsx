import React, { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Image,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Zap, Bell, Play, ArrowLeft } from "lucide-react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Modal } from "react-native";
import { X } from "lucide-react-native";
import { BlurView } from "expo-blur";
import { useNavigation } from "@react-navigation/native";
import { router } from "expo-router";


export default function Home() {
  const [showStreak, setShowStreak] = React.useState(false);
  const [showNotif, setShowNotif] = useState(false);
  const navigation = useNavigation();
  return (
    <LinearGradient
      colors={["#0A1F44", "#1B3C7A"]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={{ flex: 1 }}
    >
      <SafeAreaView style={{ flex: 1 }}>
        <ScrollView showsVerticalScrollIndicator={false}>

          {/* ================= HEADER ================= */}
          <View style={{ paddingHorizontal: 20, paddingTop: 20 }}>
            <View
              style={{
                flexDirection: "row",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <View>
                <Text style={{ color: "white", fontSize: 24, fontWeight: "700" }}>
                  Selamat datang,
                </Text>
                <Text style={{ color: "white", fontSize: 22 }}>
                  Gloria!
                </Text>
              </View>

              <View style={{ flexDirection: "row", gap: 18 }}>
                <TouchableOpacity onPress={() => setShowStreak(true)}>
                  <Zap color="white" size={22} />
                </TouchableOpacity>
                <TouchableOpacity onPress={() => navigation.navigate("notifikasi")}>
                  <Bell size={22} color="white" />
                </TouchableOpacity>
              </View>
            </View>
          </View>

          {/* ================= HERO CARD ================= */}
          <LinearGradient
            colors={["#6A2C70", "#B83B5E"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={{
              marginHorizontal: 20,
              marginTop: 20,
              borderRadius: 25,
              padding: 20,
              height: 190,
              overflow: "hidden",
              justifyContent: "center",
            }}
          >
            {/* CEWE ABSOLUTE BIAR GEDE */}
            <Image
              source={require("../../assets/images/2dba687dd3060833ee546a872da91eef95554099.png")}
              style={{
                position: "absolute",
                left: -25,
                bottom: 0,
                width: 225,
                height: 170,
                resizeMode: "cover",
              }}
            />

            {/* TEXT SIDE */}
            <View style={{ marginLeft: 130 }}>
              <Text
                style={{
                  color: "white",
                  fontSize: 17,
                  fontWeight: "600",
                }}
              >
                Apa kamu sudah siap?
              </Text>

              <Text
                style={{
                  color: "#FDEAEA",
                  fontSize: 12,
                  marginTop: 6,
                }}
              >
                Bawa bisnismu ke level baru bersama Elve, teman perjalanan suksesmu!
              </Text>

              <TouchableOpacity
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                }}
              >
                <Text style={{ color: "white", marginRight: 8, marginLeft : 35, marginTop : 20 }}>
                  Mulai Sekarang
                </Text>

                <View
                  style={{
                    backgroundColor: "white",
                    width: 32,
                    height: 32,
                    borderRadius: 16,
                    justifyContent: "center",
                    alignItems: "center",
                    marginTop : 20
                  }}
                >
                  <Play size={16} color="#B83B5E" />
                </View>
              </TouchableOpacity>
            </View>
          </LinearGradient>

          {/* ================= POINT & COIN ================= */}
          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              marginHorizontal: 20,
              marginTop: 20,
            }}
          >
            {/* XP */}
            <View
              style={{
                flex: 1,
                backgroundColor: "#5D7BEA",
                padding: 15,
                borderRadius: 18,
                marginRight: 10,
                flexDirection: "row",
                alignItems: "center",
              }}
            >
              <Image
                source={require("../../assets/images/Group 153.png")}
                style={{ width: 40, height: 40 }}
              />
              <View style={{ marginLeft: 10 }}>
                <Text style={{ color: "white", fontWeight: "700", fontSize: 16 }}>
                  1000
                </Text>
                <Text style={{ color: "white", fontSize: 12 }}>
                  Total Poin
                </Text>
              </View>
            </View>

            {/* COIN */}
            <View
              style={{
                flex: 1,
                backgroundColor: "#FF4D5A",
                padding: 15,
                borderRadius: 18,
                marginLeft: 10,
                flexDirection: "row",
                alignItems: "center",
              }}
            >
              <Image
                source={require("../../assets/images/1b566dba73e4d7c5be92d3a2d34023e65f539ff1.png")}
                style={{ width: 40, height: 40 }}
              />
              <View style={{ marginLeft: 10 }}>
                <Text style={{ color: "white", fontWeight: "700", fontSize: 16 }}>
                  200
                </Text>
                <Text style={{ color: "white", fontSize: 12 }}>
                  Koin
                </Text>
              </View>
            </View>
          </View>

          {/* ================= LAYANAN BISNIS ================= */}
          <View style={{ marginHorizontal: 20, marginTop: 25 }}>
            <Text style={{ color: "white", fontSize: 18, fontWeight: "700", marginBottom: 15 }}>
              Layanan Bisnis
            </Text>

            <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
  
              {/* CHAT ELVE */}
              <TouchableOpacity
                onPress={() => router.push('/chatelve')}
                style={{
                  width: "48%",
                  backgroundColor: "#6C7BA8",
                  borderRadius: 20,
                  paddingVertical: 25,
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                {/* PRO BADGE */}
                <View
                  style={{
                    position: "absolute",
                    top: 10,
                    right: 10,
                    backgroundColor: "#FFD700",
                    paddingHorizontal: 8,
                    paddingVertical: 3,
                    borderRadius: 10,
                  }}
                >
                  <Text style={{ fontSize: 10, fontWeight: "700", color: "#000" }}>
                    Pro
                  </Text>
                </View>

                <Image
                  source={require("../../assets/images/ca14d5ed8b36fe255b8845f897464faab67fd30d.png")} // ganti sesuai asset lu
                  style={{ width: 55, height: 55, marginBottom: 12 }}
                  resizeMode="contain"
                />

                <Text
                  style={{
                    color: "white",
                    fontSize: 14,
                    fontWeight: "600",
                  }}
                >
                  Chat Elve
                </Text>
              </TouchableOpacity>

              {/* TRACK KEUANGAN */}
              <TouchableOpacity
                onPress={() => router.push('/trackkeuangan')}
                style={{
                  width: "48%",
                  backgroundColor: "#6C7BA8",
                  borderRadius: 20,
                  paddingVertical: 25,
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                {/* PRO BADGE */}
                <View
                  style={{
                    position: "absolute",
                    top: 10,
                    right: 10,
                    backgroundColor: "#FFD700",
                    paddingHorizontal: 8,
                    paddingVertical: 3,
                    borderRadius: 10,
                  }}
                >
                  <Text style={{ fontSize: 10, fontWeight: "700", color: "#000" }}>
                    Pro
                  </Text>
                </View>
                
                <Image
                  source={require("../../assets/images/8caf5b4d1fac1e0dca6c9a48caecd2656ab6a430.png")} // ganti sesuai asset lu
                  style={{ width: 55, height: 55, marginBottom: 12 }}
                  resizeMode="contain"
                />

                <Text
                  style={{
                    color: "white",
                    fontSize: 14,
                    fontWeight: "600",
                  }}
                >
                  Track Keuangan
                </Text>
              </TouchableOpacity>

            </View>
          </View>

          {/* ================= SPECIAL SECTION ================= */}
          <View style={{ marginHorizontal: 20, marginTop: 30 }}>
            <Text style={{ color: "white", fontSize: 18, fontWeight: "700", marginBottom: 15 }}>
              Special Untuk Kamu
            </Text>

            <Image
              source={require("../../assets/images/Group 180.png")}
              style={{
                width: "100%",
                height: 145,
                borderRadius: 15,
                resizeMode: "cover",
              }}
            />
          </View>

          {/* DISCLAIMER */}
          <Text
            style={{
              color: "#B0C4FF",
              fontSize: 9,
              marginHorizontal: 20,
              marginTop: 15,
              lineHeight: 10,
            }}
          >
            Disclaimer: Konten ini bersifat edukatif dan bukan merupakan saran keuangan.
            Untuk keputusan finansial, harap konsultasikan dengan profesional yang berkompeten.
          </Text>
        </ScrollView>
        <Modal visible={showStreak} transparent animationType="fade">
          <View style={{ flex: 1 }}>

            {/* 🔥 BLUR BACKGROUND */}
            <BlurView
              intensity={15}
              tint="light"
              style={{
                position: "absolute",
                width: "100%",
                height: "100%",
              }}
            />

            {/* 🔥 CENTER CARD */}
            <View
              style={{
                flex: 1,
                justifyContent: "center",
                alignItems: "center",
                paddingHorizontal: 20,
              }}
            >
              <View
                style={{
                  width: "100%",
                  backgroundColor: "white",
                  borderRadius: 30,
                  padding: 25,
                  elevation: 10,
                }}
              >
                {/* CLOSE */}
                <TouchableOpacity
                  onPress={() => setShowStreak(false)}
                  style={{
                    position: "absolute",
                    right: 20,
                    top: 20,
                    zIndex: 10,
                  }}
                >
                  <X size={20} color="#111" />
                </TouchableOpacity>

                {/* TITLE */}
                <Text style={{ fontSize: 18, fontWeight: "600", marginTop: 10 }}>
                  Streak Belajar Kamu
                </Text>

                {/* NUMBER */}
                <View style={{ flexDirection: "row", alignItems: "flex-end" }}>
                  <Text style={{ fontSize: 42, fontWeight: "700" }}>20</Text>
                  <Text style={{ marginLeft: 5, marginBottom: 8 }}>Hari</Text>
                </View>

                <Zap
                  size={65}
                  color="#C5283D"
                  style={{ position: "absolute", right: 35, top: 40 }}
                />

                {/* WEEK */}
                <View
                  style={{
                    backgroundColor: "#C5283D",
                    borderRadius: 20,
                    paddingVertical: 15,
                    marginTop: 15,
                  }}
                >
                  <View
                    style={{
                      flexDirection: "row",
                      justifyContent: "space-around",
                    }}
                  >
                    {["S", "S", "R", "K", "J", "S", "M"].map((d, i) => (
                      <View key={i} style={{ alignItems: "center" }}>
                        <Text style={{ color: "white", marginBottom: 8 }}>{d}</Text>
                        <View
                          style={{
                            width: 28,
                            height: 28,
                            borderRadius: 14,
                            backgroundColor:
                              i === 0 ? "#FFB8B8" : "white",
                            borderWidth: 2,
                            borderColor: "white",
                          }}
                        />
                      </View>
                    ))}
                  </View>
                </View>

                <Text style={{ textAlign: "center", marginTop: 20 }}>
                  Reward untuk kamu!
                </Text>

                <View
                  style={{
                    alignSelf: "center",
                    backgroundColor: "#F5B32F",
                    paddingHorizontal: 20,
                    paddingVertical: 8,
                    borderRadius: 20,
                    marginTop: 10,
                    flexDirection: "row",
                    alignItems: "center",
                  }}
                >
                  <Image
                    source={require("../../assets/images/Group 153.png")}
                    style={{ width: 20, height: 20, marginRight: 5 }}
                  />
                  <Text style={{ fontWeight: "700", color: "white" }}>30</Text>
                </View>

                <Text
                  style={{
                    textAlign: "center",
                    fontSize: 12,
                    marginTop: 10,
                  }}
                >
                  Kumpulkan poin dan dapatkan hadiahnya
                </Text>

                <TouchableOpacity
                  style={{
                    backgroundColor: "#C5283D",
                    paddingVertical: 14,
                    borderRadius: 20,
                    marginTop: 20,
                  }}
                >
                  <Text
                    style={{
                      color: "white",
                      textAlign: "center",
                      fontWeight: "600",
                    }}
                  >
                    Klaim Sekarang!
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </Modal>
      </SafeAreaView>
    </LinearGradient>
  );
}