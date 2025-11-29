import { Button, Grid, Rating, Stack, Typography } from "@mui/material";
import type { EventTypes, LogEvent, WakeupEvent } from "../../data/events";
import { exhaustive } from "../../utils/asserts";
import {
  currentDateTimeString,
  dateToDateTimeString,
  type DateTimeString,
} from "../../utils/dateString";
import { DateTimePicker } from "@mui/x-date-pickers";
import { useState } from "react";
import dayjs from "dayjs";
import { is1To5, type Number1To5 } from "../../utils/numberRanges";
import { useStorage } from "../hooks/storage";

type CreateEventPageProps = {
  eventType: EventTypes;
  time: DateTimeString;
  onClose: () => void;
};

export function CreateEventPage({
  eventType,
  time,
  onClose,
}: CreateEventPageProps) {
  const storage = useStorage();

  const onComplete = async (e: LogEvent) => {
    try {
      await storage.add(e);
    } catch (ex) {
      console.log("Error adding new event", ex);
    }

    onClose();
  };

  if (eventType === "wakeup") {
    const e = {
      id: "",
      type: "wakeup",
      created_at: time, // Satisfy the type system with a default value, but this will be overwritten later.
      deleted_at: undefined,
      timestamp: time,
      sleepQuality: 0 as Number1To5,
    } satisfies WakeupEvent;

    return (
      <ModifyWakeupEvent
        currentEvent={e}
        completeButtonText="Create"
        onComplete={onComplete}
        onCancel={onClose}
      />
    );
  } else if (eventType === "bedtime") {
    return <>{eventType} new event options...</>;
  } else if (eventType === "headache") {
    return <>{eventType} new event options...</>;
  } else {
    exhaustive(eventType, "Cannot create event for unknown event type");
  }
}

function ModifyWakeupEvent({
  currentEvent,
  completeButtonText,
  onComplete,
  onCancel,
}: {
  currentEvent: WakeupEvent;
  completeButtonText: string;
  onComplete: (e: WakeupEvent) => void;
  onCancel: () => void;
}) {
  const [timestamp, setTimestamp] = useState(currentEvent.timestamp);
  const [sleepQuality, setSleepQuality] = useState<Number1To5 | 0>(
    currentEvent.sleepQuality
  );

  const isValid = timestamp && sleepQuality;

  return (
    <Stack gap={3}>
      <DateTimePicker
        label="Event date / time"
        value={dayjs(timestamp)}
        onChange={(d) => d && setTimestamp(dateToDateTimeString(d))}
      />
      <Stack gap={1}>
        <Typography component="legend">Quality of sleep</Typography>
        <Rating
          precision={1}
          value={sleepQuality}
          onChange={(_, newVal) => {
            if (is1To5(newVal)) {
              setSleepQuality(newVal);
            }
          }}
        />
      </Stack>
      <Grid container gap={1}>
        <Grid size={{ xs: 12, md: 6 }}>
          <Button
            variant="contained"
            fullWidth
            disabled={!isValid}
            onClick={() => {
              onComplete({
                id: "",
                type: "wakeup",
                created_at: currentDateTimeString(),
                deleted_at: undefined,
                timestamp: timestamp,
                sleepQuality: sleepQuality as Number1To5,
              });
            }}
          >
            {completeButtonText}
          </Button>
        </Grid>
        <Grid size={{ xs: 12, md: 6 }}>
          <Button variant="outlined" fullWidth onClick={onCancel}>
            Cancel
          </Button>
        </Grid>
      </Grid>
    </Stack>
  );
}
