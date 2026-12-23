import { Tabs } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { TasksProvider } from "../../contexts/TasksContext,";
import ColorProvider from "../../contexts/colorContext";

export default function Layout() {
  return (
    <ColorProvider>
      <TasksProvider>
        <TabNavigator />
      </TasksProvider>
    </ColorProvider>
  );
}

const TabNavigator = () => {
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: "#6569e4",
        tabBarInactiveTintColor: "#928585",
        headerShown: false,
        tabBarStyle: {
          height: 80,
          backgroundColor: "transparent",
          position: "absolute",
          borderTopWidth: 0,
          elevation: 0,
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
