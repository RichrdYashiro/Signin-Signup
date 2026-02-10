import { Signup, Signin } from "./components";
import { Routes, Route, Navigate } from "react-router-dom";
import "./App.css";

function App() {
  const handleSignin = (data) => {
    console.log("Вход:", data);
  };

  const handleSignup = (data) => {
    console.log("Регистрация:", data);
  };

  return (
    <Routes>
      <Route path="/" element={<Navigate to="/signin" replace />} />
      <Route path="/signin" element={<Signin onSubmit={handleSignin} />} />
      <Route path="/signup" element={<Signup onSubmit={handleSignup} />} />

      <Route
        path="*"
        element={
          <div style={{ color: "white" }}>404 - Страница не найдена</div>
        }
      />
    </Routes>
  );
}

export default App;
