import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { App } from "./app.tsx";

import "@fontsource/roboto/300.css";
import "@fontsource/roboto/400.css";
import "@fontsource/roboto/500.css";
import "@fontsource/roboto/700.css";
import { Storage } from "./data/storage.ts";
import dayjs from "dayjs";
import calendar from "dayjs/plugin/calendar";
import { registerSW } from "virtual:pwa-register";

registerSW();

Storage.persistStorageIfNecessary().catch((err) =>
  console.error("Error persisting storage", err)
);

dayjs.extend(calendar);

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
