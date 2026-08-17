// app/api/messages/route.js

import {
  createVisitorMessage,
  getVisitorMessages,
} from "../../../repositories/message.repository";

export async function POST(request) {
  try {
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