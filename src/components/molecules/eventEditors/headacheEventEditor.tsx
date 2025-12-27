import Checkbox from "@mui/material/Checkbox";
import FormControlLabel from "@mui/material/FormControlLabel";
import Stack from "@mui/material/Stack";
import { DateTimePicker } from "@mui/x-date-pickers";
import dayjs from "dayjs";
import { useState } from "react";
import type { HeadacheEvent } from "../../../data/events";
import { assertNonNull } from "../../../utils/asserts";
import { dateToDateTimeString } from "../../../utils/dateString";
import { EditorActionButtons } from "./editorActionButtons";
import { type BaseEditorProps, baseEventFields } from "./utils";
import { TypedSelect } from "../../atoms/typedSelect";

const severityOptions = {
  low: "Low",
  medium: "Medium",
  high: "High",
};

const locationOptions = {
  left: "Left",
  centre: "Centre",
  right: "Right",
  unsure: "Unsure",
};

export function HeadacheEventEditor({
  initialTimestamp,
  initialSeverity,
  initialLocation,
  initialSymptoms,
  completeButtonText,
  onComplete,
  onCancel,
}: BaseEditorProps<HeadacheEvent> & {
  initialSeverity: HeadacheEvent["severity"] | undefined;
  initialLocation: HeadacheEvent["location"] | undefined;
  initialSymptoms: HeadacheEvent["symptoms"];
}) {
  const [timestamp, setTimestamp] = useState(initialTimestamp);
  const [severity, setSeverity] = useState(initialSeverity);
  const [location, setLocation] = useState(initialLocation);
  const [symptoms, setSymptoms] = useState(initialSymptoms);

  const isValid = severity != null && location != null;

  const toggle = (s: HeadacheEvent["symptoms"][number]) =>
    setSymptoms((prev) => {
      if (prev.includes(s)) {
        return prev.filter((x) => x !== s);
      } else {
        return [...prev, s];
      }
    });

  return (
    <Stack gap={3}>
      <DateTimePicker
        label="Time"
        value={dayjs(timestamp)}
        onChange={(d) => d && setTimestamp(dateToDateTimeString(d))}
      />

      <TypedSelect
        label="Severity"
        value={severity}
        entries={severityOptions}
        onChange={setSeverity}
      />

      <TypedSelect
        label="Location"
        value={location}
        entries={locationOptions}
        onChange={setLocation}
      />

      {(
        [
          "light sensitivity",
          "noise sensitivity",
          "dizzy / light headed",
        ] as const
      ).map((s) => (
        <FormControlLabel
          key={s}
          control={
            <Checkbox
              checked={symptoms.includes(s)}
              onChange={() => toggle(s)}
            />
          }
          label={s}
        />
      ))}

      <EditorActionButtons
        isValid={isValid}
        completeButtonText={completeButtonText}
        onCancel={onCancel}
        onComplete={() => {
          assertNonNull(severity, "severity in headache must be specified");
          assertNonNull(location, "location in headache must be specified");

          onComplete({
            ...baseEventFields(),
            type: "headache",
            timestamp,
            severity,
            location,
            symptoms,
          });
        }}
      />
    </Stack>
  );
}
