import { StyleSheet, View, Text, Pressable } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useColors } from "../../contexts/colorContext";
import { Ionicons } from "@expo/vector-icons";

export default function Settings() {
  const { isDark, colors, toggleTheme } = useColors();
  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: colors.background }]}
    >
      <View>
        <Text style={[styles.text, { color: colors.text }]}>
          this is settings screen
        </Text>
      </View>
      <View>
        <Pressable
          onPress={toggleTheme}
          style={[
            styles.toogleBtn,
            {
              borderColor: colors.text,
              backgroundColor: colors.buttonBackground,
            },
          ]}
        >
          <Ionicons
            name={isDark ? "sunny" : "moon"}
            size={24}
            color={colors.onPrimary}
          />
          <Text style={[styles.themeText, { color: colors.onPrimary }]}>
            {isDark ? "light mode" : "dark mode"}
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
    width: 100,
    height: 65,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 30,
    borderWidth: 2,
    borderRadius: 50,
  },
});
