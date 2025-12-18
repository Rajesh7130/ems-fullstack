import { useState } from "react";
import AuthPage from "./AuthPage";
import EmployeesPage from "./EmployeesPage";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return isLoggedIn ? (
    <div>
      <EmployeesPage />
      <button
        onClick={() => setIsLoggedIn(false)}
        style={{
          position: "fixed",
          top: 10,
          right: 10,
          padding: "8px 16px",
          background: "#dc2626",
          color: "#fff",
          border: "none",
          borderRadius: 6,
          cursor: "pointer",
        }}
      >
        Logout
      </button>
    </div>
  ) : (
    <AuthPage onLoginSuccess={() => setIsLoggedIn(true)} />
  );
}

export default App;
