import { StyleSheet, View, Text, Pressable } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useColors } from "../../contexts/colorContext";
import { SystemBars } from "react-native-edge-to-edge";
import { Ionicons } from "@expo/vector-icons";

export default function Settings() {
  const { isDark, colors, toggleTheme, statusBarStyle } = useColors();
  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: colors.background }]}
    >
      <SystemBars style={statusBarStyle} />
      <View>
        <Text style={[styles.text, { color: colors.text }]}>
          this is settings screen
        </Text>
      </View>
      <View>
        <Pressable onPress={toggleTheme} style={styles.toogleBtn}>
          <Ionicons
            name={isDark ? "sunny-outline" : "moon-outline"}
            size={24}
            color={colors.text}
          />{" "}
          <Text style={{ color: colors.text }}>
            {isDark ? "switch to light mode" : "switch to dark mode"}
          </Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    color: "white",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  text: {
    fontSize: 22,
  },
  toogleBtn: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 30,
  },
});
