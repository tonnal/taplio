"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { buttonVariants } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Users,
  Eye,
  ThumbsUp,
  MessageCircle,
  PenSquare,
  Calendar,
  TrendingUp,
  ArrowUpRight,
  ArrowDownRight,
} from "lucide-react";
import Link from "next/link";

// Demo data for now - will be replaced with tRPC calls
const stats = {
  followers: 12847,
  followerChange: 234,
  impressionsThisWeek: 45230,
  likesThisWeek: 1893,
  commentsThisWeek: 342,
  postsThisWeek: 4,
  engagementRate: 4.94,
};

const recentPosts = [
  { id: "1", content: "5 lessons I learned from failing my first startup...", impressions: 12500, likes: 450, status: "PUBLISHED" as const },
  { id: "2", content: "The hiring mistake most founders make (and how to avoid it)...", impressions: 8900, likes: 320, status: "PUBLISHED" as const },
  { id: "3", content: "Unpopular opinion: Remote work is not for everyone...", impressions: 15600, likes: 680, status: "PUBLISHED" as const },
];

function StatCard({
  title,
  value,
  change,
  icon: Icon,
  positive = true,
}: {
  title: string;
  value: string;
  change?: string;
  icon: React.ElementType;
  positive?: boolean;
}) {
  return (
    <Card>
      <CardContent className="p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-muted-foreground">{title}</p>
            <p className="text-2xl font-bold mt-1">{value}</p>
            {change && (
              <div className={`flex items-center gap-1 mt-1 text-sm ${positive ? "text-green-600" : "text-red-600"}`}>
                {positive ? <ArrowUpRight className="h-3 w-3" /> : <ArrowDownRight className="h-3 w-3" />}
                {change}
              </div>
            )}
          </div>
          <div className="rounded-lg bg-[#0A66C2]/10 p-3">
            <Icon className="h-5 w-5 text-[#0A66C2]" />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Dashboard</h1>
          <p className="text-muted-foreground">Welcome back! Here&apos;s your LinkedIn overview.</p>
        </div>
        <div className="flex gap-2">
          <Link href="/schedule" className={buttonVariants({ variant: "outline" })}>
            <Calendar className="mr-2 h-4 w-4" />
            Schedule from drafts
          </Link>
          <Link href="/create" className={buttonVariants()}>
            <PenSquare className="mr-2 h-4 w-4" />
            Write a post
          </Link>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Followers"
          value={stats.followers.toLocaleString()}
          change={`+${stats.followerChange} this week`}
          icon={Users}
        />
        <StatCard
          title="Impressions"
          value={stats.impressionsThisWeek.toLocaleString()}
          change="+12% vs last week"
          icon={Eye}
        />
        <StatCard
          title="Engagement Rate"
          value={`${stats.engagementRate}%`}
          change="+0.5% vs last week"
          icon={TrendingUp}
        />
        <StatCard
          title="Posts Published"
          value={stats.postsThisWeek.toString()}
          change="On track"
          icon={PenSquare}
        />
      </div>

      {/* Recent Posts */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Recent Post Performance</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {recentPosts.map((post) => (
              <div
                key={post.id}
                className="flex items-center justify-between rounded-lg border p-4"
              >
                <p className="flex-1 truncate text-sm">{post.content}</p>
                <div className="ml-4 flex items-center gap-6 text-sm text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <Eye className="h-4 w-4" />
                    {post.impressions.toLocaleString()}
                  </span>
                  <span className="flex items-center gap-1">
                    <ThumbsUp className="h-4 w-4" />
                    {post.likes.toLocaleString()}
                  </span>
                  <span className="inline-flex items-center rounded-full bg-green-100 px-2 py-1 text-xs font-medium text-green-700 dark:bg-green-900/30 dark:text-green-400">
                    Published
                  </span>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <Card className="cursor-pointer hover:shadow-md transition-shadow">
          <Link href="/create">
            <CardContent className="flex items-center gap-4 p-6">
              <div className="rounded-lg bg-blue-100 p-3 dark:bg-blue-900/30">
                <PenSquare className="h-5 w-5 text-[#0A66C2]" />
              </div>
              <div>
                <p className="font-medium">Write a Post</p>
                <p className="text-sm text-muted-foreground">Create with AI assistance</p>
              </div>
            </CardContent>
          </Link>
        </Card>
        <Card className="cursor-pointer hover:shadow-md transition-shadow">
          <Link href="/engage">
            <CardContent className="flex items-center gap-4 p-6">
              <div className="rounded-lg bg-purple-100 p-3 dark:bg-purple-900/30">
                <MessageCircle className="h-5 w-5 text-purple-600" />
              </div>
              <div>
                <p className="font-medium">Check Engagement</p>
                <p className="text-sm text-muted-foreground">Reply to comments & engage</p>
              </div>
            </CardContent>
          </Link>
        </Card>
        <Card className="cursor-pointer hover:shadow-md transition-shadow">
          <Link href="/analytics">
            <CardContent className="flex items-center gap-4 p-6">
              <div className="rounded-lg bg-green-100 p-3 dark:bg-green-900/30">
                <TrendingUp className="h-5 w-5 text-green-600" />
              </div>
              <div>
                <p className="font-medium">View Analytics</p>
                <p className="text-sm text-muted-foreground">Track your growth</p>
              </div>
            </CardContent>
          </Link>
        </Card>
      </div>
    </div>
  );
}
