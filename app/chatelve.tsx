import React from "react";
import {
  View,
  Text,
  ScrollView,
  TextInput,
  TouchableOpacity,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import { Menu, Edit3, Send } from "lucide-react-native";
import { useNavigation } from "@react-navigation/native";

export default function ChatElve() {
  const navigation = useNavigation();

  return (
    <LinearGradient
      colors={["#0A1F44", "#1B3C7A"]}
      style={{ flex: 1 }}
    >
      <SafeAreaView style={{ flex: 1 }}>
        
        {/* ===== HEADER ===== */}
        <View
          style={{
            paddingHorizontal: 20,
            paddingTop: 10,
            paddingBottom: 15,
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <Menu color="white" size={22} />

          <Text style={{ color: "white", fontSize: 18, fontWeight: "600" }}>
            Elve
          </Text>

          <Edit3 color="white" size={20} />
        </View>

        {/* ===== CHAT AREA ===== */}
        <ScrollView
          contentContainerStyle={{
            paddingHorizontal: 20,
            paddingBottom: 100,
          }}
          showsVerticalScrollIndicator={false}
        >
          {/* USER */}
          <View
            style={{
              alignSelf: "flex-end",
              backgroundColor: "#8ED6D8",
              padding: 14,
              borderRadius: 18,
              borderBottomRightRadius: 4,
              maxWidth: "75%",
              marginBottom: 15,
            }}
          >
            <Text>I just got a $500 payment from a design client</Text>
          </View>

          {/* AI */}
          <View
            style={{
              alignSelf: "flex-start",
              backgroundColor: "#1E2B4D",
              padding: 14,
              borderRadius: 18,
              borderBottomLeftRadius: 4,
              maxWidth: "80%",
              marginBottom: 20,
            }}
          >
            <Text style={{ color: "white" }}>
              Nice! I've logged $500 as income from design services.
              That adds to your monthly profit.
            </Text>
          </View>

          {/* USER */}
          <View
            style={{
              alignSelf: "flex-end",
              backgroundColor: "#8ED6D8",
              padding: 14,
              borderRadius: 18,
              borderBottomRightRadius: 4,
              maxWidth: "75%",
              marginBottom: 15,
            }}
          >
            <Text>Is my business healthy?</Text>
          </View>

          {/* AI */}
          <View
            style={{
              alignSelf: "flex-start",
              backgroundColor: "#1E2B4D",
              padding: 14,
              borderRadius: 18,
              borderBottomLeftRadius: 4,
              maxWidth: "80%",
              marginBottom: 20,
            }}
          >
            <Text style={{ color: "white" }}>
              This month, expenses are 65% of your revenue.
              That’s a bit high, ideally it should be under 50%.
              You’ll want to cut costs to stay healthier.
            </Text>
          </View>

          {/* USER */}
          <View
            style={{
              alignSelf: "flex-end",
              backgroundColor: "#8ED6D8",
              padding: 14,
              borderRadius: 18,
              borderBottomRightRadius: 4,
              maxWidth: "75%",
              marginBottom: 15,
            }}
          >
            <Text>How’s my cashflow this week?</Text>
          </View>

          {/* AI */}
          <View
            style={{
              alignSelf: "flex-start",
              backgroundColor: "#1E2B4D",
              padding: 14,
              borderRadius: 18,
              borderBottomLeftRadius: 4,
              maxWidth: "80%",
              marginBottom: 20,
            }}
          >
            <Text style={{ color: "white" }}>
              This week you earned $950 and spent $700.
              That leaves you with a $250 surplus.
              Good job your cashflow is positive 👍
            </Text>
          </View>

          {/* USER */}
          <View
            style={{
              alignSelf: "flex-end",
              backgroundColor: "#8ED6D8",
              padding: 14,
              borderRadius: 18,
              borderBottomRightRadius: 4,
              maxWidth: "75%",
              marginBottom: 15,
            }}
          >
            <Text>How can I save more money?</Text>
          </View>
        </ScrollView>

        {/* ===== INPUT BAR ===== */}
        <View
          style={{
            position: "absolute",
            bottom: 0,
            width: "100%",
            paddingHorizontal: 15,
            paddingVertical: 12,
            backgroundColor: "rgba(255,255,255,0.08)",
          }}
        >
          <View
            style={{
              backgroundColor: "rgba(255,255,255,0.15)",
              borderRadius: 25,
              flexDirection: "row",
              alignItems: "center",
              paddingHorizontal: 15,
              paddingVertical: 8,
            }}
          >
            <TextInput
              placeholder="Message Elve..."
              placeholderTextColor="#ccc"
              style={{ flex: 1, color: "white" }}
            />

            <TouchableOpacity>
              <Send color="#8ED6D8" size={20} />
            </TouchableOpacity>
          </View>

          <Text
            style={{
              fontSize: 10,
              color: "#B0C4FF",
              textAlign: "center",
              marginTop: 6,
            }}
          >
            Elve can make mistakes. Consider checking important information.
          </Text>
        </View>
      </SafeAreaView>
    </LinearGradient>
  );
}
