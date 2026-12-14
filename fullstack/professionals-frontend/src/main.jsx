import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import { BrowserRouter } from "react-router";
import { AuthProvider } from "./context/AuthContext.jsx";

// The entry point: this is the only place React attaches to the actual web page.
// It finds <div id="root"> in index.html and renders our component tree inside it.
createRoot(document.getElementById("root")).render(
  // StrictMode is a development-only helper — it renders components twice on
  // purpose to surface bugs early, and disappears in the production build.
  // Worth remembering once we start fetching: it's why you'll see every request
  // fire TWICE in the Network tab. That's intentional, not a bug in your code.
  <StrictMode>
    <BrowserRouter>
    <AuthProvider>
      <App />
    </AuthProvider>
    </BrowserRouter>
  </StrictMode>,
);
