import { createClient } from "@/lib/supabase/server";
import prisma from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function GET() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  // Return trending viral posts
  const viralPosts = await prisma.viralPost.findMany({
    orderBy: { likes: "desc" },
    take: 20,
  });

  return NextResponse.json({
    posts: viralPosts.map((p) => ({
      id: p.id,
      author: p.linkedinAuthorName,
      content: p.content.slice(0, 300),
      likes: p.likes,
      comments: p.comments,
      niche: p.niche,
    })),
  });
}
