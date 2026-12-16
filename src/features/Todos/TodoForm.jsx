import { useRef, useState } from "react";
import TextInputWithLabel from "../../shared/TextInputWithLabel";
import Button from "../../shared/Button";
import {
  MAX_TITLE_LENGTH,
  getTodoTitleError,
  isValidTodoTitle,
} from "../../utils/todoValidation";
import styles from "./TodoForm.module.css";

function TodoForm({ onAddTodo }) {
  const inputRef = useRef();
  const [workingTodoTitle, setWorkingTodoTitle] = useState("");
  const [titleError, setTitleError] = useState("");

  const handleAddTodo = (event) => {
    event.preventDefault();
    const error = getTodoTitleError(workingTodoTitle);
    if (error) {
      setTitleError(error);
      return;
    }
    setTitleError("");
    onAddTodo(workingTodoTitle.trim());
    setWorkingTodoTitle("");
    inputRef.current.focus();
  };

  const handleChange = (event) => {
    setWorkingTodoTitle(event.target.value);
    if (titleError) {
      setTitleError("");
    }
  };

  // Show the problem right away if the user typed only spaces
  const visibleError =
    titleError || (workingTodoTitle ? getTodoTitleError(workingTodoTitle) : "");

  return (
    <form onSubmit={handleAddTodo} className={styles.form} noValidate>
      <div>
        <TextInputWithLabel
          elementId="todoTitle"
          labelText="New todo"
          ref={inputRef}
          value={workingTodoTitle}
          onChange={handleChange}
          placeholder="What do you need to do?"
          maxLength={MAX_TITLE_LENGTH}
          required
          aria-invalid={Boolean(visibleError)}
          aria-describedby={visibleError ? "todoTitleError" : "todoTitleHint"}
        />
      </div>
      <div className={styles.row}>
        <Button type="submit" disabled={!isValidTodoTitle(workingTodoTitle)}>
          Add Todo
        </Button>
      </div>
      {visibleError ? (
        <p id="todoTitleError" className={styles.error} role="alert">
          {visibleError}
        </p>
      ) : (
        <p id="todoTitleHint" className={styles.hint}>
          {workingTodoTitle.length}/{MAX_TITLE_LENGTH} characters
        </p>
      )}
    </form>
  );
}

export default TodoForm;
