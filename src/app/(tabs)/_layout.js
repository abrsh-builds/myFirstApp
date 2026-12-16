import { StyleSheet, View } from "react-native";
import { Tabs } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { useContext } from "react";
import { TasksContext } from "../../contexts/TasksContext,";
import { TasksProvider } from "../../contexts/TasksContext,";

export default function Layout() {
  return (
    <TasksProvider>
      <TabNavigator />
    </TasksProvider>
  );
}

const TabNavigator = () => {
  const { setFinishedTasks, activeTask, setActiveTask } =
    useContext(TasksContext);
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
        listeners={{
          tabPress: () => {
            if (activeTask) {
              setFinishedTasks((prev) => [activeTask, ...prev]);
            }
          },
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
