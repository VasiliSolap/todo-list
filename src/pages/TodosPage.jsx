import { useCallback, useEffect, useReducer } from "react";
import { useSearchParams } from "react-router";
import TodoForm from "../features/Todos/TodoForm.jsx";
import TodoList from "../features/Todos/TodoList/TodoList.jsx";
import SortBy from "../shared/SortBy.jsx";
import FilterInput from "../shared/FilterInput.jsx";
import StatusFilter from "../shared/StatusFilter.jsx";
import Alert from "../shared/Alert.jsx";
import Button from "../shared/Button.jsx";
import useDebounce from "../utils/useDebounce.js";
import {
  getFriendlyErrorMessage,
  throwIfNotOk,
} from "../utils/errorMessages.js";
import {
  todoReducer,
  initialTodoState,
  TODO_ACTIONS,
} from "../reducers/todoReducer.js";
import { useAuth } from "../contexts/AuthContext.jsx";
import styles from "./TodosPage.module.css";

function TodosPage() {
  const { token } = useAuth();
  const [searchParams, setSearchParams] = useSearchParams();
  const [state, dispatch] = useReducer(todoReducer, initialTodoState);

  // Status filter and pagination live in the URL
  const statusFilter = searchParams.get("status") || "all";
  const pageParam = parseInt(searchParams.get("page") ?? "0", 10);
  const limitParam = parseInt(searchParams.get("limit") ?? "99", 10);
  const page = Number.isFinite(pageParam) && pageParam >= 0 ? pageParam : 0;
  const limit = Number.isFinite(limitParam) && limitParam > 0 ? limitParam : 99;
  const {
    todoList,
    error,
    filterError,
    isTodoListLoading,
    sortBy,
    sortDirection,
    filterTerm,
    dataVersion,
  } = state;

  const debouncedFilterTerm = useDebounce(filterTerm, 300);

  const handleFilterChange = (newTerm) => {
    dispatch({
      type: TODO_ACTIONS.SET_FILTER,
      payload: { filterTerm: newTerm },
    });
  };

  const invalidateCache = useCallback(() => {
    dispatch({ type: TODO_ACTIONS.INVALIDATE_CACHE });
  }, []);

  // Headers shared by every request to the tasks API
  const jsonHeaders = {
    "Content-Type": "application/json",
    "X-CSRF-TOKEN": token,
  };

  useEffect(() => {
    if (!token) {
      return;
    }

    async function fetchTodos() {
      dispatch({ type: TODO_ACTIONS.FETCH_START });
      try {
        const paramsObject = {
          sortBy,
          sortDirection,
          page: String(page),
          limit: String(limit),
        };
        if (debouncedFilterTerm) {
          paramsObject.find = debouncedFilterTerm;
        }
        const params = new URLSearchParams(paramsObject);
        const response = await fetch(`/api/tasks?${params}`, {
          headers: {
            "X-CSRF-TOKEN": token,
          },
          credentials: "include",
        });
        throwIfNotOk(response);
        const data = await response.json();
        dispatch({
          type: TODO_ACTIONS.FETCH_SUCCESS,
          payload: { todos: data.tasks },
        });
      } catch (error) {
        // Errors while a search or custom sort is active get their own message
        const isFilterError =
          Boolean(debouncedFilterTerm) ||
          sortBy !== initialTodoState.sortBy ||
          sortDirection !== initialTodoState.sortDirection;
        dispatch({
          type: TODO_ACTIONS.FETCH_ERROR,
          payload: {
            isFilterError,
            error: getFriendlyErrorMessage(
              isFilterError ? "filter or sort your todos" : "load your todos",
              error.status,
            ),
          },
        });
      }
    }

    fetchTodos();
  }, [token, sortBy, sortDirection, debouncedFilterTerm, page, limit]);

  const handlePageChange = (nextPage) => {
    const safePage = Math.max(0, nextPage);
    const nextParams = new URLSearchParams(searchParams);
    nextParams.set("page", String(safePage));
    nextParams.set("limit", String(limit));
    setSearchParams(nextParams);
  };

  async function addTodo(todoTitle) {
    const newTodo = { id: Date.now(), title: todoTitle, isCompleted: false };
    dispatch({ type: TODO_ACTIONS.ADD_TODO_START, payload: { todo: newTodo } });

    try {
      const response = await fetch("/api/tasks", {
        method: "POST",
        headers: jsonHeaders,
        credentials: "include",
        body: JSON.stringify({
          title: newTodo.title,
          isCompleted: newTodo.isCompleted,
        }),
      });
      throwIfNotOk(response);
      const savedTodo = await response.json();
      dispatch({
        type: TODO_ACTIONS.ADD_TODO_SUCCESS,
        payload: { tempId: newTodo.id, savedTodo },
      });
      invalidateCache();
    } catch (error) {
      dispatch({
        type: TODO_ACTIONS.ADD_TODO_ERROR,
        payload: {
          tempId: newTodo.id,
          error: getFriendlyErrorMessage("add your todo", error.status),
        },
      });
    }
  }

  // Toggles a todo between completed and active
  async function completeTodo(id) {
    const originalTodo = todoList.find((todo) => todo.id === id);
    const isCompleted = !originalTodo.isCompleted;
    dispatch({
      type: TODO_ACTIONS.COMPLETE_TODO_START,
      payload: { id, isCompleted },
    });

    try {
      const response = await fetch(`/api/tasks/${id}`, {
        method: "PATCH",
        headers: jsonHeaders,
        credentials: "include",
        body: JSON.stringify({ isCompleted }),
      });
      throwIfNotOk(response);
      dispatch({ type: TODO_ACTIONS.COMPLETE_TODO_SUCCESS, payload: { id } });
      invalidateCache();
    } catch (error) {
      dispatch({
        type: TODO_ACTIONS.COMPLETE_TODO_ERROR,
        payload: {
          originalTodo,
          error: getFriendlyErrorMessage("update your todo", error.status),
        },
      });
    }
  }

  async function updateTodo(editedTodo) {
    const originalTodo = todoList.find((todo) => todo.id === editedTodo.id);
    dispatch({ type: TODO_ACTIONS.UPDATE_TODO_START, payload: { editedTodo } });

    try {
      const response = await fetch(`/api/tasks/${editedTodo.id}`, {
        method: "PATCH",
        headers: jsonHeaders,
        credentials: "include",
        body: JSON.stringify({
          title: editedTodo.title,
          isCompleted: editedTodo.isCompleted,
        }),
      });
      throwIfNotOk(response);
      dispatch({
        type: TODO_ACTIONS.UPDATE_TODO_SUCCESS,
        payload: { id: editedTodo.id },
      });
      invalidateCache();
    } catch (error) {
      dispatch({
        type: TODO_ACTIONS.UPDATE_TODO_ERROR,
        payload: {
          originalTodo,
          error: getFriendlyErrorMessage("save your changes", error.status),
        },
      });
    }
  }

  async function deleteTodo(id) {
    const index = todoList.findIndex((todo) => todo.id === id);
    const originalTodo = todoList[index];
    dispatch({ type: TODO_ACTIONS.DELETE_TODO_START, payload: { id } });

    try {
      const response = await fetch(`/api/tasks/${id}`, {
        method: "DELETE",
        headers: { "X-CSRF-TOKEN": token },
        credentials: "include",
      });
      throwIfNotOk(response);
      dispatch({ type: TODO_ACTIONS.DELETE_TODO_SUCCESS, payload: { id } });
      invalidateCache();
    } catch (error) {
      dispatch({
        type: TODO_ACTIONS.DELETE_TODO_ERROR,
        payload: {
          originalTodo,
          index,
          error: getFriendlyErrorMessage("delete your todo", error.status),
        },
      });
    }
  }

  return (
    <main className={styles.page}>
      <h2>My Todos</h2>

      {error && (
        <Alert
          actions={
            <Button
              variant="secondary"
              onClick={() => dispatch({ type: TODO_ACTIONS.CLEAR_ERROR })}
            >
              Clear Error
            </Button>
          }
        >
          {error}
        </Alert>
      )}
      {filterError && (
        <Alert
          actions={
            <>
              <Button
                variant="secondary"
                onClick={() =>
                  dispatch({ type: TODO_ACTIONS.CLEAR_FILTER_ERROR })
                }
              >
                Clear Filter Error
              </Button>
              <Button
                onClick={() => dispatch({ type: TODO_ACTIONS.RESET_FILTERS })}
              >
                Reset Filters
              </Button>
            </>
          }
        >
          {filterError}
        </Alert>
      )}

      <section className={styles.card} aria-labelledby="addTodoHeading">
        <h3 id="addTodoHeading" className="visually-hidden">
          Add a todo
        </h3>
        <TodoForm onAddTodo={addTodo} />
      </section>

      <section className={styles.toolbar} aria-label="Sort and filter todos">
        <SortBy
          sortBy={sortBy}
          sortDirection={sortDirection}
          onSortByChange={(newSortBy) =>
            dispatch({
              type: TODO_ACTIONS.SET_SORT,
              payload: { sortBy: newSortBy, sortDirection },
            })
          }
          onSortDirectionChange={(newSortDirection) =>
            dispatch({
              type: TODO_ACTIONS.SET_SORT,
              payload: { sortBy, sortDirection: newSortDirection },
            })
          }
        />
        <StatusFilter />
        <FilterInput
          filterTerm={filterTerm}
          onFilterChange={handleFilterChange}
        />
      </section>

      {isTodoListLoading ? (
        <p className={styles.loading} role="status">
          <span className={styles.spinner} aria-hidden="true" />
          Loading todos...
        </p>
      ) : (
        <TodoList
          todoList={todoList}
          onCompleteTodo={completeTodo}
          onUpdateTodo={updateTodo}
          onDeleteTodo={deleteTodo}
          dataVersion={dataVersion}
          statusFilter={statusFilter}
        />
      )}

      <nav className={styles.pagination} aria-label="Pagination">
        <Button
          variant="secondary"
          onClick={() => handlePageChange(page - 1)}
          disabled={page === 0 || isTodoListLoading}
        >
          Previous
        </Button>
        <span>Page {page + 1}</span>
        <Button
          variant="secondary"
          onClick={() => handlePageChange(page + 1)}
          disabled={todoList.length < limit || isTodoListLoading}
        >
          Next
        </Button>
      </nav>
    </main>
  );
}

export default TodosPage;
