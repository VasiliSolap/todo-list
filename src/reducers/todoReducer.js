export const TODO_ACTIONS = {
  // Fetch operations
  FETCH_START: "FETCH_START",
  FETCH_SUCCESS: "FETCH_SUCCESS",
  FETCH_ERROR: "FETCH_ERROR",

  // Add todo operations
  ADD_TODO_START: "ADD_TODO_START",
  ADD_TODO_SUCCESS: "ADD_TODO_SUCCESS",
  ADD_TODO_ERROR: "ADD_TODO_ERROR",

  // Complete todo operations
  COMPLETE_TODO_START: "COMPLETE_TODO_START",
  COMPLETE_TODO_SUCCESS: "COMPLETE_TODO_SUCCESS",
  COMPLETE_TODO_ERROR: "COMPLETE_TODO_ERROR",

  // Update todo operations
  UPDATE_TODO_START: "UPDATE_TODO_START",
  UPDATE_TODO_SUCCESS: "UPDATE_TODO_SUCCESS",
  UPDATE_TODO_ERROR: "UPDATE_TODO_ERROR",

  // Delete todo operations
  DELETE_TODO_START: "DELETE_TODO_START",
  DELETE_TODO_SUCCESS: "DELETE_TODO_SUCCESS",
  DELETE_TODO_ERROR: "DELETE_TODO_ERROR",

  // UI operations
  SET_SORT: "SET_SORT",
  SET_FILTER: "SET_FILTER",
  CLEAR_ERROR: "CLEAR_ERROR",
  CLEAR_FILTER_ERROR: "CLEAR_FILTER_ERROR",
  RESET_FILTERS: "RESET_FILTERS",
  INVALIDATE_CACHE: "INVALIDATE_CACHE",
};

export const initialTodoState = {
  todoList: [],
  error: "",
  filterError: "",
  isTodoListLoading: true,
  sortBy: "createdAt",
  sortDirection: "desc",
  filterTerm: "",
  dataVersion: 0,
};

export function todoReducer(state, action) {
  switch (action.type) {
    case TODO_ACTIONS.FETCH_START:
      return {
        ...state,
        isTodoListLoading: true,
        error: "",
        filterError: "",
      };

    case TODO_ACTIONS.FETCH_SUCCESS:
      return {
        ...state,
        todoList: action.payload.todos,
        isTodoListLoading: false,
        filterError: "",
      };

    case TODO_ACTIONS.FETCH_ERROR:
      return {
        ...state,
        isTodoListLoading: false,
        error: action.payload.isFilterError
          ? state.error
          : action.payload.error,
        filterError: action.payload.isFilterError
          ? action.payload.error
          : state.filterError,
      };

    // Optimistic: show the new todo right away
    case TODO_ACTIONS.ADD_TODO_START:
      return {
        ...state,
        error: "",
        todoList: [action.payload.todo, ...state.todoList],
      };

    // Replace the temporary todo with the one saved on the server
    case TODO_ACTIONS.ADD_TODO_SUCCESS:
      return {
        ...state,
        todoList: state.todoList.map((todo) =>
          todo.id === action.payload.tempId
            ? { ...todo, ...action.payload.savedTodo }
            : todo,
        ),
      };

    // Rollback: remove the temporary todo
    case TODO_ACTIONS.ADD_TODO_ERROR:
      return {
        ...state,
        todoList: state.todoList.filter(
          (todo) => todo.id !== action.payload.tempId,
        ),
        error: action.payload.error,
      };

    case TODO_ACTIONS.COMPLETE_TODO_START:
      return {
        ...state,
        error: "",
        todoList: state.todoList.map((todo) =>
          todo.id === action.payload.id
            ? { ...todo, isCompleted: action.payload.isCompleted }
            : todo,
        ),
      };

    case TODO_ACTIONS.COMPLETE_TODO_SUCCESS:
      return state;

    // Rollback: put the original todo back
    case TODO_ACTIONS.COMPLETE_TODO_ERROR:
      return {
        ...state,
        todoList: state.todoList.map((todo) =>
          todo.id === action.payload.originalTodo.id
            ? action.payload.originalTodo
            : todo,
        ),
        error: action.payload.error,
      };

    case TODO_ACTIONS.UPDATE_TODO_START:
      return {
        ...state,
        error: "",
        todoList: state.todoList.map((todo) =>
          todo.id === action.payload.editedTodo.id
            ? { ...action.payload.editedTodo }
            : todo,
        ),
      };

    case TODO_ACTIONS.UPDATE_TODO_SUCCESS:
      return state;

    // Rollback: put the original todo back
    case TODO_ACTIONS.UPDATE_TODO_ERROR:
      return {
        ...state,
        todoList: state.todoList.map((todo) =>
          todo.id === action.payload.originalTodo.id
            ? action.payload.originalTodo
            : todo,
        ),
        error: action.payload.error,
      };

    // Optimistic: remove the todo right away
    case TODO_ACTIONS.DELETE_TODO_START:
      return {
        ...state,
        error: "",
        todoList: state.todoList.filter(
          (todo) => todo.id !== action.payload.id,
        ),
      };

    case TODO_ACTIONS.DELETE_TODO_SUCCESS:
      return state;

    // Rollback: put the deleted todo back at its old position
    case TODO_ACTIONS.DELETE_TODO_ERROR: {
      const todoList = [...state.todoList];
      todoList.splice(action.payload.index, 0, action.payload.originalTodo);
      return {
        ...state,
        todoList,
        error: action.payload.error,
      };
    }

    case TODO_ACTIONS.SET_SORT:
      return {
        ...state,
        sortBy: action.payload.sortBy,
        sortDirection: action.payload.sortDirection,
      };

    case TODO_ACTIONS.SET_FILTER:
      return {
        ...state,
        filterTerm: action.payload.filterTerm,
      };

    case TODO_ACTIONS.CLEAR_ERROR:
      return {
        ...state,
        error: "",
      };

    case TODO_ACTIONS.CLEAR_FILTER_ERROR:
      return {
        ...state,
        filterError: "",
      };

    case TODO_ACTIONS.RESET_FILTERS:
      return {
        ...state,
        sortBy: initialTodoState.sortBy,
        sortDirection: initialTodoState.sortDirection,
        filterTerm: initialTodoState.filterTerm,
        filterError: "",
      };

    case TODO_ACTIONS.INVALIDATE_CACHE:
      return {
        ...state,
        dataVersion: state.dataVersion + 1,
      };

    default:
      throw new Error(`Unknown action type: ${action.type}`);
  }
}
