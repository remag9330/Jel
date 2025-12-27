import type { LogEvent } from "../../../data/events";
import {
  currentDateTimeString,
  type DateTimeString,
} from "../../../utils/dateString";

export type BaseEditorProps<TEvent extends LogEvent> = {
  initialTimestamp: DateTimeString;
  completeButtonText: string;
  onComplete: (e: TEvent) => void;
  onCancel: () => void;
};

export function baseEventFields() {
  return {
    id: "",
    created_at: currentDateTimeString(),
    deleted_at: undefined,
  };
}
