import Tasks from "./components/Tasks";
import AddTask from "./components/AddTask";
import { useEffect, useState } from "react";
import { v4 } from "uuid";

function App() {
  const [tasks, setTask] = useState(
    JSON.parse(localStorage.getItem("tasks")) || []
  );

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

useEffect(() => {
  // CHAMAR A API
  const fetchTasks = async () => {
    const response = await fetch(
      "https://jsonplaceholder.typicode.com/todos?_limit=10",
      { method: "GET" }
    );
    // PEGAR OS DADOS QUE ELA RETORNA
    const data = await response.json();

    //ARMAZENAR PERSISITIR ESSES DADOS NO STATE
    setTask(data);
    console.log(data);
  };

  fetchTasks();
}, []);


  function onTaskClick(TaskId) {
    const newTasks = tasks.map(function (task) {
      if (task.id == TaskId) {
        return {
          ...task,
          isCompleted: !task.isCompleted,
        };
      }

      return task;
    });

    setTask(newTasks);
  }

  function onDeleteTask(TaskId) {
    const newTasks = tasks.filter(function (task) {
      return task.id !== TaskId;
    });

    setTask(newTasks);
  }

  function onAddTaskSubmit(title, description) {
    const newTask = {
      id: v4(),
      title: title,
      description: description,
      isCompleted: false,
    };
    setTask([...tasks, newTask]);
  }

  return (
    <div className="w-screen h-screen bg-slate-500 flex justify-center p-6">
      <div className="w-[500px] space-y-4">
        <h1 className="text-3xl text-slate-100 font-bold text-center">
          Gerenciador de tarefas
        </h1>
        <AddTask onAddTaskSubmit={onAddTaskSubmit} />
        <Tasks
          tasks={tasks}
          onTaskClick={onTaskClick}
          onDeleteTask={onDeleteTask}
        />
      </div>
    </div>
  );
}

export default App;
