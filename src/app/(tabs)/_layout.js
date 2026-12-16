import { StyleSheet, View } from "react-native";
import { Tabs } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

const Layout = () => {
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: "#6569e4",
        tabBarInactiveTintColor: "#928585",
        headerShown: false,
        tabBarStyle: {
          backgroundColor: "#252250",
          borderTopWidth: 0,
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Home",
          tabBarIcon: () => (
            <Ionicons name="home-outline" size={24} color="white" />
          ),
        }}
      />

      <Tabs.Screen
        name="settings"
        options={{
          title: "settings",
          tabBarIcon: () => (
            <Ionicons name="settings-outline" size={24} color="white" />
          ),
        }}
      />
      <Tabs.Screen
        name="history"
        options={{
          title: "History",
          tabBarIcon: () => (
            <Ionicons name="list-circle-outline" size={24} color="white" />
          ),
        }}
      />
      <Tabs.Screen
        name="FocusTime"
        options={{
          title: "Focus",
          href: null,
        }}
      />
    </Tabs>
  );
};

const styles = StyleSheet.create({});

export default Layout;
