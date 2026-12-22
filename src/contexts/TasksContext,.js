import { createContext, useContext, useState } from "react";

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
export const useTasks = () => {
  const context = useContext(TasksContext);
  return context;
};
