import type { EventTypes, LogEvent } from "../../data/events";
import { exhaustive } from "../../utils/asserts";
import { type DateTimeString } from "../../utils/dateString";
import { useStorage } from "../hooks/storage";
import { BedtimeEventEditor } from "../molecules/eventEditors/bedtimeEventEditor";
import { DrinkEventEditor } from "../molecules/eventEditors/drinkEventEditor";
import { EatEventEditor } from "../molecules/eventEditors/eatEventEditor";
import { HeadacheEventEditor } from "../molecules/eventEditors/headacheEventEditor";
import { KeyActivityEventEditor } from "../molecules/eventEditors/keyActivityEventEditor";
import { NonRegularMedicationEditor } from "../molecules/eventEditors/nonRegularMedicationEditor";
import { WakeupEventEditor } from "../molecules/eventEditors/wakeupEventEditor";
import { WaterEventEditor } from "../molecules/eventEditors/waterEventEditor";

type CreateEventPageProps = {
  eventType: EventTypes;
  time: DateTimeString;
  onClose: () => void;
};

export function CreateEventPage({
  eventType,
  time,
  onClose,
}: CreateEventPageProps) {
  const storage = useStorage();

  const onComplete = async (e: LogEvent) => {
    try {
      await storage.add(e);
    } finally {
      onClose();
    }
  };

  switch (eventType) {
    case "wakeup":
      return (
        <WakeupEventEditor
          initialTimestamp={time}
          initialSleepQuality={0}
          initialPlatesWorn={false}
          completeButtonText="Create"
          onComplete={onComplete}
          onCancel={onClose}
        />
      );

    case "eat":
      return (
        <EatEventEditor
          initialTimestamp={time}
          initialMeal={undefined}
          initialWhat=""
          completeButtonText="Create"
          onComplete={onComplete}
          onCancel={onClose}
        />
      );

    case "drink":
      return (
        <DrinkEventEditor
          initialTimestamp={time}
          initialDrinkType={undefined}
          initialCoffeeType={undefined}
          initialWhat={""}
          completeButtonText={"Create"}
          onComplete={onComplete}
          onCancel={onClose}
        />
      );

    case "water":
      return (
        <WaterEventEditor
          initialTimestamp={time}
          initialAmount={undefined}
          completeButtonText="Create"
          onComplete={onComplete}
          onCancel={onClose}
        />
      );

    case "headache":
      return (
        <HeadacheEventEditor
          onCancel={onClose}
          initialSeverity={undefined}
          initialLocation={undefined}
          initialSymptoms={[]}
          initialTimestamp={time}
          completeButtonText="Create"
          onComplete={onComplete}
        />
      );

    case "bedtime":
      return (
        <BedtimeEventEditor
          initialTimestamp={time}
          initialStress={0}
          initialPill={undefined}
          initialBleeding={false}
          completeButtonText="Create"
          onComplete={onComplete}
          onCancel={onClose}
        />
      );

    case "nonRegularMedication":
      return (
        <NonRegularMedicationEditor
          initialTimestamp={time}
          initialWhat={undefined}
          initialDosage=""
          completeButtonText="Create"
          onComplete={onComplete}
          onCancel={onClose}
        />
      );

    case "keyActivity":
      return (
        <KeyActivityEventEditor
          initialTimestamp={time}
          initialActivityType={undefined}
          initialWhere={""}
          initialWhat={""}
          initialWorkType={undefined}
          completeButtonText={"Create"}
          onComplete={onComplete}
          onCancel={onClose}
        />
      );

    default:
      exhaustive(eventType, "Unhandled event type specified");
  }
}
