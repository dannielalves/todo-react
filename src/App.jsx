import Tasks from "./components/Tasks";
import AddTask from "./components/AddTask";
import { useState, useEffect } from "react";

function App() {
  const [tasks, setTasks] = useState(
    JSON.parse(localStorage.getItem('tasks')) || []
  );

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

//useEffect recebe como primeiro parametro uma função e como segundo parametro um array de dependencias, se o array estiver vazio a função será executada apenas uma vez quando o componente for montado, se o array tiver alguma dependencia a função será executada sempre que a dependencia mudar.
useEffect(() => {
  //Atualizar o localStorage com as tarefas
  localStorage.setItem("tasks", JSON.stringify(tasks));
}, [tasks]);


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
