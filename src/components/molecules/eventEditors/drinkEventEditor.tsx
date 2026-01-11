import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import { DateTimePicker } from "@mui/x-date-pickers";
import dayjs from "dayjs";
import { useState } from "react";
import type { DrinkEvent, DrinkCoffeeEvent } from "../../../data/events";
import { assertNonNull, exhaustive } from "../../../utils/asserts";
import { dateToDateTimeString } from "../../../utils/dateString";
import { EditorActionButtons } from "./editorActionButtons";
import { type BaseEditorProps, baseEventFields } from "./utils";
import { TypedSelect } from "../../atoms/typedSelect";

const drinkTypeOptions = {
  coffee: "Coffee",
  alcohol: "Alcohol",
  softDrink: "Soft drink",
  other: "Other",
};

const coffeeTypeOptions = {
  homemade: "Home made",
  bought: "Bought",
};

export function DrinkEventEditor({
  initialTimestamp,
  initialDrinkType,
  initialCoffeeType,
  initialWhat,
  completeButtonText,
  onComplete: _onComplete,
  onCancel,
}: BaseEditorProps<DrinkEvent> & {
  initialDrinkType: DrinkEvent["drinkType"] | undefined;
  initialCoffeeType: DrinkCoffeeEvent["coffeeType"] | undefined;
  initialWhat: string;
}) {
  const [timestamp, setTimestamp] = useState(initialTimestamp);
  const [drinkType, setDrinkType] = useState(initialDrinkType);
  const [coffeeType, setCoffeeType] = useState(initialCoffeeType);
  const [what, setWhat] = useState(initialWhat);

  const isValid =
    !!drinkType && // drinkType is specified
    ((drinkType === "coffee" && !!coffeeType) || // it's coffee and has a coffee type
      (drinkType !== "coffee" && !!what)); // it's not coffee and it's "what" is specified

  const onComplete = () => {
    assertNonNull(
      drinkType,
      "Drink type should be specified during onComplete"
    );

    if (drinkType === "coffee") {
      assertNonNull(
        coffeeType,
        "Coffee type should be specified during onComplete"
      );

      _onComplete({
        ...baseEventFields(),
        type: "drink",
        timestamp,
        drinkType: "coffee",
        coffeeType,
      });
    } else {
      _onComplete({
        ...baseEventFields(),
        type: "drink",
        timestamp,
        drinkType,
        what,
      });
    }
  };

  return (
    <Stack gap={3}>
      <DateTimePicker
        label="Event date / time"
        value={dayjs(timestamp)}
        onChange={(d) => d && setTimestamp(dateToDateTimeString(d))}
      />

      <TypedSelect
        label="Drink type"
        value={drinkType}
        entries={drinkTypeOptions}
        onChange={setDrinkType}
      />

      {drinkType === "coffee" ? (
        <>
          <TypedSelect
            label="Coffee type"
            value={coffeeType}
            entries={coffeeTypeOptions}
            onChange={setCoffeeType}
          />
        </>
      ) : drinkType === "alcohol" ||
        drinkType === "softDrink" ||
        drinkType === "other" ? (
        <>
          <TextField
            label="What was drunk"
            variant="outlined"
            value={what}
            onChange={(e) => setWhat(e.target.value)}
          />
        </>
      ) : drinkType === undefined ? (
        <>Select a drink type to see other settings</>
      ) : (
        exhaustive(drinkType, "")
      )}

      <EditorActionButtons
        isValid={isValid}
        completeButtonText={completeButtonText}
        onCancel={onCancel}
        onComplete={onComplete}
      />
    </Stack>
  );
}
