import { Link } from "react-router";

function NotFoundPage() {
  return (
    <main>
      <h2>404 - Page Not Found</h2>
      <p>Sorry, the page you are looking for does not exist.</p>
      <ul>
        <li>
          <Link to="/">Go to Home</Link>
        </li>
        <li>
          <Link to="/todos">Go to Todos</Link>
        </li>
        <li>
          <Link to="/about">Go to About</Link>
        </li>
      </ul>
    </main>
  );
}

export default NotFoundPage;
