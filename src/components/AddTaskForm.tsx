import type {FC, SyntheticEvent} from "react";

interface AddTaskFormProps {
  currentTask: string;
  inputChangeHandler: (value: string) => void;
  addTaskHandler: () => void;
}

const AddTaskForm: FC<AddTaskFormProps> = (props) => {
  const {currentTask, addTaskHandler, inputChangeHandler} = props;

  const handleSubmit = (e: SyntheticEvent) => {
    e.preventDefault();
    if (currentTask.trim()) {
      addTaskHandler();
    }
  };

  return (
    <form className='todo-form' onSubmit={handleSubmit}>
      <div className='todo-form-inner'>
        <input
          className='todo-input'
          type='text'
          placeholder='Add new task'
          value={currentTask}
          onChange={(e) => inputChangeHandler(e.target.value)} // Теперь функция существует
        />
        <button className='todo-btn' type='submit'>Add</button>
      </div>
    </form>
  );
};

export default AddTaskForm;