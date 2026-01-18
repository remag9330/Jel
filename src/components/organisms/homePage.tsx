import { useCallback, useEffect, useState } from "react";

import EditIcon from "@mui/icons-material/Edit";

import type { Storage } from "../../data/storage";
import { useStorage } from "../hooks/storage";

import {
  Timeline,
  TimelineConnector,
  TimelineContent,
  TimelineDot,
  TimelineItem,
  TimelineOppositeContent,
  TimelineSeparator,
} from "@mui/lab";
import dayjs from "dayjs";
import { dateToDateTimeString } from "../../utils/dateString";
import { Button } from "@mui/material";
import type { LogEvent } from "../../data/events";

function useQuery<T>(
  storage: Storage,
  query: (s: Storage) => Promise<T>,
  defaultValue: T,
): T {
  const [result, setResult] = useState<T>(defaultValue);

  useEffect(() => {
    query(storage).then(setResult);
    const ac = new AbortController();

    storage.addEventListener(
      "dataChanged",
      () => {
        query(storage).then(setResult);
      },
      { signal: ac.signal },
    );

    return () => ac.abort();
  }, [query, storage]);

  return result;
}

export function HomePage({
  onEditEvent,
}: {
  onEditEvent: (e: LogEvent) => void;
}) {
  const storage = useStorage();
  const [weeksBack, setWeeksBack] = useState(1);

  const getEvents = useCallback(
    () => getEventsWithinTimeframe(storage, weeksBack),
    [storage, weeksBack],
  );

  const data = useQuery(storage, getEvents, []);

  return (
    <>
      <Button fullWidth onClick={() => setWeeksBack(weeksBack + 1)}>
        See older...
      </Button>

      {data.length === 0 ? (
        <>
          No events recorded from{" "}
          {dayjs().subtract(weeksBack, "weeks").calendar()} to{" "}
          {dayjs()
            .subtract(weeksBack - 1, "weeks")
            .calendar()}
          .
        </>
      ) : (
        <Timeline position="left">
          {data.map((datum, idx) => (
            <TimelineItem key={datum.id}>
              <TimelineOppositeContent color="text.secondary">
                {dayjs(datum.timestamp).calendar()}
              </TimelineOppositeContent>
              <TimelineSeparator>
                <TimelineDot />
                {idx !== data.length - 1 && <TimelineConnector />}
              </TimelineSeparator>
              <TimelineContent display="flex" justifyContent="space-between">
                <Button
                  onClick={() => onEditEvent(datum)}
                  style={{
                    maxWidth: "30px",
                    maxHeight: "30px",
                    minWidth: "30px",
                    minHeight: "30px",
                  }}
                >
                  <EditIcon />
                </Button>
                <span>{datum.type}</span>
              </TimelineContent>
            </TimelineItem>
          ))}
        </Timeline>
      )}

      {weeksBack > 1 && (
        <Button fullWidth onClick={() => setWeeksBack(weeksBack - 1)}>
          See newer...
        </Button>
      )}
      {weeksBack !== 1 && (
        <Button fullWidth onClick={() => setWeeksBack(1)}>
          See most recent
        </Button>
      )}
    </>
  );
}

function getEventsWithinTimeframe(s: Storage, weeksBack: number) {
  return s.getEventsWithinTimeframe(
    // "2025-11-27T00:00:00.000Z",
    // "2025-12-01T00:00:00.000Z"
    dateToDateTimeString(dayjs().subtract(weeksBack, "weeks")),
    dateToDateTimeString(dayjs().subtract(weeksBack - 1, "weeks")),
  );
}
