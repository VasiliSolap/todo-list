export const MAX_TITLE_LENGTH = 100;

// Returns a user-friendly message, or "" when the title is valid
export function getTodoTitleError(title) {
  const trimmed = title.trim();
  if (!trimmed) {
    return "Please enter a todo title.";
  }
  if (trimmed.length > MAX_TITLE_LENGTH) {
    return `Title must be ${MAX_TITLE_LENGTH} characters or fewer.`;
  }
  return "";
}

export function isValidTodoTitle(title) {
  return getTodoTitleError(title) === "";
}
