import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import { DateTimePicker } from "@mui/x-date-pickers";
import dayjs from "dayjs";
import { useState } from "react";
import type { NonRegularMedicationEvent } from "../../../data/events";
import { assertNonNull } from "../../../utils/asserts";
import { dateToDateTimeString } from "../../../utils/dateString";
import { EditorActionButtons } from "./editorActionButtons";
import { type BaseEditorProps, baseEventFields } from "./utils";
import { TypedSelect } from "../../atoms/typedSelect";

const medicationOptions = {
  ibuprofen: "Ibuprofen",
  paracetamol: "Paracetamol",
  "ajovy injection": "Ajovy injection",
  naproxen: "Naproxen",
  maxalt: "Maxalt",
};

export function NonRegularMedicationEditor({
  initialTimestamp,
  initialWhat,
  initialDosage,
  completeButtonText,
  onComplete,
  onCancel,
}: BaseEditorProps<NonRegularMedicationEvent> & {
  initialWhat: NonRegularMedicationEvent["what"] | undefined;
  initialDosage: string;
}) {
  const [timestamp, setTimestamp] = useState(initialTimestamp);
  const [what, setWhat] = useState(initialWhat);
  const [dosage, setDosage] = useState(initialDosage);

  const isValid = !!what && !!dosage;

  return (
    <Stack gap={3}>
      <DateTimePicker
        label="Time"
        value={dayjs(timestamp)}
        onChange={(d) => d && setTimestamp(dateToDateTimeString(d))}
      />

      <TypedSelect
        label="Medication"
        value={what}
        entries={medicationOptions}
        onChange={setWhat}
      />

      <TextField
        label="Dosage"
        value={dosage}
        onChange={(e) => setDosage(e.target.value)}
      />

      <EditorActionButtons
        isValid={isValid}
        completeButtonText={completeButtonText}
        onCancel={onCancel}
        onComplete={() => {
          assertNonNull(
            what,
            "what in non regular medications must be specified"
          );

          onComplete({
            ...baseEventFields(),
            type: "nonRegularMedication",
            timestamp,
            what,
            dosage,
          });
        }}
      />
    </Stack>
  );
}
