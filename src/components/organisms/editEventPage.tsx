import Button from "@mui/material/Button";
import type { LogEvent } from "../../data/events";
import { exhaustive } from "../../utils/asserts";
import { useStorage } from "../hooks/storage";
import { BedtimeEventEditor } from "../molecules/eventEditors/bedtimeEventEditor";
import { DrinkEventEditor } from "../molecules/eventEditors/drinkEventEditor";
import { EatEventEditor } from "../molecules/eventEditors/eatEventEditor";
import { HeadacheEventEditor } from "../molecules/eventEditors/headacheEventEditor";
import { KeyActivityEventEditor } from "../molecules/eventEditors/keyActivityEventEditor";
import { NonRegularMedicationEditor } from "../molecules/eventEditors/nonRegularMedicationEditor";
import { WakeupEventEditor } from "../molecules/eventEditors/wakeupEventEditor";
import { WaterEventEditor } from "../molecules/eventEditors/waterEventEditor";
import { delay } from "../../utils/basicPromises";

type EditEventPageProps = {
  event: LogEvent;
  onClose: () => void;
};

export function EditEventPage({ event, onClose }: EditEventPageProps) {
  const storage = useStorage();

  const onDelete = async () => {
    if (
      !confirm(
        `You are about to delete this ${event.type} event - is this okay?`,
      )
    ) {
      return;
    }

    await delay(500);

    if (
      !confirm(
        `Are you REALLY sure you wish to delete this ${event.type} event?`,
      )
    ) {
      return;
    }

    await storage.softDelete(event);
    onClose();
  };

  return (
    <>
      <EditEventEditor event={event} onClose={onClose} />

      <Button variant="outlined" color="error" fullWidth onClick={onDelete}>
        Delete
      </Button>
    </>
  );
}

function EditEventEditor({ event, onClose }: EditEventPageProps) {
  const storage = useStorage();

  const onComplete = async (e: LogEvent) => {
    try {
      e = { ...e, id: event.id };
      await storage.update(e);
    } finally {
      onClose();
    }
  };

  switch (event.type) {
    case "wakeup":
      return (
        <WakeupEventEditor
          initialTimestamp={event.timestamp}
          initialSleepQuality={event.sleepQuality}
          initialPlatesWorn={event.platesWorn}
          completeButtonText="Update"
          onComplete={onComplete}
          onCancel={onClose}
        />
      );

    case "eat":
      return (
        <EatEventEditor
          initialTimestamp={event.timestamp}
          initialMeal={event.meal}
          initialWhat={event.what}
          completeButtonText="Update"
          onComplete={onComplete}
          onCancel={onClose}
        />
      );

    case "drink":
      return (
        <DrinkEventEditor
          initialTimestamp={event.timestamp}
          initialDrinkType={event.drinkType}
          initialCoffeeType={
            "coffeeType" in event ? event.coffeeType : undefined
          }
          initialWhat={"what" in event ? event.what : ""}
          completeButtonText="Update"
          onComplete={onComplete}
          onCancel={onClose}
        />
      );

    case "water":
      return (
        <WaterEventEditor
          initialTimestamp={event.timestamp}
          initialAmount={event.amount}
          completeButtonText="Update"
          onComplete={onComplete}
          onCancel={onClose}
        />
      );

    case "headache":
      return (
        <HeadacheEventEditor
          initialTimestamp={event.timestamp}
          initialSeverity={event.severity}
          initialLocation={event.location}
          initialSymptoms={event.symptoms}
          completeButtonText="Update"
          onComplete={onComplete}
          onCancel={onClose}
        />
      );

    case "bedtime":
      return (
        <BedtimeEventEditor
          initialTimestamp={event.timestamp}
          initialStress={event.dayStressLevels}
          initialPill={event.contraceptivePill}
          initialBleeding={event.menstrualBleeding}
          completeButtonText="Update"
          onComplete={onComplete}
          onCancel={onClose}
        />
      );

    case "nonRegularMedication":
      return (
        <NonRegularMedicationEditor
          initialTimestamp={event.timestamp}
          initialWhat={event.what}
          initialDosage={event.dosage}
          completeButtonText="Update"
          onComplete={onComplete}
          onCancel={onClose}
        />
      );

    case "keyActivity":
      return (
        <KeyActivityEventEditor
          initialTimestamp={event.timestamp}
          initialActivityType={event.keyActivityType}
          initialWhere={"where" in event ? event.where : ""}
          initialWhat={"what" in event ? event.what : ""}
          initialWorkType={"workType" in event ? event.workType : undefined}
          completeButtonText="Update"
          onComplete={onComplete}
          onCancel={onClose}
        />
      );

    default:
      exhaustive(event, "Unhandled event type specified");
  }
}
