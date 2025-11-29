import type { DateTimeString } from "../utils/dateString";
import type { Number1To10, Number1To5 } from "../utils/numberRanges";

export type LogEvent = WakeupEvent | BedtimeEvent | HeadacheEvent;

export type EventTypes = LogEvent["type"];
export const eventTypes = [
  "wakeup",
  "bedtime",
  "headache",
] satisfies EventTypes[]; // Not perfect (won't pick up newly added events), but close enough?

export type BaseEvent<T extends string> = {
  id: string;
  type: T;
  created_at: DateTimeString;
  deleted_at: DateTimeString | undefined;
};

export type PointInTimeEvent<T extends string> = BaseEvent<T> & {
  timestamp: DateTimeString;
};

export type TimeSpanEvent<T extends string> = BaseEvent<T> & {
  startTime: DateTimeString;
  endTime: DateTimeString | undefined;
};

export type WakeupEvent = PointInTimeEvent<"wakeup"> & {
  sleepQuality: Number1To5;
};

export type BedtimeEvent = PointInTimeEvent<"bedtime"> & {
  dayStressLevels: Number1To10;
};

export type HeadacheEvent = PointInTimeEvent<"headache"> & {
  severity: "low" | "medium" | "high";
  symptops: Array<
    "light sensitivity" | "noise sensitivity" | "dizzy / light headed"
  >;
  management: Array<"neurofen" | "panadol" | "maxalt">;
  location: "left" | "centre" | "right" | "unsure";
};
