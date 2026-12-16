import { useState } from "react";
import { useNavigate } from "react-router";
import { useAuth } from "../contexts/AuthContext.jsx";
import Button from "../shared/Button.jsx";

function Logoff() {
  const { logout } = useAuth();
  const navigate = useNavigate();
  const [logoffError, setLogoffError] = useState("");
  const [isLoggingOff, setIsLoggingOff] = useState(false);

  async function handleLogoff() {
    setIsLoggingOff(true);
    setLogoffError("");

    const result = await logout();

    if (result.success) {
      navigate("/login");
    } else {
      setLogoffError(result.error);
      setIsLoggingOff(false);
    }
  }

  return (
    <>
      {logoffError && <p role="alert">{logoffError}</p>}
      <Button
        variant="secondary"
        onClick={handleLogoff}
        disabled={isLoggingOff}
      >
        {isLoggingOff ? "Logging off..." : "Log Off"}
      </Button>
    </>
  );
}

export default Logoff;
