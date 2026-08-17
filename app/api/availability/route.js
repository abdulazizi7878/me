import {
  getAvailability,
  updateAvailability,
  getCurrentAvailability,
} from "../../../services/availability.service";

import { requireAdmin } from "../../../lib/admin-auth";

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
    const isAdmin = await requireAdmin();

    if (!isAdmin) {
      return Response.json(
        {
          success: false,
          message: "Unauthorized",
        },
        { status: 401 }
      );
    }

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