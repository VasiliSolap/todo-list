import { useAuth } from "../contexts/AuthContext.jsx";
import Logoff from "../features/Logoff.jsx";

function Header() {
  const { email, isAuthenticated } = useAuth();

  return (
    <header>
      <h1>Checkmate</h1>
      {isAuthenticated && (
        <div>
          <span>{email}</span>
          <Logoff />
        </div>
      )}
    </header>
  );
}

export default Header;
