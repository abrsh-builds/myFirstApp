import { createContext, useContext, useState } from "react";

export const TasksContext = createContext();

export function TasksProvider({ children }) {
  const [task, setTask] = useState("");
  const [finishedTasks, setFinishedTasks] = useState([]);
  const [activeTask, setActiveTask] = useState(null);

  return (
    <TasksContext.Provider
      value={{
        task,
        setTask,
        finishedTasks,
        setFinishedTasks,
        activeTask,
        setActiveTask,
      }}
    >
      {children}
    </TasksContext.Provider>
  );
}
export const useTasks = () => {
  const context = useContext(TasksContext);

  if (!context) {
    throw new Error("useColors must be used within a color provider ");
  }
  return context;
};
