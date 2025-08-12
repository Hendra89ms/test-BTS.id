import { Routes, Route } from "react-router-dom";
import LoginPage from "./auth/loginPage/loginPage";
import RegisterPage from "./auth/registerPage";


function App() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
    </Routes>
  );
}

export default App;
