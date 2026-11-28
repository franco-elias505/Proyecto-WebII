import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import "@fontsource-variable/chivo";
import "@fontsource-variable/chivo-mono";
import "./index.css";
import "./styles/Courses.css";
import "./styles/Design.css";
import App from "./App.jsx";
import AuthProvider from "./auth/AuthProvider";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <App />
      </AuthProvider>
    </BrowserRouter>
  </StrictMode>,
);
