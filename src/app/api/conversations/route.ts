import { auth } from "@/auth";
import { db } from "@/lib/db";
import { NextResponse } from "next/server";

// Helper to get or create user
async function getOrCreateUser(
  session: {
    user?: {
      id?: string;
      name?: string | null;
      email?: string | null;
      image?: string | null;
    };
  } | null,
) {
  if (!session?.user?.id) return null;

  // Try to find existing user by their GitHub ID (stored in session.user.id)
  let user = await db.user.findFirst({
    where: {
      OR: [{ id: session.user.id }, { email: session.user.email }],
    },
  });

  if (!user) {
    // Create new user
    user = await db.user.create({
      data: {
        id: session.user.id,
        name: session.user.name,
        email: session.user.email,
        image: session.user.image,
      },
    });
  }

  return user;
}

// GET /api/conversations - List all conversations for the current user
export async function GET() {
  const session = await auth();
  const user = await getOrCreateUser(session);

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const conversations = await db.conversation.findMany({
    where: { userId: user.id },
    orderBy: { updatedAt: "desc" },
    select: {
      id: true,
      title: true,
      modelId: true,
      createdAt: true,
      updatedAt: true,
    },
  });

  return NextResponse.json(conversations);
}

// POST /api/conversations - Create a new conversation
export async function POST(request: Request) {
  const session = await auth();
  const user = await getOrCreateUser(session);

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json();
  const { title, modelId } = body;

  const conversation = await db.conversation.create({
    data: {
      title: title || "New Chat",
      modelId,
      userId: user.id,
    },
  });

  return NextResponse.json(conversation);
}
