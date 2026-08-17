import {
  getAvailabilitySettings,
  updateAvailabilitySettings
} from "../repositories/availability.repository";

const DAYS = [
  "sunday",
  "monday",
  "tuesday",
  "wednesday",
  "thursday",
  "friday",
  "saturday",
];

function validateDay(day, data) {
  const enabled = data[`${day}Enabled`];
  const start = data[`${day}Start`];
  const end = data[`${day}End`];

  if (!enabled) {
    return;
  }

  if (!start || !end) {
    throw new Error(
      `${day.charAt(0).toUpperCase() + day.slice(1)} requires both start and end times.`
    );
  }

  if (start >= end) {
    throw new Error(
      `${day.charAt(0).toUpperCase() + day.slice(1)} end time must be later than start time.`
    );
  }
}

function validateAvailabilityData(data) {
  if (!data || typeof data !== "object") {
    throw new Error("Invalid availability data.");
  }

  if (!data.timezone || typeof data.timezone !== "string") {
    throw new Error("Timezone is required.");
  }

  for (const day of DAYS) {
    validateDay(day, data);
  }

  return true;
}

export async function getAvailability() {
  const settings = await getAvailabilitySettings();

  if (!settings) {
    throw new Error("Availability settings not found.");
  }

  return settings;
}

export async function updateAvailability(data) {
  validateAvailabilityData(data);

  const updated = await updateAvailabilitySettings(data);

  if (!updated) {
    throw new Error("Availability settings could not be updated.");
  }

  return updated;
}

export async function getCurrentAvailability() {
  const settings = await getAvailability();

  const timezone = settings.timezone || "Africa/Addis_Ababa";

  const now = new Date();

  const formatter = new Intl.DateTimeFormat("en-US", {
    timeZone: timezone,
    weekday: "long",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });

  const parts = formatter.formatToParts(now);

  const weekday = parts.find(
    (part) => part.type === "weekday"
  )?.value?.toLowerCase();

  const hour = Number(
    parts.find((part) => part.type === "hour")?.value
  );

  const minute = Number(
    parts.find((part) => part.type === "minute")?.value
  );

  if (!weekday || Number.isNaN(hour) || Number.isNaN(minute)) {
    throw new Error("Could not determine current availability time.");
  }

  const enabled = settings[`${weekday}Enabled`];
  const start = settings[`${weekday}Start`];
  const end = settings[`${weekday}End`];

  if (!enabled || !start || !end) {
    return {
      available: false,
      timezone,
      day: weekday,
      start: null,
      end: null,
      message: "Currently unavailable",
    };
  }

  const currentMinutes = hour * 60 + minute;

  const [startHour, startMinute] = start.split(":").map(Number);
  const [endHour, endMinute] = end.split(":").map(Number);

  const startMinutes = startHour * 60 + startMinute;
  const endMinutes = endHour * 60 + endMinute;

  const available =
    currentMinutes >= startMinutes &&
    currentMinutes < endMinutes;

  return {
    available,
    timezone,
    day: weekday,
    start,
    end,
    message: available
      ? `Available until ${end}`
      : "Currently unavailable",
  };
}