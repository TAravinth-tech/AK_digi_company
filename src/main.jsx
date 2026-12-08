import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App.jsx";
import "./styles/global.css";
import "./styles/react-extras.css";

document.documentElement.classList.add("js");

const root = document.getElementById("root");
const app = (
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
);

// Every route ships pre-rendered HTML (npm run build) → hydrate it; in `npm run dev` the root is empty → render.
if (root.hasChildNodes()) hydrateRoot(root, app);
else createRoot(root).render(app);
