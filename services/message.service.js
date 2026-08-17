import {
  createVisitorMessage,
  getVisitorMessages,
  getAvailabilitySchedule,
  createAvailabilitySlot,
  deleteAvailabilitySlot,
} from "../repositories/message.repository.js";

export async function submitVisitorMessage({ name, message }) {
  const cleanName = String(name || "").trim();
  const cleanMessage = String(message || "").trim();

  if (!cleanName) {
    throw new Error("Name is required.");
  }

  if (!cleanMessage) {
    throw new Error("Message is required.");
  }

  if (cleanName.length > 100) {
    throw new Error("Name is too long.");
  }

  if (cleanMessage.length > 5000) {
    throw new Error("Message is too long.");
  }

  return createVisitorMessage({
    name: cleanName,
    message: cleanMessage,
  });
}

export async function listVisitorMessages() {
  return getVisitorMessages();
}

export async function addAvailabilitySlot({
  dayOfWeek,
  startTime,
  endTime,
}) {
  if (
    !Number.isInteger(dayOfWeek) ||
    dayOfWeek < 0 ||
    dayOfWeek > 6
  ) {
    throw new Error("Invalid day of week.");
  }

  if (!startTime || !endTime) {
    throw new Error("Start time and end time are required.");
  }

  return createAvailabilitySlot({
    dayOfWeek,
    startTime,
    endTime,
  });
}

export async function removeAvailabilitySlot(id) {
  const numericId = Number(id);

  if (!Number.isInteger(numericId) || numericId <= 0) {
    throw new Error("Invalid availability ID.");
  }

  return deleteAvailabilitySlot(numericId);
}