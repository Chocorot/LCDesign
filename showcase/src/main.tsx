import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import "@chocorot/lcdesign/lcd.css"
import "./showcase.css"
import { App } from "./App"

const rootElement = document.getElementById("root")
if (!rootElement) throw new Error("#root is missing from index.html")

createRoot(rootElement).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
