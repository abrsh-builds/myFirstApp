import { useState, useEffect } from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function FocusTime({ focusTask, onBack, selectedTask }) {
  const times = [600, 900, 1200];
  const [isRunning, setIsRunning] = useState(false);
  const [selectedTime, setSelectedTime] = useState(null);
  const timeFormat = (times) => {
    const minutes = Math.floor(times / 60);
    const seconds = Math.floor(times % 60);
    return `${minutes}: ${seconds < 10 ? "0" : ""}${seconds}`;
  };

  useEffect(() => {});

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.timerText}>{timeFormat(times[0])}</Text>
      <Text style={styles.subtitle}>Focusing on</Text>
      <Text style={styles.focusTask}>{selectedTask}</Text>
      <View
        style={{
          height: 8,
          width: "100%",
          backgroundColor: "#241b9a",
          margin: 30,
        }}
      ></View>
      <View style={styles.timeView}>
        {times.map((times, index) => {
          const minutes = Math.floor(times / 60);
          const seconds = Math.floor(times % 60);
          return (
            <TouchableOpacity key={index} style={styles.timeManagers}>
              <Text style={{ color: "white", fontSize: 20 }}>
                {minutes}: {seconds < 10 ? "0" : ""}
                {seconds}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>

      <TouchableOpacity style={styles.startBtn}>
        <Text style={styles.startBtnText}>Start</Text>
      </TouchableOpacity>
      <TouchableOpacity onPress={onBack} style={styles.backBtn}>
        <Text style={styles.backBtnText}>Back</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    fontWeight: 900,
    alignItems: "center",
    textAlign: "center",
    backgroundColor: "#252250",
    color: "white",
  },
  timerText: {
    fontSize: 50,
    color: "white",
  },
  subtitle: {
    marginVertical: 20,
    fontSize: 18,
    color: "white",
    fontWeight: 600,
  },
  focusTask: {
    fontSize: 30,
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
    height: 100,
    width: 100,
    borderRadius: 50,
    backgroundColor: "transparent",
    borderWidth: 2,
    borderColor: "white",
    alignItems: "center",
    justifyContent: "center",
  },
  startBtn: {
    height: 180,
    width: 180,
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
    height: 90,
    width: 90,
    fontSize: 70,
    borderRadius: "50%",
    backgroundColor: "transparent",
    borderWidth: 2,
    borderColor: "white",
    alignItems: "center",
    justifyContent: "center",
    margin: 10,
  },
  backBtnText: {
    color: "white",
    fontSize: 20,
  },
});
