import { useEffect, useState } from "react";
import type { Storage } from "../../data/storage";
import { useStorage } from "../hooks/storage";

import {
  Timeline,
  TimelineConnector,
  TimelineContent,
  timelineContentClasses,
  TimelineDot,
  TimelineItem,
  TimelineOppositeContent,
  TimelineSeparator,
} from "@mui/lab";
import dayjs from "dayjs";
import { dateToDateTimeString } from "../../utils/dateString";

function useQuery<T>(
  storage: Storage,
  query: (s: Storage) => Promise<T>,
  defaultValue: T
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
      { signal: ac.signal }
    );

    return () => ac.abort();
  }, [query, storage]);

  return result;
}

export function HomePage() {
  const storage = useStorage();
  const data = useQuery(storage, getEventsWithinTimeframe, []);

  if (data.length === 0) {
    return <>No events recorded in the last 3 days.</>;
  }

  return (
    <Timeline
      position="left"
      sx={{
        [`& .${timelineContentClasses.root}`]: {
          // flex: 0.2,
        },
      }}
    >
      {data.map((datum, idx) => (
        <TimelineItem key={datum.id}>
          <TimelineOppositeContent color="text.secondary">
            {dayjs(datum.timestamp).calendar()}
          </TimelineOppositeContent>
          <TimelineSeparator>
            <TimelineDot />
            {idx !== data.length - 1 && <TimelineConnector />}
          </TimelineSeparator>
          <TimelineContent>{datum.type}</TimelineContent>
        </TimelineItem>
      ))}
    </Timeline>
  );
}

function getEventsWithinTimeframe(s: Storage) {
  return s.getEventsWithinTimeframe(
    // "2025-11-27T00:00:00.000Z",
    // "2025-12-01T00:00:00.000Z"
    dateToDateTimeString(dayjs().subtract(72, "hours")),
    dateToDateTimeString(dayjs())
  );
}
