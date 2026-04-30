import './App.css'
import Task from "./components/Task.tsx";
import type {ITodo} from "./lib/types.ts";
import {useState} from "react";

function App() {

  const [tasks, setTasks] = useState<ITodo[]>(() => [
      {id: '1', text: 'Buy milk', isCompleted: false},
      {id: '2', text: 'Wash dishes', isCompleted: false}
    ]
  );

  const deleteTask = (id: string) => {
    setTasks(tasks.filter(task => task.id !== id));
  };
  const toggleTask = (id: string) => {
    setTasks(tasks.map(task =>
      task.id === id ? { ...task, isCompleted: !task.isCompleted } : task
    ));
  };


  return (
    <>
      <div className='container'>
        {tasks.map((task: ITodo) => (
          <Task
            todo={task} key={task.id}
            deleteHandler={() => deleteTask(task.id)}
            toggleHandler={() => toggleTask(task.id)}
          />
        ))}
      </div>
    </>
  );
};
export default App;
