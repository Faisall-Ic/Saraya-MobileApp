import React from "react";
import { View, Text, Image, ScrollView } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Info } from "lucide-react-native";

const leaderboardData = [
  { id: 1, name: "Gloria Mairani", xp: 1875 },
  { id: 2, name: "Gloria Mairani", xp: 1875 },
  { id: 3, name: "Gloria Mairani", xp: 1875 },
  { id: 4, name: "Gloria Mairani", xp: 1875 },
  { id: 5, name: "Gloria Mairani", xp: 1875 },
  { id: 6, name: "Gloria Mairani", xp: 1875 },
];

export default function LeaderboardSection() {
  return (
    <View style={{ flex: 1, backgroundColor: "#f2f2f2" }}>
      <ScrollView showsVerticalScrollIndicator={false}>
        
        {/* ===== HEADER ===== */}
        <LinearGradient
          colors={["#0D1B3E", "#102A5C"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={{
            paddingTop: 70,
            paddingHorizontal: 20,
            paddingBottom: 40,
            borderBottomLeftRadius: 40,
            borderBottomRightRadius: 40,
          }}
        >
          <View
            style={{
              flexDirection: "row",
              justifyContent: "center",
              alignItems: "center",
              position: "relative",
            }}
          >
            <Text
              style={{
                color: "white",
                fontSize: 20,
                fontWeight: "600",
              }}
            >
              Leaderboard
            </Text>

            <View style={{ position: "absolute", right: 0 }}>
              <Info size={22} color="white" />
            </View>
          </View>

          <View style={{ alignItems: "center", marginTop: 25 }}>
            <Image
              source={require("../../assets/images/Group 125.png")}
              style={{
                width: 80,
                height: 80,
                marginBottom: 15,
              }}
              resizeMode="contain"
            />

            <Text
              style={{
                color: "white",
                fontSize: 24,
                fontWeight: "600",
              }}
            >
              Desember
            </Text>

            <Text
              style={{
                color: "#C9D3F5",
                marginTop: 5,
              }}
            >
              Masuk 3 besar dan dapatkan hadiah!
            </Text>

            <Text
              style={{
                color: "white",
                marginTop: 10,
                fontWeight: "600",
              }}
            >
              30:00:00
            </Text>
          </View>
        </LinearGradient>

        {/* ===== LIST ===== */}
        <View style={{ marginTop: -30, paddingHorizontal: 20 }}>
          {leaderboardData.map((item, index) => {
            const rank = index + 1;

            const medalImages = {
              1: require("../../assets/images/medal-svgrepo-com 1.png"),
              2: require("../../assets/images/medal-svgrepo-com 2.png"),
              3: require("../../assets/images/medal-svgrepo-com 3.png"),
            };

            const gradientColors =
              rank === 1
                ? ["#F6E8B1", "#EAD48A"]
                : rank === 2
                ? ["#ECECEC", "#DADADA"]
                : rank === 3
                ? ["#F1D1B5", "#E6B18A"]
                : ["#FFFFFF", "#F3F3F3"];

            return (
              <LinearGradient
                key={item.id}
                colors={gradientColors}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={{
                  borderRadius: 16,
                  padding: 15,
                  marginBottom: 15,
                  flexDirection: "row",
                  alignItems: "center",
                  justifyContent: "space-between",
                  shadowColor: "#000",
                  shadowOpacity: 0.1,
                  shadowRadius: 6,
                  elevation: 3,
                }}
              >
                <View
                  style={{
                    flexDirection: "row",
                    alignItems: "center",
                  }}
                >
                  {/* Medal / Rank */}
                  {rank <= 3 ? (
                    <Image
                      source={medalImages[rank]}
                      style={{
                        width: 35,
                        height: 35,
                        marginRight: 12,
                      }}
                      resizeMode="contain"
                    />
                  ) : (
                    <View
                      style={{
                        width: 35,
                        marginRight: 12,
                        alignItems: "center",
                      }}
                    >
                      <Text style={{ fontWeight: "600" }}>{rank}</Text>
                    </View>
                  )}

                  {/* Avatar Dummy */}
                  <View
                    style={{
                      width: 40,
                      height: 40,
                      borderRadius: 20,
                      backgroundColor: "#999",
                      marginRight: 12,
                    }}
                  />

                  <Text
                    style={{
                      fontSize: 14,
                      fontWeight: "500",
                    }}
                  >
                    {item.name}
                  </Text>
                </View>

                <Text
                  style={{
                    fontWeight: "600",
                  }}
                >
                  {item.xp} XP
                </Text>
              </LinearGradient>
            );
          })}
        </View>
      </ScrollView>
    </View>
  );
}
