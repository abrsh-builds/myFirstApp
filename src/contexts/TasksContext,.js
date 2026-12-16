import { createContext, useState } from "react";

export const TasksContext = createContext();

export function TasksProvider({ children }) {
  const [finishedTasks, setFinishedTasks] = useState([]);
  const [activeTask, setActiveTask] = useState(null);

  return (
    <TasksContext.Provider
      value={{ finishedTasks, setFinishedTasks, activeTask, setActiveTask }}
    >
      {children}
    </TasksContext.Provider>
  );
}
