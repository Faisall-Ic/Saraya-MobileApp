import { View, Text, TextInput, TouchableOpacity, Image } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Eye, EyeOff } from "lucide-react-native";
import { useState } from "react";
import { router } from "expo-router";

export default function Sigup() {
  const [remember, setRemember] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#ffffffff" }}>
      <View style={{ flex: 1, alignItems: "center", paddingTop: 40 }}>

        {/* 🔴 Logo Bulat */}
        <View style={{
          width: 80,
          height: 80,
          borderRadius: 40,
          justifyContent: "center",
          alignItems: "center",
          elevation: 6,
          marginBottom: 10
        }}>
          <Image
            source={require("../assets/images/Group 166.png")}
            style={{ width: 80, height: 80, resizeMode: "contain" }}
          />
        </View>

        {/* Title */}
        <Text style={{ fontSize: 36, color: "#6B7280", marginBottom: 25 }}>
          Sign Up
        </Text>

        <Text style={{ color: "#6D6A6D", marginBottom: 15, fontSize: 18, alignItems: "flex-start", justifyContent: "flex-start", width: "85%" }}>
          Daftar akun Anda
        </Text>

        {/* Card */}
        <View style={{
          width: "85%",
        }}>

          {/* Nama */}
          <View style={{
            backgroundColor: "#fff",
            borderRadius: 12,
            padding: 14,
            marginBottom: 15,
            elevation: 2,
            borderColor: "#d4d4d4ff",
            borderWidth: 1,
            shadowColor: "#000",
              shadowOffset: {
                width: 0,
                height: 2,
              },
              shadowOpacity: 0.3,
              shadowRadius: 2,
          }}>
            <TextInput placeholder="Nama" />
          </View>

          {/* Username */}
          <View style={{
            backgroundColor: "#fff",
            borderRadius: 12,
            padding: 14,
            marginBottom: 15,
            elevation: 2,
            borderColor: "#d4d4d4ff",
            borderWidth: 1,
            shadowColor: "#000",
              shadowOffset: {
                width: 0,
                height: 2,
              },
              shadowOpacity: 0.3,
              shadowRadius: 2,
          }}>
            <TextInput placeholder="Username" />
          </View>
          
          {/* Email */}
          <View style={{
            backgroundColor: "#fff",
            borderRadius: 12,
            padding: 14,
            marginBottom: 15,
            elevation: 2,
            borderColor: "#d4d4d4ff",
            borderWidth: 1,
            shadowColor: "#000",
              shadowOffset: {
                width: 0,
                height: 2,
              },
              shadowOpacity: 0.3,
              shadowRadius: 2,
          }}>
            <TextInput placeholder="Email" />
          </View>

          {/* Password */}
         <View style={{
            backgroundColor: "#fff",
            borderRadius: 12,
            padding: 14,
            elevation: 2,
            flexDirection: "row",
            alignItems: "center",
            borderColor: "#d4d4d4ff",
            borderWidth: 1,
            shadowColor: "#000",
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.3,
            shadowRadius: 2,
            }}>
            <TextInput
                    placeholder="Password"
                    secureTextEntry={!showPassword}
                    style={{ flex: 1, fontSize: 16 }}
                />

                <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
                    {showPassword ? (
                    <EyeOff size={22} color="#777" />
                    ) : (
                    <Eye size={22} color="#777" />
                    )}
                </TouchableOpacity>
            </View>

          {/* Button Daftar */}
          <TouchableOpacity onPress={() => router.push("/welcome")} style={{
            backgroundColor: "#C5162B",
            padding: 16,
            borderRadius: 19,
            alignItems: "center",
            marginTop: 20,
            elevation: 4,
            shadowColor: "#000",
              shadowOffset: {
                width: 0,
                height: 2,
              },
              shadowOpacity: 0.3,
              shadowRadius: 2,
          }}>
            <Text style={{ color: "#fff", fontSize: 16 }}>Daftar</Text>
          </TouchableOpacity>

          {/* atau */}
          <Text style={{
            textAlign: "center",
            marginVertical: 18,
            color: "#9CA3AF"
          }}>
            atau
          </Text>

          {/* Google */}
          <TouchableOpacity style={{
            backgroundColor: "#fff",
            padding: 14,
            borderRadius: 12,
            alignItems: "center",
            marginBottom: 10,
            elevation: 2,
            borderColor: "#d4d4d4ff",
            borderWidth: 1,
            shadowColor: "#000",
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.3,
            shadowRadius: 2,
            flexDirection: "row",
            justifyContent: "center"
            }}>
            <Image
                source={require("../assets/images/Group 103.png")}
                style={{ width: 20, height: 20, marginRight: 10 }}
            />
            <Text>Masuk dengan Google</Text>
            </TouchableOpacity>

          {/* Sign Up */}
          <TouchableOpacity
            onPress={() => router.push("/sigin")}
            style={{ marginTop: 5 }}
          >
            <Text style={{ textAlign: "center", color: "#6B7280" }}>
              Sudah punya akun?{" "}
              <Text style={{ color: "#2563EB", fontWeight: "600" }}>
                Masuk
              </Text>
            </Text>
          </TouchableOpacity>

        </View>
      </View>
    </SafeAreaView>
  );
} 