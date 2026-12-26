import type { DayKey, DayScheduleRule } from '../config/academyConfig';

export interface ISTDateParts {
  dayIndex: number; // 0 (Sunday) through 6 (Saturday)
  hours: number; // 0..23
  minutes: number; // 0..59
  formattedTime: string;
}

export interface AcademyOpenStatus {
  isOpen: boolean;
  currentDayKey: DayKey;
  currentDayIndex: number;
  istTimeDisplay: string;
}

const IST_OFFSET_MINUTES = 330; // UTC+5:30

/**
 * Computes exact IST wall-clock components independently of the host/browser timezone.
 */
export function getISTDateParts(now: Date = new Date()): ISTDateParts {
  const istMillis = now.getTime() + IST_OFFSET_MINUTES * 60 * 1000;
  const istDate = new Date(istMillis);

  const dayIndex = istDate.getUTCDay();
  const hours = istDate.getUTCHours();
  const minutes = istDate.getUTCMinutes();

  const period = hours >= 12 ? 'PM' : 'AM';
  const displayHour = hours % 12 === 0 ? 12 : hours % 12;
  const paddedMinutes = String(minutes).padStart(2, '0');

  return {
    dayIndex,
    hours,
    minutes,
    formattedTime: `${displayHour}:${paddedMinutes} ${period} IST`,
  };
}

/**
 * Evaluates whether the academy is currently open in IST based on weekly schedule rules.
 * Opening boundary is inclusive; closing boundary is exclusive (e.g., 7:00 AM <= t < 6:00 PM).
 */
export function isAcademyOpenAtIST(
  schedule: DayScheduleRule[],
  now: Date = new Date(),
): AcademyOpenStatus {
  const ist = getISTDateParts(now);
  const currentRule =
    schedule.find((rule) => rule.dayIndex === ist.dayIndex) ?? schedule[0];

  const currentMinutes = ist.hours * 60 + ist.minutes;
  const openMinutes = currentRule.openHour * 60 + currentRule.openMinute;
  const closeMinutes = currentRule.closeHour * 60 + currentRule.closeMinute;

  const isOpen = currentMinutes >= openMinutes && currentMinutes < closeMinutes;

  return {
    isOpen,
    currentDayKey: currentRule.dayKey,
    currentDayIndex: currentRule.dayIndex,
    istTimeDisplay: ist.formattedTime,
  };
}
