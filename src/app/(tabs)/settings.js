import { StyleSheet, View, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useColors } from "../../contexts/colorContext";

const Settings = () => {
  const { colors, toggleTheme, statusBarStyle } = useColors();
  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: colors.background }]}
    >
      <View>
        <Text style={[styles.text, { color: colors.text }]}>
          this is settings screen
        </Text>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    color: "white",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  text: {},
});

export default Settings;
