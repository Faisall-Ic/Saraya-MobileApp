import React from "react";
import { View, Text, ScrollView, TouchableOpacity } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  Menu,
  ChevronDown,
  BarChart3,
  FileText,
  PieChart,
  Calendar,
  Settings,
  DollarSign,
  TrendingUp,
  CreditCard,
  PiggyBank,
} from "lucide-react-native";

export default function TrackKeuangan() {
  return (
    <LinearGradient
      colors={["#0A1F44", "#2A1F4D"]}
      style={{ flex: 1 }}
    >
      <SafeAreaView style={{ flex: 1 }}>
        <ScrollView showsVerticalScrollIndicator={false}>

          {/* ===== HEADER ===== */}
          <View style={{ paddingHorizontal: 20, paddingTop: 20 }}>
            <Menu color="white" size={22} />

            <Text
              style={{
                color: "white",
                fontSize: 20,
                fontWeight: "700",
                marginTop: 15,
                textAlign: "center"
              }}
            >
              Business Finance Dashboard
            </Text>

            <Text
              style={{
                color: "#9BB3FF",
                marginTop: 5,
                textAlign: "center"
              }}
            >
              Tracking 25 financial records
            </Text>

            {/* Dropdown */}
            <View
              style={{
                flexDirection: "row",
                marginTop: 20,
                gap: 10,
                justifyContent: "center",
                alignItems: "center"
              }}
            >
              <View
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                  backgroundColor: "#2D355B",
                  paddingHorizontal: 15,
                  paddingVertical: 8,
                  borderRadius: 12,
                }}
              >
                <Text style={{ color: "white", marginRight: 8 }}>🇺🇸</Text>
                <ChevronDown size={16} color="white" />
              </View>

              <View
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                  backgroundColor: "#2D355B",
                  paddingHorizontal: 15,
                  paddingVertical: 8,
                  borderRadius: 12,
                }}
              >
                <Text style={{ color: "white", marginRight: 8 }}>Rp</Text>
                <ChevronDown size={16} color="white" />
              </View>
            </View>
          </View>

          {/* ===== ICON TAB ===== */}
          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-around",
              marginTop: 25,
              marginHorizontal: 20,
              backgroundColor: "#1E2746",
              paddingVertical: 12,
              borderRadius: 15,
              borderWidth: 1,
              borderColor: "#2F3E63",
            }}
          >
            <BarChart3 color="#7ED6DF" size={20} />
            <FileText color="#9BB3FF" size={20} />
            <PieChart color="#9BB3FF" size={20} />
            <Calendar color="#9BB3FF" size={20} />
            <Settings color="#9BB3FF" size={20} />
          </View>

          {/* ===== CARD LIST ===== */}
          <View style={{ marginTop: 25, paddingHorizontal: 20 }}>

            {/* NET WORTH */}
            <FinanceCard
              title="Net Worth"
              amount="Rp 50,350,000"
              subtitle="Total financial position"
              icon={<DollarSign size={22} color="#7ED6DF" />}
              bgIcon="#243A55"
            />

            {/* REVENUE */}
            <FinanceCard
              title="Total Revenue"
              amount="Rp 20,620,000"
              subtitle="All-time revenue"
              icon={<TrendingUp size={22} color="#4ADE80" />}
              bgIcon="#1F3A2F"
            />

            {/* EXPENSES */}
            <FinanceCard
              title="Total Expenses"
              amount="Rp 200,340,000"
              subtitle="All-time expenses"
              icon={<CreditCard size={22} color="#FF6B6B" />}
              bgIcon="#3A1F2F"
            />

            {/* PROFIT */}
            <FinanceCard
              title="Total Profit"
              amount="Rp -179,720,000"
              subtitle="Total net profit"
              icon={<PiggyBank size={22} color="#C084FC" />}
              bgIcon="#2D1F46"
            />
          </View>

          <View style={{ height: 80 }} />
        </ScrollView>
      </SafeAreaView>
    </LinearGradient>
  );
}

/* ===== REUSABLE CARD ===== */
function FinanceCard({ title, amount, subtitle, icon, bgIcon }) {
  return (
    <View
      style={{
        backgroundColor: "#1E2746",
        borderRadius: 20,
        padding: 20,
        marginBottom: 20,
        borderWidth: 1,
        borderColor: "#2F3E63",
      }}
    >
      <Text style={{ color: "#9BB3FF", marginBottom: 8 }}>
        {title}
      </Text>

      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <Text
          style={{
            color: "white",
            fontSize: 18,
            fontWeight: "700",
          }}
        >
          {amount}
        </Text>

        <View
          style={{
            backgroundColor: bgIcon,
            padding: 12,
            borderRadius: 12,
          }}
        >
          {icon}
        </View>
      </View>

      <Text
        style={{
          color: "#4ADE80",
          marginTop: 10,
          fontSize: 12,
        }}
      >
        {subtitle}
      </Text>
    </View>
  );
}