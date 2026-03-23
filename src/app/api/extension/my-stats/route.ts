import { createClient } from "@/lib/supabase/server";
import prisma from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function GET() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const [profileStats, recentPosts] = await Promise.all([
    prisma.profileAnalytics.findFirst({
      where: { userId: user.id },
      orderBy: { snapshotDate: "desc" },
    }),
    prisma.post.count({
      where: { userId: user.id, status: "PUBLISHED" },
    }),
  ]);

  return NextResponse.json({
    followers: profileStats?.followers || 0,
    connections: profileStats?.connections || 0,
    profileViews: profileStats?.profileViews || 0,
    publishedPosts: recentPosts,
  });
}
