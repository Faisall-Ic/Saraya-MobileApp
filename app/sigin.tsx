import { View, Text, TextInput, TouchableOpacity, Image } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Eye, EyeOff } from "lucide-react-native";
import { useState } from "react";
import { router } from "expo-router";

export default function Sigin() {
  const [remember, setRemember] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#ffffffff" }}>
      <View style={{ flex: 1, alignItems: "center", paddingTop: 60 }}>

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
          Sign In
        </Text>

        <Text style={{ color: "#6D6A6D", marginBottom: 15, fontSize: 18, alignItems: "flex-start", justifyContent: "flex-start", width: "85%" }}>
          Masuk ke akun Anda
        </Text>

        {/* Card */}
        <View style={{
          width: "85%",
        }}>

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

          {/* Remember + Forgot */}
          <View style={{
            flexDirection: "row",
            justifyContent: "space-between",
            marginTop: 10
          }}>
            <TouchableOpacity onPress={() => setRemember(!remember)}>
              <Text style={{ color: "#6B7280" }}>Ingat saya</Text>
            </TouchableOpacity>

            <Text style={{ color: "#2563EB", fontWeight: "500" }}>
              Lupa password?
            </Text>
          </View>

          {/* Button Masuk */}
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
            <Text style={{ color: "#fff", fontSize: 16 }}>Masuk</Text>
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

          {/* Facebook */}
          <TouchableOpacity style={{
            backgroundColor: "#fff",
            padding: 14,
            borderRadius: 12,
            alignItems: "center",
            elevation: 2,
            marginTop: 5,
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
                source={require("../assets/images/95179c188fc5ef25952e8008e19b8e7d27ba0b17.png")}
                style={{ width: 20, height: 20, marginRight: 10 }}
            />
            <Text>Masuk dengan Facebook</Text>
            </TouchableOpacity>

          {/* Sign Up */}
          <TouchableOpacity
            onPress={() => router.push("/sigup")}
            style={{ marginTop: 20 }}
          >
            <Text style={{ textAlign: "center", color: "#6B7280" }}>
              Belum punya akun?{" "}
              <Text style={{ color: "#2563EB", fontWeight: "600" }}>
                Daftar
              </Text>
            </Text>
          </TouchableOpacity>

        </View>
      </View>
    </SafeAreaView>
  );
}