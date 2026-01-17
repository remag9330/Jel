import Stack from "@mui/material/Stack";
import { DateTimePicker } from "@mui/x-date-pickers";
import dayjs from "dayjs";
import { useState } from "react";
import type {
  KeyActivityBoardGameEvent,
  KeyActivityChoresEvent,
  KeyActivityComputerWorkEvent,
  KeyActivityDrivingEvent,
  KeyActivityEvent,
  KeyActivityHeavyLiftingEvent,
  KeyActivityNapEvent,
  KeyActivityOtherEvent,
  KeyActivityReadingEvent,
  KeyActivityScrollingEvent,
  KeyActivityTvEvent,
  KeyActivityVideoGameEvent,
  KeyActivityWalkingEvent,
  KeyActivityWorkEvent,
} from "../../../data/events";
import { assertNonNull } from "../../../utils/asserts";
import {
  dateToDateTimeString,
  type DateTimeString,
} from "../../../utils/dateString";
import { EditorActionButtons } from "./editorActionButtons";
import { type BaseEditorProps, baseEventFields } from "./utils";
import { TypedSelect } from "../../atoms/typedSelect";
import TextField from "@mui/material/TextField";

const keyActivityTypesAndLabels: Record<
  KeyActivityEvent["keyActivityType"],
  string
> = {
  tv: "Watching TV",
  scrolling: "Scrolling on phone",
  computerWork: "Computer work",
  work: "Work",
  reading: "Reading",
  driving: "Driving",
  heavyLifting: "Heavy lifting",
  videoGame: "Video games",
  boardGame: "Board games",
  chores: "Chores",
  walking: "Walking",
  nap: "Nap",
  other: "Other",
};

export function KeyActivityEventEditor({
  initialTimestamp,
  initialActivityType,
  initialWhere,
  initialWhat,
  initialWorkType,
  completeButtonText,
  onComplete,
  onCancel,
}: BaseEditorProps<KeyActivityEvent> & {
  initialActivityType: KeyActivityEvent["keyActivityType"] | undefined;
  initialWhere: string;
  initialWhat: string;
  initialWorkType: KeyActivityWorkEvent["workType"] | undefined;
}) {
  const [timestamp, setTimestamp] = useState(initialTimestamp);
  const [activityType, setActivityType] = useState(initialActivityType);
  const [where, setWhere] = useState(initialWhere);
  const [what, setWhat] = useState(initialWhat);
  const [workType, setWorkType] = useState(initialWorkType);

  const event = tryConstructEvent(
    activityType,
    timestamp,
    where,
    what,
    workType,
  );

  const whereValues =
    activityType && activityType in optionsForWhere
      ? optionsForWhere[activityType as keyof typeof optionsForWhere]
      : undefined;

  const whereOptions: Record<string, string> | undefined = whereValues
    ? {}
    : undefined;

  if (whereOptions && whereValues) {
    for (const val of whereValues) {
      whereOptions[val] = labelsForWhere[val];
    }
  }

  const hasWhat = isOneOf(activityType, ["chores", "walking", "other"]);

  return (
    <Stack gap={3}>
      <DateTimePicker
        label="Time"
        value={dayjs(timestamp)}
        onChange={(d) => d && setTimestamp(dateToDateTimeString(d))}
      />

      <TypedSelect
        label="Activity type"
        value={activityType}
        entries={keyActivityTypesAndLabels}
        sort="alphabetical"
        onChange={setActivityType}
      />

      {whereOptions && (
        <TypedSelect
          label="Where"
          value={where}
          entries={whereOptions}
          onChange={setWhere}
        />
      )}

      {hasWhat && (
        <TextField
          label="What"
          value={what}
          onChange={(e) => setWhat(e.target.value)}
        />
      )}

      {activityType === "work" && (
        <TypedSelect
          label="Work type"
          value={workType}
          entries={{ private: "Private", class: "Class" }}
          onChange={setWorkType}
        />
      )}

      <EditorActionButtons
        isValid={!!event}
        completeButtonText={completeButtonText}
        onCancel={onCancel}
        onComplete={() => {
          assertNonNull(event, "Event should exist for this to fire");
          onComplete(event);
        }}
      />
    </Stack>
  );
}

const optionsForWhere = {
  tv: ["bed", "chair", "couch", "floor"],
  scrolling: ["bed", "chair", "couch", "floor", "toilet"],
  computerWork: ["bed", "chair", "couch", "deskStanding", "floor"],
  reading: ["bed", "chair", "couch", "floor"],
  videoGame: ["bed", "chair", "couch", "floor"],
  boardGame: ["bed", "chair", "couch", "floor"],
  nap: ["bed", "couch"],
} as const;

const labelsForWhere = {
  bed: "Bed",
  chair: "Chair",
  couch: "Couch",
  deskStanding: "Desk (standing)",
  floor: "Floor",
  toilet: "Toilet",
};

function tryConstructEvent(
  keyActivityType: KeyActivityEvent["keyActivityType"] | undefined,
  timestamp: DateTimeString,
  where: string,
  what: string,
  workType: KeyActivityWorkEvent["workType"] | undefined,
): KeyActivityEvent | undefined {
  if (
    keyActivityType === "tv" &&
    isOneOf(where, optionsForWhere[keyActivityType])
  ) {
    return {
      ...baseEventFields(),
      type: "keyActivity",
      timestamp,
      keyActivityType,
      where,
    } satisfies KeyActivityTvEvent;
  } else if (
    keyActivityType === "scrolling" &&
    isOneOf(where, optionsForWhere[keyActivityType])
  ) {
    return {
      ...baseEventFields(),
      type: "keyActivity",
      timestamp,
      keyActivityType,
      where,
    } satisfies KeyActivityScrollingEvent;
  } else if (
    keyActivityType === "computerWork" &&
    isOneOf(where, optionsForWhere[keyActivityType])
  ) {
    return {
      ...baseEventFields(),
      type: "keyActivity",
      timestamp,
      keyActivityType,
      where,
    } satisfies KeyActivityComputerWorkEvent;
  } else if (
    keyActivityType === "work" &&
    isOneOf(workType, ["private", "class"])
  ) {
    return {
      ...baseEventFields(),
      type: "keyActivity",
      timestamp,
      keyActivityType,
      workType,
    } satisfies KeyActivityWorkEvent;
  } else if (
    keyActivityType === "reading" &&
    isOneOf(where, optionsForWhere[keyActivityType])
  ) {
    return {
      ...baseEventFields(),
      type: "keyActivity",
      timestamp,
      keyActivityType,
      where,
    } satisfies KeyActivityReadingEvent;
  } else if (keyActivityType === "driving") {
    return {
      ...baseEventFields(),
      type: "keyActivity",
      timestamp,
      keyActivityType,
    } satisfies KeyActivityDrivingEvent;
  } else if (keyActivityType === "heavyLifting") {
    return {
      ...baseEventFields(),
      type: "keyActivity",
      timestamp,
      keyActivityType,
    } satisfies KeyActivityHeavyLiftingEvent;
  } else if (
    keyActivityType === "videoGame" &&
    isOneOf(where, optionsForWhere[keyActivityType])
  ) {
    return {
      ...baseEventFields(),
      type: "keyActivity",
      timestamp,
      keyActivityType,
      where,
    } satisfies KeyActivityVideoGameEvent;
  } else if (
    keyActivityType === "boardGame" &&
    isOneOf(where, optionsForWhere[keyActivityType])
  ) {
    return {
      ...baseEventFields(),
      type: "keyActivity",
      timestamp,
      keyActivityType,
      where,
    } satisfies KeyActivityBoardGameEvent;
  } else if (keyActivityType === "chores" && what) {
    return {
      ...baseEventFields(),
      type: "keyActivity",
      timestamp,
      keyActivityType,
      what,
    } satisfies KeyActivityChoresEvent;
  } else if (keyActivityType === "walking" && what) {
    return {
      ...baseEventFields(),
      type: "keyActivity",
      timestamp,
      keyActivityType,
      what,
    } satisfies KeyActivityWalkingEvent;
  } else if (
    keyActivityType === "nap" &&
    isOneOf(where, optionsForWhere[keyActivityType])
  ) {
    return {
      ...baseEventFields(),
      type: "keyActivity",
      timestamp,
      keyActivityType,
      where,
    } satisfies KeyActivityNapEvent;
  } else if (keyActivityType === "other" && what) {
    return {
      ...baseEventFields(),
      type: "keyActivity",
      timestamp,
      keyActivityType,
      what,
    } satisfies KeyActivityOtherEvent;
  } else {
    return undefined;
  }
}

function isOneOf<const T extends readonly string[]>(
  needle: string | undefined,
  haystack: T,
): needle is T[number] {
  return !!needle && haystack.includes(needle);
}
