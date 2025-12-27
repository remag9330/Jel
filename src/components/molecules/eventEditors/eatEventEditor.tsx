import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import { DateTimePicker } from "@mui/x-date-pickers";
import dayjs from "dayjs";
import { useState } from "react";
import type { EatEvent } from "../../../data/events";
import { assertNonNull } from "../../../utils/asserts";
import { dateToDateTimeString } from "../../../utils/dateString";
import { EditorActionButtons } from "./editorActionButtons";
import { type BaseEditorProps, baseEventFields } from "./utils";
import { TypedSelect } from "../../atoms/typedSelect";

const mealOptions = {
  breakfast: "Breakfast",
  lunch: "Lunch",
  dinner: "Dinner",
  snack: "Snack",
  dessert: "Dessert",
};

export function EatEventEditor({
  initialTimestamp,
  initialMeal,
  initialWhat,
  completeButtonText,
  onComplete: _onComplete,
  onCancel,
}: BaseEditorProps<EatEvent> & {
  initialMeal: EatEvent["meal"] | undefined;
  initialWhat: string;
}) {
  const [timestamp, setTimestamp] = useState(initialTimestamp);
  const [meal, setMeal] = useState(initialMeal);
  const [what, setWhat] = useState(initialWhat);

  const isValid = !!meal && !!what;

  const onComplete = () => {
    assertNonNull(meal, "meal in eat event must be specified");

    _onComplete({
      ...baseEventFields(),
      type: "eat",
      timestamp,
      meal,
      what,
    });
  };

  return (
    <Stack gap={3}>
      <DateTimePicker
        label="Event date / time"
        value={dayjs(timestamp)}
        onChange={(d) => d && setTimestamp(dateToDateTimeString(d))}
      />

      <TypedSelect
        label="Meal"
        value={meal}
        entries={mealOptions}
        onChange={setMeal}
      />

      <TextField
        label="What was eaten"
        variant="outlined"
        value={what}
        onChange={(e) => setWhat(e.target.value)}
      />

      <EditorActionButtons
        isValid={isValid}
        completeButtonText={completeButtonText}
        onCancel={onCancel}
        onComplete={onComplete}
      />
    </Stack>
  );
}
