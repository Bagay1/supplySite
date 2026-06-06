import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import App from "./App.tsx"
import { SeoHead } from "./components/SeoHead.tsx"
import "./index.css"

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <SeoHead />
    <App />
  </StrictMode>
)
