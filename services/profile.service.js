import {
  getProfile,
  updateProfile,
} from "../repositories/profile.repository";

function validateProfile(data) {
  if (!data || typeof data !== "object") {
    throw new Error("Invalid profile data.");
  }

  if (!data.name || typeof data.name !== "string") {
    throw new Error("Name is required.");
  }

  if (data.name.trim().length === 0) {
    throw new Error("Name cannot be empty.");
  }

  if (data.name.length > 100) {
    throw new Error("Name is too long.");
  }

  if (data.bio && data.bio.length > 1000) {
    throw new Error("Bio is too long.");
  }

  if (data.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    throw new Error("Invalid email address.");
  }

  return true;
}

export async function getProfileData() {
  const profile = await getProfile();

  if (!profile) {
    throw new Error("Profile not found.");
  }

  return profile;
}

export async function updateProfileData(data) {
  validateProfile(data);

  const profile = {
    name: data.name.trim(),
    bio: data.bio?.trim() || null,
    profileImage: data.profileImage?.trim() || null,
    email: data.email?.trim() || null,
    githubUrl: data.githubUrl?.trim() || null,
    telegramUrl: data.telegramUrl?.trim() || null,
    websiteUrl: data.websiteUrl?.trim() || null,
    telegramCta:
      data.telegramCta?.trim() || "Contact me on Telegram",
  };

  const updatedProfile = await updateProfile(profile);

  if (!updatedProfile) {
    throw new Error("Profile could not be updated.");
  }

  return updatedProfile;
}