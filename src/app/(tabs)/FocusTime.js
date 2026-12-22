import { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Alert,
  ImageBackground,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Toast from "react-native-toast-message";
import { SystemBars } from "react-native-edge-to-edge";
import Ionicons from "@expo/vector-icons/Ionicons";
import { router, useLocalSearchParams } from "expo-router";
import { useTasks } from "../../contexts/TasksContext,";

export default function FocusTime() {
  const times = [600, 900, 1200];
  const [isRunning, setIsRunning] = useState(false);
  const [selectedTime, setSelectedTime] = useState(600);
  const timeFormat = (times) => {
    const minutes = Math.floor(times / 60);
    const seconds = Math.floor(times % 60);
    return `${minutes}:${seconds < 10 ? "0" : ""}${seconds}`;
  };
  const params = useLocalSearchParams();
  const { finishedTasks, setFinishedTasks, activeTask, setActiveTask } =
    useTasks();

  const ShowToastMessage = () => {
    Toast.show({
      swipeable: true,
      type: "info", // Built-in options: 'success', 'error', 'info'
      text1: "Task Completed!",
      text2: `Your have succesfully focused on ${activeTask}`,
      position: "top", // 'top' or 'bottom'
      visibilityTime: 2000, // Duration in milliseconds
    });
  };
  //setIntrval(), setTimeout()

  useEffect(() => {
    let intervalId = null;
    if (isRunning) {
      intervalId = setInterval(() => {
        if (selectedTime > 0) {
          setSelectedTime((prev) => prev - 1);
        } else if (selectedTime === 0) {
          setIsRunning(false);
          ShowToastMessage();
        }
      }, 1000);
    }
    return () => clearInterval(intervalId);
  }, [isRunning, selectedTime]);
  useEffect(() => {
    setActiveTask(params.selectedTask);
  }, [params.selectedTask]);

  return (
    <ImageBackground
      style={styles.ImageBackground}
      source={require("../../../assets/tasksBackground.jpg")}
    >
      <SafeAreaView style={styles.container}>
        <TouchableOpacity
          onPress={() => {
            if (params.isNewTask === "true" && activeTask) {
              setFinishedTasks((prev) => {
                if (prev.includes(activeTask)) {
                  return prev;
                }

                return [activeTask, ...prev];
              });
            }
            router.push("/");
          }}
          style={styles.backBtn}
        >
          <Ionicons name="chevron-back" size={24} color="white" />
          <Text style={styles.backBtnText}>Back</Text>
        </TouchableOpacity>
        <SystemBars style="light" />
        <Text style={styles.timerText}>{timeFormat(selectedTime)}</Text>
        <Text style={styles.subtitle}>Focusing on:</Text>
        <View style={styles.focusTaskContainer}>
          <Text style={styles.focusTask}>{activeTask}</Text>
        </View>

        <View
          style={{
            height: 8,
            width: "100%",
            backgroundColor: "#514e4e",
            margin: 30,
          }}
        ></View>
        <View style={styles.timeView}>
          {times.map((times, index) => {
            const minutes = Math.floor(times / 60);
            const seconds = Math.floor(times % 60);
            return (
              <TouchableOpacity
                key={index}
                style={styles.timeManagers}
                onPress={() => {
                  setSelectedTime(times);
                  setIsRunning(false);
                }}
              >
                <Text style={{ color: "white", fontSize: 20 }}>
                  {minutes}:{seconds < 10 ? "0" : ""}
                  {seconds}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        <TouchableOpacity
          style={styles.startBtn}
          onPress={() => {
            if (selectedTime === 0) {
              return;
            }
            setIsRunning((prev) => !prev);
          }}
        >
          <Text style={styles.startBtnText}>
            {isRunning ? "Stop" : "Start"}
          </Text>
        </TouchableOpacity>
        <Toast />
      </SafeAreaView>
    </ImageBackground>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    fontWeight: 900,
    display: "flex",
    alignItems: "center",
    textAlign: "center",
    backgroundColor: "transparent",
    color: "white",
  },
  ImageBackground: {
    flex: 1,
  },
  timerText: {
    fontSize: 50,
    color: "white",
  },
  subtitle: {
    marginVertical: 20,
    fontSize: 15,
    color: "white",
    fontWeight: 350,
  },
  focusTaskContainer: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    textAlign: "center",
    maxWidth: 350,
  },
  focusTask: {
    fontSize: 25,
    color: "white",
    fontWeight: 700,
  },
  timeView: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-around",
    gap: 40,
    margin: 35,
  },
  timeManagers: {
    height: 90,
    width: 90,
    borderRadius: 50,
    backgroundColor: "transparent",
    borderWidth: 2,
    borderColor: "white",
    alignItems: "center",
    justifyContent: "center",
  },
  startBtn: {
    height: 150,
    width: 150,
    fontSize: 70,
    borderRadius: "50%",
    backgroundColor: "transparent",
    borderWidth: 2,
    borderColor: "white",
    alignItems: "center",
    justifyContent: "center",
    margin: 20,
  },
  startBtnText: {
    color: "white",
    fontSize: 30,
  },

  backBtn: {
    alignItems: "center",
    justifyContent: "center",
    margin: 10,
    alignSelf: "flex-start",
    flexDirection: "row",
  },
  backBtnText: {
    color: "white",
    fontSize: 20,
  },
});
