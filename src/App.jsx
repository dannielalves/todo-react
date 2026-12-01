import Tasks from "./components/Tasks";
import AddTask from "./components/AddTask";
import { useState } from "react";

function App() {
  const [tasks, setTasks] = useState([
    {
      id: 1,
      title: "Estudar programação",
      description: "Estudar programação para ser um Full Stack Developer",
      isCompleted: false,
    },
    {
      id: 2,
      title: "Estudar Inglês",
      description: "Estudar inglês para ser biligue ",
      isCompleted: false,
    },
    {
      id: 3,
      title: "Ler um livro",
      description:
        "Ler um livro para melhorar meus conhecimentos e concentração",
      isCompleted: true,
    },
    {
      id: 4,
      title: "Assitir uma série",
      description: "Assitir uma série para se distrair e relaxar",
      isCompleted: true,
    },
  ]);

  function toggleTask(TaskId) {
    const newTasks = tasks.map((task) => {
      if (TaskId === task.id) {
        console.log(task);
        return { ...task, isCompleted: !task.isCompleted };
      }
      return task;
    });
    setTasks(newTasks);
  }

function onDeleteTeskClick(TaskId) {
    const newTasks = tasks.filter((tasks) => tasks.id != TaskId);
    setTasks(newTasks);
  }

function ondAddTaskSubmit(title, description) {
      const newTask = {
        id: tasks.length + 1,
        title, 
        description,
        isCompleted: false
      }
    setTasks([...tasks, newTask])
}


  return (
    <>
      <div className="w-screen h-screen bg-slate-500 flex justify-center p-6" >
        <div className="w-125 space-y-1">
          <h1 className="text-3xl text-slate-100 font-bold text-center mb-5">
            Gerenciador de Tarefas
          </h1>
          <AddTask ondAddTaskSubmit={ondAddTaskSubmit}/>
          {tasks.map((task, index) => (
            <Tasks
              key={index}
              tasks={task}
              toggleTask={toggleTask}
              onDeleteTeskClick={onDeleteTeskClick}
            />
          ))}

          
        </div>
      </div>
    </>
  );
}

export default App;
