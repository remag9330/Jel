import type { Dayjs } from "dayjs";

export type DateString = `${number}-${number}-${number}`;
export type TimeString = `${number}:${number}:${number}.${number}`;
export type DateTimeString = `${DateString}T${TimeString}Z`;

type SupportedDates = Date | Dayjs;

export function dateToDateAndTimeString(
  d: SupportedDates
): [DateString, TimeString] {
  return d.toISOString().split("T") as [DateString, TimeString];
}

export function dateToDateString(d: SupportedDates): DateString {
  return dateToDateAndTimeString(d)[0];
}

export function dateToTimeString(d: SupportedDates): TimeString {
  return dateToDateAndTimeString(d)[1];
}

export function dateToDateTimeString(d: SupportedDates): DateTimeString {
  return d.toISOString() as DateTimeString;
}

export function currentDateTimeString(): DateTimeString {
  const now = new Date();
  return dateToDateTimeString(now);
}
