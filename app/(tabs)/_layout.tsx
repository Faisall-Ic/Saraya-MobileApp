import { Tabs } from "expo-router";
import React from "react";
import { View, Text } from "react-native";
import { Home, Trophy, BookOpen, Gift, User, Medal, UserCircle } from "lucide-react-native";

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: false,
        tabBarStyle: {
          backgroundColor: "#0A1F44",
          height: 85,
          borderTopWidth: 0,
          elevation: 10,
        },
      }}
    >
      {/* HOME */}
      <Tabs.Screen
        name="index"
        options={{
          tabBarIcon: ({ focused }) => (
            <TabItem
              focused={focused}
              icon={<Home size={22} />}
              label="Home"
            />
          ),
        }}
      />

      {/* LEADERBOARD */}
      <Tabs.Screen
        name="leaderboard"
        options={{
          tabBarIcon: ({ focused }) => (
            <TabItem
              focused={focused}
              icon={<Trophy size={22} />}
              label="Leaderboard"
            />
          ),
        }}
      />

      {/* LESSON (CENTER BUTTON) */}
      <Tabs.Screen
        name="lesson"
        options={{
          tabBarIcon: ({ focused }) => (
            <CenterButton focused={focused} />
          ),
        }}
      />

      {/* REWARD */}
      <Tabs.Screen
        name="reward"
        options={{
          tabBarIcon: ({ focused }) => (
            <TabItem
              focused={focused}
              icon={<Medal size={22} />}
              label="Reward"
            />
          ),
        }}
      />

      {/* PROFILE */}
      <Tabs.Screen
        name="profile"
        options={{
          tabBarIcon: ({ focused }) => (
            <TabItem
              focused={focused}
              icon={<UserCircle size={22} />}
              label="Profile"
            />
          ),
        }}
      />
    </Tabs>
  );
}

/* ================= COMPONENT TAB BIASA ================= */

const TabItem = ({ icon, label, focused }) => {
  return (
    <View
      style={{
        alignItems: "center",
        justifyContent: "center",
        width: 70, // ini yang bikin gak kepotong
        marginTop: 25,
      }}
    >
      {React.cloneElement(icon, {
        color: focused ? "#5D7BEA" : "white",
      })}

      <Text
        numberOfLines={1}
        style={{
          color: focused ? "#5D7BEA" : "white",
          fontSize: 11,
          marginTop: 4,
          textAlign: "center",
        }}
      >
        {label}
      </Text>
    </View>
  );
};

/* ================= CENTER BUTTON ================= */

const CenterButton = ({ focused }) => {
  return (
    <View
      style={{
        position: "absolute",
        top: -50,
        alignItems: "center",
        marginLeft: 15,
      }}
    >
      <View
        style={{
          width: 75,
          height: 75,
          borderRadius: 40,
          backgroundColor: focused ? "#4C6EF5" : "#5D7BEA",
          justifyContent: "center",
          alignItems: "center",
          borderWidth: 4,
          borderColor: "white",
        }}
      >
        <BookOpen size={30} color="white" />
      </View>

      <Text
        style={{
          color: "white",
          marginTop: 6,
          fontWeight: "600",
        }}
      >
        Lesson
      </Text>
    </View>
  );
};