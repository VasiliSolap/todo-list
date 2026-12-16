import styles from "./Page.module.css";

function AboutPage() {
  return (
    <main className={styles.card}>
      <h2>About Checkmate</h2>
      <p>
        Checkmate is a todo list app built during the Code the Dream React
        course. It helps you keep track of tasks and saves them on a server, so
        your list is there every time you log in.
      </p>

      <section className={styles.section}>
        <h3>Features</h3>
        <ul className={styles.list}>
          <li>Log in to see your own todo list</li>
          <li>Add, edit, complete and delete todos</li>
          <li>Sort todos by date or title</li>
          <li>Search todos by title</li>
          <li>Filter todos by status: all, active or completed</li>
          <li>See your todo statistics on the Profile page</li>
        </ul>
      </section>

      <section className={styles.section}>
        <h3>Technologies</h3>
        <ul className={styles.list}>
          <li>React (useState, useEffect, useReducer, useContext, useMemo)</li>
          <li>React Router for pages, protected routes and URL filters</li>
          <li>CSS Modules for styling</li>
          <li>Vite for the dev server and build</li>
          <li>Code the Dream Todo List API</li>
        </ul>
      </section>
    </main>
  );
}

export default AboutPage;
