import {
  getAvailability,
  updateAvailability,
  getCurrentAvailability,
} from "../../../services/availability.service";

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);

    const current = searchParams.get("current");

    if (current === "true") {
      const availability = await getCurrentAvailability();

      return Response.json({
        success: true,
        data: availability,
      });
    }

    const availability = await getAvailability();

    return Response.json({
      success: true,
      data: availability,
    });
  } catch (error) {
    console.error("GET /api/availability:", error);

    return Response.json(
      {
        success: false,
        message: error.message || "Failed to load availability.",
      },
      { status: 500 }
    );
  }
}

export async function PUT(request) {
  try {
    const body = await request.json();

    const availability = await updateAvailability(body);

    return Response.json({
      success: true,
      message: "Availability updated successfully.",
      data: availability,
    });
  } catch (error) {
    console.error("PUT /api/availability:", error);

    return Response.json(
      {
        success: false,
        message: error.message || "Failed to update availability.",
      },
      { status: 400 }
    );
  }
}