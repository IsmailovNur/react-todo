import type {ITodo} from "../lib/types.ts";
import type {FC} from "react";
import trashIcon from '../assets/icons/trash-svg.svg'

interface TaskProps {
  todo: ITodo;
  toggleHandler: (id: string) => void;
  deleteHandler: (id: string) => void;
}

const Task: FC<TaskProps> = ({todo, toggleHandler, deleteHandler}) => {

  const taskClasses = `task-text ${todo.isCompleted && 'completed-task'}`;
  const checkboxId = `checkbox-${todo.id}`;

  return (
    <div className='task-item'>
      <div className="checkbox-wrapper-26">
        <input
          type="checkbox"
          id={checkboxId}
          checked={todo.isCompleted}
          onChange={() => toggleHandler(todo.id)}
        />
        <label htmlFor={checkboxId}>
          <div className="tick_mark"></div>
        </label>
      </div>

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