// app/api/messages/route.js

import {
  createVisitorMessage,
  getVisitorMessages,
} from "../../../repositories/message.repository";

import { requireAdmin } from "../../../lib/admin-auth";
import { messageRateLimit } from "../../../lib/rate-limit";

export async function POST(request) {
  try {
    const ip =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      request.headers.get("x-real-ip") ||
      "unknown";

    const rateLimit = await messageRateLimit.limit(
      `visitor-message:${ip}`
    );

    if (!rateLimit.success) {
      return Response.json(
        {
          success: false,
          message: "Too many messages. Please try again later.",
        },
        {
          status: 429,
          headers: {
            "Retry-After": String(
              Math.ceil((rateLimit.reset - Date.now()) / 1000)
            ),
          },
        }
      );
    }

    const body = await request.json();

    const { name, message } = body;

    if (!name || !message) {
      return Response.json(
        {
          success: false,
          message: "Name and message are required.",
        },
        { status: 400 }
      );
    }

    const result = await createVisitorMessage({
      name,
      message,
    });

    return Response.json(
      {
        success: true,
        message: "Message submitted successfully.",
        data: result,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("POST /api/messages:", error);

    return Response.json(
      {
        success: false,
        message: "Failed to submit message.",
      },
      { status: 500 }
    );
  }
}

export async function GET() {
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

    const messages = await getVisitorMessages();

    return Response.json({
      success: true,
      data: messages,
    });
  } catch (error) {
    console.error("GET /api/messages:", error);

    return Response.json(
      {
        success: false,
        message: "Failed to load messages.",
      },
      { status: 500 }
    );
  }
}