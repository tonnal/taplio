"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Users,
  Eye,
  ThumbsUp,
  MessageCircle,
  TrendingUp,
  ArrowUpRight,
  Download,
} from "lucide-react";

// Demo chart data
const dailyData = Array.from({ length: 30 }, (_, i) => ({
  date: new Date(Date.now() - (29 - i) * 86400000).toLocaleDateString("en-US", { month: "short", day: "numeric" }),
  impressions: Math.floor(Math.random() * 5000) + 2000,
  likes: Math.floor(Math.random() * 200) + 50,
  comments: Math.floor(Math.random() * 50) + 10,
  followers: 12500 + i * Math.floor(Math.random() * 15) + 5,
}));

const topPosts = [
  { id: "1", content: "5 lessons from failing my first startup...", publishedAt: "2026-03-20", type: "TEXT", impressions: 45230, likes: 1893, comments: 342, reposts: 234, engagementRate: 5.44 },
  { id: "2", content: "The hiring mistake most founders make...", publishedAt: "2026-03-18", type: "CAROUSEL", impressions: 38100, likes: 1560, comments: 289, reposts: 198, engagementRate: 5.37 },
  { id: "3", content: "Unpopular opinion: Remote work is not...", publishedAt: "2026-03-15", type: "TEXT", impressions: 31200, likes: 1240, comments: 456, reposts: 167, engagementRate: 5.97 },
  { id: "4", content: "I spent 10,000 hours studying AI tools...", publishedAt: "2026-03-12", type: "TEXT", impressions: 28900, likes: 980, comments: 234, reposts: 345, engagementRate: 5.39 },
  { id: "5", content: "Why I quit my $200k job to start...", publishedAt: "2026-03-10", type: "IMAGE", impressions: 25600, likes: 890, comments: 178, reposts: 123, engagementRate: 4.65 },
];

export default function AnalyticsPage() {
  const [period, setPeriod] = useState("30d");
  const maxImpression = Math.max(...dailyData.map((d) => d.impressions));

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Analytics</h1>
          <p className="text-muted-foreground">Track your LinkedIn growth and performance</p>
        </div>
        <div className="flex gap-2">
          <Select value={period} onValueChange={(v) => v && setPeriod(v)}>
            <SelectTrigger className="w-[120px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="7d">Last 7 days</SelectItem>
              <SelectItem value="30d">Last 30 days</SelectItem>
              <SelectItem value="90d">Last 90 days</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline">
            <Download className="mr-2 h-4 w-4" />
            Export
          </Button>
        </div>
      </div>

      {/* Overview Stats */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: "Followers", value: "12,847", change: "+234", icon: Users },
          { label: "Impressions", value: "145.2K", change: "+12%", icon: Eye },
          { label: "Engagement Rate", value: "5.2%", change: "+0.5%", icon: TrendingUp },
          { label: "Total Likes", value: "6,563", change: "+843", icon: ThumbsUp },
        ].map((stat) => (
          <Card key={stat.label}>
            <CardContent className="p-5">
              <div className="flex items-center justify-between">
                <p className="text-sm text-muted-foreground">{stat.label}</p>
                <stat.icon className="h-4 w-4 text-muted-foreground" />
              </div>
              <p className="mt-1 text-2xl font-bold">{stat.value}</p>
              <div className="mt-1 flex items-center gap-1 text-sm text-green-600">
                <ArrowUpRight className="h-3 w-3" />
                {stat.change}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Tabs defaultValue="impressions">
        <TabsList>
          <TabsTrigger value="impressions">Impressions</TabsTrigger>
          <TabsTrigger value="followers">Followers</TabsTrigger>
          <TabsTrigger value="engagement">Engagement</TabsTrigger>
        </TabsList>

        <TabsContent value="impressions" className="mt-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-sm">Daily Impressions</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-end gap-1 h-[200px]">
                {dailyData.map((d, i) => (
                  <div key={i} className="flex-1 flex flex-col items-center gap-1">
                    <div
                      className="w-full bg-[#0A66C2]/80 rounded-t hover:bg-[#0A66C2] transition-colors cursor-pointer"
                      style={{ height: `${(d.impressions / maxImpression) * 180}px` }}
                      title={`${d.date}: ${d.impressions.toLocaleString()} impressions`}
                    />
                  </div>
                ))}
              </div>
              <div className="flex justify-between mt-2 text-xs text-muted-foreground">
                <span>{dailyData[0].date}</span>
                <span>{dailyData[dailyData.length - 1].date}</span>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="followers" className="mt-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-sm">Follower Growth</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-end gap-1 h-[200px]">
                {dailyData.map((d, i) => {
                  const minF = Math.min(...dailyData.map((x) => x.followers));
                  const maxF = Math.max(...dailyData.map((x) => x.followers));
                  const range = maxF - minF || 1;
                  return (
                    <div key={i} className="flex-1 flex flex-col items-center">
                      <div
                        className="w-full bg-green-500/80 rounded-t hover:bg-green-500 transition-colors cursor-pointer"
                        style={{ height: `${((d.followers - minF) / range) * 180 + 10}px` }}
                        title={`${d.date}: ${d.followers.toLocaleString()} followers`}
                      />
                    </div>
                  );
                })}
              </div>
              <div className="flex justify-between mt-2 text-xs text-muted-foreground">
                <span>{dailyData[0].date}</span>
                <span>{dailyData[dailyData.length - 1].date}</span>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="engagement" className="mt-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-sm">Engagement (Likes + Comments)</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-end gap-1 h-[200px]">
                {dailyData.map((d, i) => {
                  const total = d.likes + d.comments;
                  const maxE = Math.max(...dailyData.map((x) => x.likes + x.comments));
                  return (
                    <div key={i} className="flex-1 flex flex-col items-center">
                      <div
                        className="w-full bg-purple-500/80 rounded-t hover:bg-purple-500 transition-colors cursor-pointer"
                        style={{ height: `${(total / maxE) * 180}px` }}
                        title={`${d.date}: ${d.likes} likes, ${d.comments} comments`}
                      />
                    </div>
                  );
                })}
              </div>
              <div className="flex justify-between mt-2 text-xs text-muted-foreground">
                <span>{dailyData[0].date}</span>
                <span>{dailyData[dailyData.length - 1].date}</span>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Top Posts Table */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Top Performing Posts</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b text-left text-muted-foreground">
                  <th className="pb-3 font-medium">Post</th>
                  <th className="pb-3 font-medium">Type</th>
                  <th className="pb-3 font-medium text-right">Impressions</th>
                  <th className="pb-3 font-medium text-right">Likes</th>
                  <th className="pb-3 font-medium text-right">Comments</th>
                  <th className="pb-3 font-medium text-right">Eng. Rate</th>
                </tr>
              </thead>
              <tbody>
                {topPosts.map((post) => (
                  <tr key={post.id} className="border-b last:border-0 hover:bg-accent/50">
                    <td className="py-3 max-w-[300px] truncate">{post.content}</td>
                    <td className="py-3">
                      <Badge variant="outline" className="text-xs">{post.type}</Badge>
                    </td>
                    <td className="py-3 text-right">{post.impressions.toLocaleString()}</td>
                    <td className="py-3 text-right">{post.likes.toLocaleString()}</td>
                    <td className="py-3 text-right">{post.comments.toLocaleString()}</td>
                    <td className="py-3 text-right font-medium">{post.engagementRate}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
