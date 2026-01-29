import { auth } from "@/auth";
import { db } from "@/lib/db";
import { NextResponse } from "next/server";

// Helper to get user from session
async function getUserFromSession(session: { user?: { id?: string } } | null) {
  if (!session?.user?.id) return null;

  const user = await db.user.findFirst({
    where: { id: session.user.id },
  });

  return user;
}

// POST /api/conversations/[id]/messages - Add a message to conversation
export async function POST(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const session = await auth();
  const user = await getUserFromSession(session);

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id: conversationId } = await params;
  const body = await request.json();
  const { role, content, parts } = body;

  // Verify ownership
  const conversation = await db.conversation.findFirst({
    where: { id: conversationId, userId: user.id },
  });

  if (!conversation) {
    return NextResponse.json(
      { error: "Conversation not found" },
      { status: 404 },
    );
  }

  const message = await db.message.create({
    data: {
      conversationId,
      role,
      content: content || "",
      parts: JSON.stringify(parts || []),
    },
  });

  // Update conversation's updatedAt timestamp
  await db.conversation.update({
    where: { id: conversationId },
    data: { updatedAt: new Date() },
  });

  return NextResponse.json(message);
}
