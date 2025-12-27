import Checkbox from "@mui/material/Checkbox";
import FormControlLabel from "@mui/material/FormControlLabel";
import Rating from "@mui/material/Rating";
import Stack from "@mui/material/Stack";
import { DateTimePicker } from "@mui/x-date-pickers";
import dayjs from "dayjs";
import { useState } from "react";
import type { BedtimeEvent } from "../../../data/events";
import { assertNonNull } from "../../../utils/asserts";
import { dateToDateTimeString } from "../../../utils/dateString";
import type { Number1To10 } from "../../../utils/numberRanges";
import { EditorActionButtons } from "./editorActionButtons";
import { type BaseEditorProps, baseEventFields } from "./utils";
import { TypedSelect } from "../../atoms/typedSelect";

const MenstrualCycleOptions = {
  active: "Active",
  placebo: "Placebo",
};

export function BedtimeEventEditor({
  initialTimestamp,
  initialStress,
  initialPill,
  initialBleeding,
  completeButtonText,
  onComplete,
  onCancel,
}: BaseEditorProps<BedtimeEvent> & {
  initialStress: Number1To10 | 0;
  initialPill: BedtimeEvent["contraceptivePill"] | undefined;
  initialBleeding: boolean;
}) {
  const [timestamp, setTimestamp] = useState(initialTimestamp);
  const [stress, setStress] = useState(initialStress);
  const [pill, setPill] = useState(initialPill);
  const [bleeding, setBleeding] = useState(initialBleeding);

  const isValid = stress > 0 && pill != null;

  return (
    <Stack gap={3}>
      <DateTimePicker
        label="Time"
        value={dayjs(timestamp)}
        onChange={(d) => d && setTimestamp(dateToDateTimeString(d))}
      />

      <Rating
        max={10}
        value={stress}
        onChange={(_, v) => v && setStress(v as Number1To10)}
      />

      <TypedSelect
        label="Menstrual cycle"
        value={pill}
        entries={MenstrualCycleOptions}
        onChange={setPill}
      />

      <FormControlLabel
        control={
          <Checkbox
            checked={bleeding}
            onChange={(e) => setBleeding(e.target.checked)}
          />
        }
        label="Menstrual bleeding"
      />

      <EditorActionButtons
        isValid={isValid}
        completeButtonText={completeButtonText}
        onCancel={onCancel}
        onComplete={() => {
          assertNonNull(pill, "pill in bedtime must be specified");

          onComplete({
            ...baseEventFields(),
            type: "bedtime",
            timestamp,
            dayStressLevels: stress as Number1To10,
            contraceptivePill: pill,
            menstrualBleeding: bleeding,
          });
        }}
      />
    </Stack>
  );
}
