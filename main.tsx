import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import "@demo-player/styles/globals.css"
import "@demo-player/styles/fonts.css"
import { AudioProvider } from "@demo-player/components/useAudioContext"
import Panel from "@demo-player/components/Panel"

createRoot(document.getElementById("root") as HTMLElement).render(
  <StrictMode>
    <AudioProvider>
      <Panel />
    </AudioProvider>
  </StrictMode>
)
