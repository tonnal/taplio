import { createClient } from "@/lib/supabase/server";
import prisma from "@/lib/prisma";
import { NextResponse, NextRequest } from "next/server";

export async function GET(request: NextRequest) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const posts = await prisma.post.findMany({
    where: { userId: user.id, status: "PUBLISHED" },
    include: {
      analytics: { orderBy: { snapshotDate: "desc" }, take: 1 },
    },
    orderBy: { publishedAt: "desc" },
    take: 10,
  });

  return NextResponse.json({
    posts: posts.map((p) => ({
      id: p.id,
      content: p.content.slice(0, 200),
      publishedAt: p.publishedAt,
      impressions: p.analytics[0]?.impressions || 0,
      likes: p.analytics[0]?.likes || 0,
      comments: p.analytics[0]?.comments || 0,
    })),
  });
}
