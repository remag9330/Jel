import type { DateTimeString } from "../utils/dateString";
import type { Number1To10, Number1To5 } from "../utils/numberRanges";

export type LogEvent =
  | WakeupEvent
  | EatEvent
  | DrinkEvent
  | WaterIntakeEvent
  | HeadacheEvent
  | KeyActivityEvent
  | BedtimeEvent
  | NonRegularMedicationEvent;

export type EventTypes = LogEvent["type"];
export const eventTypes = [
  "wakeup",
  "eat",
  "drink",
  "water",
  "headache",
  "keyActivity",
  "bedtime",
  "nonRegularMedication",
] satisfies EventTypes[]; // Not perfect (won't pick up newly added events), but close enough?

export type BaseEvent<T extends string> = {
  id: string;
  type: T;
  created_at: DateTimeString;
  deleted_at: DateTimeString | undefined;
};

export type PointInTimeEvent<T extends string> = BaseEvent<T> & {
  timestamp: DateTimeString;
};

// export type TimeSpanEvent<T extends string> = BaseEvent<T> & {
//   startTime: DateTimeString;
//   endTime: DateTimeString | undefined;
// };

export type WakeupEvent = PointInTimeEvent<"wakeup"> & {
  sleepQuality: Number1To5;
  platesWorn: boolean;
};

export type EatEvent = PointInTimeEvent<"eat"> & {
  meal: "breakfast" | "lunch" | "dinner" | "snack" | "dessert";
  what: string;
};

export type DrinkEvent =
  | DrinkCoffeeEvent
  | DrinkAlcoholEvent
  | DrinkSoftDrinkEvent
  | DrinkOtherEvent;

export type DrinkCoffeeEvent = PointInTimeEvent<"drink"> & {
  drinkType: "coffee";
  coffeeType: "homemade" | "bought";
};

export type DrinkAlcoholEvent = PointInTimeEvent<"drink"> & {
  drinkType: "alcohol";
  what: string;
};

export type DrinkSoftDrinkEvent = PointInTimeEvent<"drink"> & {
  drinkType: "softDrink";
  what: string;
};

export type DrinkOtherEvent = PointInTimeEvent<"drink"> & {
  drinkType: "other";
  what: string;
};

export type WaterIntakeEvent = PointInTimeEvent<"water"> & {
  amount: "250ml" | "500ml";
};

export type HeadacheEvent = PointInTimeEvent<"headache"> & {
  severity: "low" | "medium" | "high";
  symptoms: Array<
    "light sensitivity" | "noise sensitivity" | "dizzy / light headed"
  >;
  location: "left" | "centre" | "right" | "unsure";
};

// Implicitly, the end time of a key activity is the start time of the next key activity
export type KeyActivityEvent =
  | KeyActivityTvEvent
  | KeyActivityScrollingEvent
  | KeyActivityComputerWorkEvent
  | KeyActivityWorkEvent
  | KeyActivityReadingEvent
  | KeyActivityDrivingEvent
  | KeyActivityHeavyLiftingEvent
  | KeyActivityVideoGameEvent
  | KeyActivityBoardGameEvent
  | KeyActivityChoresEvent
  | KeyActivityWalkingEvent
  | KeyActivityNapEvent
  | KeyActivityOtherEvent;

type BaseKeyActivityEvent<T extends string> =
  PointInTimeEvent<"keyActivity"> & {
    keyActivityType: T;
  };

export type KeyActivityTvEvent = BaseKeyActivityEvent<"tv"> & {
  where: "bed" | "chair" | "couch" | "floor";
};

export type KeyActivityScrollingEvent = BaseKeyActivityEvent<"scrolling"> & {
  where: "bed" | "chair" | "couch" | "floor" | "toilet";
};

export type KeyActivityComputerWorkEvent =
  BaseKeyActivityEvent<"computerWork"> & {
    where: "bed" | "chair" | "couch" | "deskStanding" | "floor";
  };

export type KeyActivityWorkEvent = BaseKeyActivityEvent<"work"> & {
  workType: "private" | "class";
};

export type KeyActivityReadingEvent = BaseKeyActivityEvent<"reading"> & {
  where: "bed" | "chair" | "couch" | "floor";
};

export type KeyActivityDrivingEvent = BaseKeyActivityEvent<"driving"> & {};

export type KeyActivityHeavyLiftingEvent =
  BaseKeyActivityEvent<"heavyLifting"> & {};

export type KeyActivityVideoGameEvent = BaseKeyActivityEvent<"videoGame"> & {
  where: "bed" | "chair" | "couch" | "floor";
};

export type KeyActivityBoardGameEvent = BaseKeyActivityEvent<"boardGame"> & {
  where: "bed" | "chair" | "couch" | "floor";
};

export type KeyActivityChoresEvent = BaseKeyActivityEvent<"chores"> & {
  what: string;
};

export type KeyActivityWalkingEvent = BaseKeyActivityEvent<"walking"> & {
  what: string;
};

export type KeyActivityNapEvent = BaseKeyActivityEvent<"nap"> & {
  where: "bed" | "couch";
};

export type KeyActivityOtherEvent = BaseKeyActivityEvent<"other"> & {
  what: string;
};

export type BedtimeEvent = PointInTimeEvent<"bedtime"> & {
  dayStressLevels: Number1To10;
  contraceptivePill: "active" | "placebo";
  menstrualBleeding: boolean;
};

export type NonRegularMedicationEvent =
  PointInTimeEvent<"nonRegularMedication"> & {
    what:
      | "naproxen"
      | "ajovy injection"
      | "ibuprofen"
      | "paracetamol"
      | "maxalt";
    dosage: string;
  };
