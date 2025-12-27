import Stack from "@mui/material/Stack";
import { DateTimePicker } from "@mui/x-date-pickers";
import dayjs from "dayjs";
import { useState } from "react";
import type { WaterIntakeEvent } from "../../../data/events";
import { assertNonNull } from "../../../utils/asserts";
import { dateToDateTimeString } from "../../../utils/dateString";
import { EditorActionButtons } from "./editorActionButtons";
import { type BaseEditorProps, baseEventFields } from "./utils";
import { TypedSelect } from "../../atoms/typedSelect";

const amountOptions = {
  "250ml": "250ml",
  "500ml": "500ml",
};

export function WaterEventEditor({
  initialTimestamp,
  initialAmount,
  completeButtonText,
  onComplete,
  onCancel,
}: BaseEditorProps<WaterIntakeEvent> & {
  initialAmount: WaterIntakeEvent["amount"] | undefined;
}) {
  const [timestamp, setTimestamp] = useState(initialTimestamp);
  const [amount, setAmount] = useState(initialAmount);

  const isValid = amount != null;

  return (
    <Stack gap={3}>
      <DateTimePicker
        label="Time"
        value={dayjs(timestamp)}
        onChange={(d) => d && setTimestamp(dateToDateTimeString(d))}
      />

      <TypedSelect
        label="Amount"
        value={amount}
        entries={amountOptions}
        onChange={setAmount}
      />

      <EditorActionButtons
        isValid={isValid}
        completeButtonText={completeButtonText}
        onCancel={onCancel}
        onComplete={() => {
          assertNonNull(amount, "amount in water event must be specified");

          onComplete({
            ...baseEventFields(),
            type: "water",
            timestamp,
            amount,
          });
        }}
      />
    </Stack>
  );
}
