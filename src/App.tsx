import './App.css'
import Task from "./components/Task.tsx";
import type {ITodo} from "./lib/types.ts";
import {useEffect, useState} from "react";
import AddTaskForm from "./components/AddTaskForm.tsx";

function App() {

  const [tasks, setTasks] = useState<ITodo[]>(() => {
    const saved = localStorage.getItem('todo_tasks');
    return saved ? JSON.parse(saved) : [
      {id: '1', text: 'Buy milk', isCompleted: false},
      {id: '2', text: 'Wash dishes', isCompleted: false}
    ];
  });

  const [currentTask, setCurrentTask] = useState('');

  useEffect(() => {
    localStorage.setItem('todo_tasks', JSON.stringify(tasks));
  }, [tasks]);

  const addTask = () => {
    const newTask: ITodo = {
      id: String(Date.now()),
      text: currentTask,
      isCompleted: false
    };
    setTasks([...tasks, newTask]);
    setCurrentTask('');
  };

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
        <h1 className='main-title'>Todo-List</h1>
        <AddTaskForm
          currentTask={currentTask}
          inputChangeHandler={setCurrentTask}
          addTaskHandler={addTask}
        />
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
