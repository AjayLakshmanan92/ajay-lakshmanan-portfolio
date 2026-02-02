import { BrowserRouter, Routes, Route } from "react-router-dom";
import PersonalHome from "./pages/PersonalHome";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Personal Homepage */}
        <Route path="/" element={<PersonalHome />} />

        {/* Fallback (optional) */}
        <Route
          path="*"
          element={
            <div style={{ padding: "80px", textAlign: "center" }}>
              <h2>Page not found</h2>
              <a href="/">Go back home</a>
            </div>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}
