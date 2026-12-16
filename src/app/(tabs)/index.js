import { useState } from "react";
import {
  ImageBackground,
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Pressable,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { TextInput } from "react-native-paper";
import Toast from "react-native-toast-message";
import { SystemBars } from "react-native-edge-to-edge";
import { router, useLocalSearchParams } from "expo-router";

export default function App() {
  const [task, setTask] = useState("");
  const params = useLocalSearchParams();
  const finishedTasks = params.finishedTasks
    ? JSON.parse(params.finishedTasks)
    : [];

  const addTask = () => {
    const trimmed = task.trim();
    if (trimmed.length > 0) {
      setTask("");
      router.push({
        pathname: "/FocusTime",
        params: {
          selectedTask: trimmed,
          finishedTasks: JSON.stringify(finishedTasks),
          isNewTask: "true",
        },
      });
    }
  };

  return (
    <>
      <SystemBars style="light" />

      <SafeAreaView style={styles.container}>
        <View style={styles.InputContainer}>
          <TextInput
            style={styles.Input}
            mode="outlined"
            placeholder="what would you like to focus..."
            value={task}
            onChangeText={(text) => setTask(text)}
          />
          <TouchableOpacity
            style={styles.fabButton}
            onPress={() => {
              addTask();
            }}
          >
            <Text style={styles.fabText}>+</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.focusedTasks}>
          <Text style={styles.focusTitle}>Things we've focused on </Text>
          <ImageBackground
            style={styles.taskBackground}
            source={require("../../../assets/tasksBackground.jpg")}
          >
            <ScrollView
              style={styles.taskContainer}
              contentContainerStyle={{
                alignItems: "flex-start",
                marginTop: 20,
                paddingLeft: 30,
                justifyContent: "center",
              }}
            >
              {finishedTasks.map((task, index) => (
                <Pressable
                  key={index}
                  onLongPress={() => {
                    router.push({
                      pathname: "/FocusTime",
                      params: {
                        selectedTask: task,
                        finishedTasks: JSON.stringify(finishedTasks),
                        isNewTask: "false",
                      },
                    });
                  }}
                >
                  <Text style={styles.taskText}>• {task}</Text>
                </Pressable>
              ))}
            </ScrollView>
          </ImageBackground>
        </View>
      </SafeAreaView>

      <Toast />
    </>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#252250",
  },

  taskText: {
    marginRight: 30,
    fontWeight: 600,
    fontSize: 18,
    color: "white",
  },

  InputContainer: {
    padding: 20,
    flexDirection: "row",
  },
  Input: {
    flex: 1,
  },
  fabButton: {
    height: 60,
    width: 60,
    borderRadius: 50,
    backgroundColor: "transparent",
    borderWidth: 2,
    marginLeft: 7,
    borderColor: "white",
    alignItems: "center",
    justifyContent: "center",
  },
  fabText: {
    fontSize: 24,
    color: "#fff",
  },
  focusedTasks: {
    marginTop: 60,
    padding: 10,
  },
  focusTitle: {
    fontWeight: "bold",
    fontSize: 21,
    color: "#fff",
    paddingLeft: 20,
    marginBottom: 5,
  },
  list: {
    paddingLeft: 80,
    fontSize: 18,
    alignContent: "flex-start",
    color: "#fff",
  },
  taskBackground: {
    height: 500,
    width: 300,
    resizeMode: "cover",
    overflow: "hidden",
    borderRadius: 15,
    margin: 30,
    marginTop: 20,
  },
});
