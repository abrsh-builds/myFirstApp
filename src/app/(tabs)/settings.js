import { StyleSheet, View, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useColors } from "../../contexts/colorContext";

const Settings = () => {
  const { theme, mode, setMode } = useColors();
  return (
    <SafeAreaView style={styles.container}>
      <View>
        <Text style={styles.text}>this is settings screen</Text>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.background,
    color: "white",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  text: {
    color: theme.text,
  },
});

export default Settings;
