import { StyleSheet, View, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const Settings = () => {
  return (
    <SafeAreaView
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <View>
        <Text>welcome to settings</Text>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({});

export default Settings;
