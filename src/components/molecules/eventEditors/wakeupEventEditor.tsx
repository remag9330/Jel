import { useState } from "react";
import type { WakeupEvent } from "../../../data/events";
import { is1To5, type Number1To5 } from "../../../utils/numberRanges";
import { baseEventFields, type BaseEditorProps } from "./utils";
import Stack from "@mui/material/Stack";
import { DateTimePicker } from "@mui/x-date-pickers";
import dayjs from "dayjs";
import { dateToDateTimeString } from "../../../utils/dateString";
import Typography from "@mui/material/Typography";
import Rating from "@mui/material/Rating";
import Checkbox from "@mui/material/Checkbox";
import { EditorActionButtons } from "./editorActionButtons";
import FormControlLabel from "@mui/material/FormControlLabel";

export function WakeupEventEditor({
  initialTimestamp,
  initialSleepQuality,
  initialPlatesWorn,
  completeButtonText,
  onComplete: _onComplete,
  onCancel,
}: BaseEditorProps<WakeupEvent> & {
  initialSleepQuality: Number1To5 | 0;
  initialPlatesWorn: boolean;
}) {
  const [timestamp, setTimestamp] = useState(initialTimestamp);
  const [sleepQuality, setSleepQuality] = useState(initialSleepQuality);
  const [platesWorn, setPlatesWorn] = useState(initialPlatesWorn);

  const isValid = timestamp && sleepQuality > 0;

  const onComplete = () => {
    _onComplete({
      ...baseEventFields(),
      type: "wakeup",
      timestamp: timestamp,
      sleepQuality: sleepQuality as Number1To5,
      platesWorn,
    });
  };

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
      <Stack gap={1}>
        <FormControlLabel
          control={
            <Checkbox
              checked={platesWorn}
              onChange={(e) => setPlatesWorn(e.target.checked)}
            />
          }
          label="Plates worn?"
        />
      </Stack>
      <EditorActionButtons
        isValid={isValid}
        completeButtonText={completeButtonText}
        onCancel={onCancel}
        onComplete={onComplete}
      />
    </Stack>
  );
}
