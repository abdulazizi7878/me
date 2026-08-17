import {
  getProfileData,
  updateProfileData,
} from "../../../services/profile.service";

export async function GET() {
  try {
    const profile = await getProfileData();

    return Response.json({
      success: true,
      data: profile,
    });
  } catch (error) {
    console.error("GET /api/profile:", error);

    return Response.json(
      {
        success: false,
        message: error.message || "Failed to load profile.",
      },
      { status: 500 }
    );
  }
}

export async function PUT(request) {
  try {
    const body = await request.json();

    const profile = await updateProfileData(body);

    return Response.json({
      success: true,
      message: "Profile updated successfully.",
      data: profile,
    });
  } catch (error) {
    console.error("PUT /api/profile:", error);

    return Response.json(
      {
        success: false,
        message: error.message || "Failed to update profile.",
      },
      { status: 400 }
    );
  }
}