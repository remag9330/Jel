import {
  Breadcrumbs,
  Button,
  CircularProgress,
  Container,
  createTheme,
  CssBaseline,
  Stack,
  ThemeProvider,
  Typography,
} from "@mui/material";
import { useEffect, useState } from "react";
import { AddNewEventButton } from "./components/molecules/addNewEventButton";
import { AddNewEventMenu } from "./components/molecules/addNewEventMenu";
import type { EventTypes, LogEvent } from "./data/events";
import { exhaustive } from "./utils/asserts";
import { HomePage } from "./components/organisms/homePage";
import { CreateEventPage } from "./components/organisms/createEventPage";
import { currentDateTimeString, type DateTimeString } from "./utils/dateString";
import { LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { StorageContextProvider } from "./components/hooks/storage";
import { Storage } from "./data/storage";
import { EditEventPage } from "./components/organisms/editEventPage";

const theme = createTheme();

function usePages() {
  return useState<
    | { type: "home" }
    | { type: "createEvent"; eventType: EventTypes; time: DateTimeString }
    | { type: "editEvent"; event: LogEvent }
  >({ type: "home" });
}

export function App() {
  const [eventMenuOpen, setEventMenuOpen] = useState(false);
  const [page, setPage] = usePages();

  const [storage, setStorage] = useState<Storage | null>(null);

  useEffect(() => {
    Storage.openStorage().then(setStorage);
  }, []);

  if (!storage) {
    return <CircularProgress />;
  }

  const returnHome = () => setPage({ type: "home" });
  const editEvent = (e: LogEvent) => setPage({ type: "editEvent", event: e });

  return (
    <ThemeProvider theme={theme}>
      <LocalizationProvider dateAdapter={AdapterDayjs}>
        <StorageContextProvider value={storage}>
          <CssBaseline />
          <Container maxWidth="md">
            {page.type === "home" ? (
              <HomePage onEditEvent={editEvent} />
            ) : page.type === "createEvent" ? (
              <Stack gap={2}>
                <Breadcrumbs>
                  <Button onClick={returnHome}>Home</Button>
                  <Typography sx={{ color: "text.primary" }}>
                    Create new {headerLabels[page.eventType]} event
                  </Typography>
                </Breadcrumbs>
                <CreateEventPage {...page} onClose={returnHome} />
              </Stack>
            ) : page.type === "editEvent" ? (
              <Stack gap={2}>
                <Breadcrumbs>
                  <Button onClick={returnHome}>Home</Button>
                  <Typography sx={{ color: "text.primary" }}>
                    Edit {headerLabels[page.event.type]} event
                  </Typography>
                </Breadcrumbs>
                <EditEventPage event={page.event} onClose={returnHome} />
              </Stack>
            ) : (
              exhaustive(page, "")
            )}
          </Container>

          <AddNewEventMenu
            isOpen={eventMenuOpen}
            onClick={(eventType) => {
              setEventMenuOpen(false);
              setPage({
                type: "createEvent",
                eventType,
                time: currentDateTimeString(),
              });
            }}
            onClose={() => setEventMenuOpen(false)}
          />

          {page.type !== "createEvent" && (
            <AddNewEventButton onClick={() => setEventMenuOpen(true)} />
          )}
        </StorageContextProvider>
      </LocalizationProvider>
    </ThemeProvider>
  );
}

const headerLabels: Record<EventTypes, string> = {
  wakeup: "wake up",
  eat: "eat",
  drink: "drink",
  water: "water",
  headache: "headache",
  keyActivity: "key activity",
  bedtime: "bed time",
  nonRegularMedication: "non-regular medication",
};
