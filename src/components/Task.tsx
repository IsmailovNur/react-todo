import type {ITodo} from "../lib/types.ts";
import type {FC} from "react";
import trashIcon from '../assets/icons/trash-svg.svg'

interface TaskProps {
  todo: ITodo;
  toggleHandler: (id: string) => void;
  deleteHandler: (id: string) => void;
}

const Task: FC<TaskProps> = ({todo, toggleHandler, deleteHandler}) => {

  const taskClasses = `task-text ${todo.isCompleted && 'completed-task'}`
  return (
    <div className='task-item'>
      <input
        type="checkbox"
        checked={todo.isCompleted}
        onChange={() => toggleHandler(todo.id)}
      />

      <span className={taskClasses}>
        {todo.text}
      </span>

      <button className='trash-btn' onClick={() => deleteHandler(todo.id)}>
        <img className='trash-icon' src={trashIcon} alt="trash" />
      </button>
    </div>
  );
};

export default Task;