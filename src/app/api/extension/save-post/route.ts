import { createClient } from "@/lib/supabase/server";
import prisma from "@/lib/prisma";
import { NextResponse, NextRequest } from "next/server";

export async function POST(request: NextRequest) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json();
  const { content, authorName, authorHeadline, likes, comments, collectionId } = body;

  if (!content || !authorName) {
    return NextResponse.json({ error: "content and authorName are required" }, { status: 400 });
  }

  // Create or find viral post
  const viralPost = await prisma.viralPost.create({
    data: {
      content,
      linkedinAuthorName: authorName,
      linkedinAuthorHeadline: authorHeadline || null,
      likes: likes || 0,
      comments: comments || 0,
    },
  });

  // Save for user
  const savedPost = await prisma.savedPost.upsert({
    where: {
      userId_viralPostId: { userId: user.id, viralPostId: viralPost.id },
    },
    create: {
      userId: user.id,
      viralPostId: viralPost.id,
      collectionId: collectionId || null,
    },
    update: {
      collectionId: collectionId || null,
    },
  });

  return NextResponse.json({ saved: true, id: savedPost.id });
}
