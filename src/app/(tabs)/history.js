import { StyleSheet, View, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const History = () => {
  return (
    <SafeAreaView
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <View>
        <Text>this is your History</Text>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({});

export default History;
