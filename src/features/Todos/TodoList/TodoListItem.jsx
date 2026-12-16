import { useState } from "react";
import TextInputWithLabel from "../../../shared/TextInputWithLabel";
import Button from "../../../shared/Button";
import {
  MAX_TITLE_LENGTH,
  getTodoTitleError,
  isValidTodoTitle,
} from "../../../utils/todoValidation";
import styles from "./TodoList.module.css";

function TodoListItem({ todo, onCompleteTodo, onUpdateTodo, onDeleteTodo }) {
  const [isEditing, setIsEditing] = useState(false);
  const [workingTitle, setWorkingTitle] = useState(todo.title);
  const [titleError, setTitleError] = useState("");

  const handleStartEdit = () => {
    setWorkingTitle(todo.title);
    setIsEditing(true);
  };

  const handleCancel = () => {
    setWorkingTitle(todo.title);
    setTitleError("");
    setIsEditing(false);
  };

  const handleEdit = (event) => {
    setWorkingTitle(event.target.value);
    if (titleError) {
      setTitleError("");
    }
  };

  const handleUpdate = (event) => {
    if (!isEditing) return;
    event.preventDefault();
    const error = getTodoTitleError(workingTitle);
    if (error) {
      setTitleError(error);
      return;
    }
    onUpdateTodo({ ...todo, title: workingTitle.trim() });
    setIsEditing(false);
  };

  const handleDelete = () => {
    if (window.confirm(`Delete "${todo.title}"?`)) {
      onDeleteTodo(todo.id);
    }
  };

  const errorId = `editTodoError${todo.id}`;
  const visibleError = titleError || getTodoTitleError(workingTitle);

  return (
    <li
      className={`${styles.item} ${todo.isCompleted ? styles.completed : ""}`}
    >
      {isEditing ? (
        <form onSubmit={handleUpdate} className={styles.editForm} noValidate>
          <div>
            <TextInputWithLabel
              elementId={`editTodo${todo.id}`}
              labelText="Edit todo"
              value={workingTitle}
              onChange={handleEdit}
              maxLength={MAX_TITLE_LENGTH}
              required
              aria-invalid={Boolean(visibleError)}
              aria-describedby={visibleError ? errorId : undefined}
            />
          </div>
          {visibleError && (
            <p id={errorId} className={styles.error} role="alert">
              {visibleError}
            </p>
          )}
          <div className={styles.actions}>
            <Button type="submit" disabled={!isValidTodoTitle(workingTitle)}>
              Update
            </Button>
            <Button variant="secondary" onClick={handleCancel}>
              Cancel
            </Button>
          </div>
        </form>
      ) : (
        <>
          <label className={styles.checkboxLabel}>
            <input
              type="checkbox"
              id={`checkbox${todo.id}`}
              checked={todo.isCompleted}
              onChange={() => onCompleteTodo(todo.id)}
            />
            <span className={styles.checkmark} aria-hidden="true" />
            <span className="visually-hidden">
              {todo.isCompleted ? "Mark as active" : "Mark as completed"}:{" "}
              {todo.title}
            </span>
          </label>
          <span className={styles.title}>{todo.title}</span>
          <div className={styles.actions}>
            <Button variant="secondary" onClick={handleStartEdit}>
              Edit
            </Button>
            <Button variant="danger" onClick={handleDelete}>
              Delete
            </Button>
          </div>
        </>
      )}
    </li>
  );
}

export default TodoListItem;
