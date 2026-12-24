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
import { router } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { useTasks } from "../../contexts/TasksContext,";
import { useColors } from "../../contexts/colorContext";

export default function App() {
  const { task, setTask, finishedTasks } = useTasks();
  const { colors } = useColors();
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
      <ImageBackground
        style={styles.background}
        source={require("../../../assets/tasksBackground.jpg")}
      >
        <SafeAreaView
          style={[styles.container, { backgroundColor: colors.background }]}
        >
          <View style={styles.InputContainer}>
            <TextInput
              style={styles.Input}
              mode="outlined"
              placeholder="what would you like to focus..."
              value={task}
              onChangeText={(text) => setTask(text)}
            />
            <TouchableOpacity
              style={[
                styles.fabButton,
                { color: colors.text, borderColor: colors.text },
              ]}
              onPress={() => {
                addTask();
              }}
            >
              <Text
                style={[
                  styles.fabText,
                  { color: colors.text, borderColor: colors.text },
                ]}
              >
                +
              </Text>
            </TouchableOpacity>
          </View>
          <View style={styles.focusedTasks}>
            <Text style={[styles.focusTitle, { color: colors.text }]}>
              Things You've focused on
            </Text>

            <ScrollView
              style={styles.taskContainer}
              contentContainerStyle={{
                display: "flex",
                alignItems: "flex-start",
                justifyContent: "center",
                marginTop: 30,
                marginLeft: 90,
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
                        isNewTask: "false",
                      },
                    });
                  }}
                >
                  <Text style={[styles.taskText, { color: colors.text }]}>
                    <Ionicons
                      name="radio-button-on-sharp"
                      size={18}
                      color={colors.text}
                    />{" "}
                    {task}
                  </Text>
                </Pressable>
              ))}
            </ScrollView>
          </View>
        </SafeAreaView>
        <Toast />
      </ImageBackground>
    </>
  );
}
const styles = StyleSheet.create({
  background: {
    flex: 1,
  },
  container: {
    flex: 1,
  },

  taskText: {
    fontWeight: 600,
    fontSize: 18,
    color: "white",
    marginTop: 8,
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
});
