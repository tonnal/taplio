"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button, buttonVariants } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Calendar as CalendarIcon,
  List,
  Columns,
  Plus,
  GripVertical,
  Clock,
} from "lucide-react";
import Link from "next/link";

const demoScheduledPosts = [
  { id: "1", content: "5 frameworks for better LinkedIn posts...", scheduledAt: "2026-03-25T09:00:00", status: "SCHEDULED" as const },
  { id: "2", content: "Why most people fail at content creation...", scheduledAt: "2026-03-26T10:00:00", status: "SCHEDULED" as const },
  { id: "3", content: "The power of storytelling in business...", scheduledAt: "2026-03-27T09:00:00", status: "DRAFT" as const },
  { id: "4", content: "Lessons from building a $1M business...", scheduledAt: "2026-03-28T11:00:00", status: "SCHEDULED" as const },
];

const kanbanColumns = {
  IDEAS: { label: "Ideas", color: "bg-gray-100 dark:bg-gray-800" },
  DRAFTS: { label: "Drafts", color: "bg-yellow-50 dark:bg-yellow-900/20" },
  IN_REVIEW: { label: "In Review", color: "bg-purple-50 dark:bg-purple-900/20" },
  SCHEDULED: { label: "Scheduled", color: "bg-blue-50 dark:bg-blue-900/20" },
  PUBLISHED: { label: "Published", color: "bg-green-50 dark:bg-green-900/20" },
};

const demoKanban = {
  IDEAS: [
    { id: "k1", content: "AI tools comparison post", tags: ["AI", "Tools"] },
    { id: "k2", content: "Remote work productivity tips", tags: ["Productivity"] },
  ],
  DRAFTS: [
    { id: "k3", content: "My journey from engineer to founder...", tags: ["Story"] },
  ],
  IN_REVIEW: [
    { id: "k4", content: "5 mistakes I made hiring my first team", tags: ["Hiring"] },
  ],
  SCHEDULED: [
    { id: "k5", content: "Why networking events are overrated", tags: ["Opinion"] },
  ],
  PUBLISHED: [
    { id: "k6", content: "The best investment I ever made was...", tags: ["Growth"] },
    { id: "k7", content: "Stop doing these 3 things on LinkedIn", tags: ["Tips"] },
  ],
};

const statusColors = {
  DRAFT: "bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300",
  SCHEDULED: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400",
  PUBLISHED: "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400",
  FAILED: "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400",
};

export default function SchedulePage() {
  const [activeTab, setActiveTab] = useState("calendar");

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Schedule</h1>
          <p className="text-muted-foreground">Plan and manage your content calendar</p>
        </div>
        <Link href="/create" className={buttonVariants({ className: "bg-[#0A66C2] hover:bg-[#004182]" })}>
          <Plus className="mr-2 h-4 w-4" />
          New Post
        </Link>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList>
          <TabsTrigger value="calendar">
            <CalendarIcon className="mr-2 h-4 w-4" />
            Calendar
          </TabsTrigger>
          <TabsTrigger value="queue">
            <List className="mr-2 h-4 w-4" />
            Queue
          </TabsTrigger>
          <TabsTrigger value="kanban">
            <Columns className="mr-2 h-4 w-4" />
            Kanban
          </TabsTrigger>
        </TabsList>

        {/* Calendar View */}
        <TabsContent value="calendar" className="mt-4">
          <Card>
            <CardContent className="p-6">
              <div className="grid grid-cols-7 gap-px bg-border rounded-lg overflow-hidden">
                {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((day) => (
                  <div key={day} className="bg-card p-3 text-center text-sm font-medium text-muted-foreground">
                    {day}
                  </div>
                ))}
                {Array.from({ length: 35 }, (_, i) => {
                  const dayNum = i - 1;
                  const date = dayNum >= 0 && dayNum < 31 ? dayNum + 1 : null;
                  const hasPost = date && [25, 26, 27, 28].includes(date);
                  const isToday = date === 24;
                  return (
                    <div
                      key={i}
                      className={`bg-card p-2 min-h-[100px] ${isToday ? "bg-[#0A66C2]/5" : ""} hover:bg-accent/50 cursor-pointer transition-colors`}
                    >
                      {date && (
                        <>
                          <span className={`text-sm ${isToday ? "font-bold text-[#0A66C2]" : "text-muted-foreground"}`}>
                            {date}
                          </span>
                          {hasPost && (
                            <div className="mt-1 space-y-1">
                              <div className="rounded bg-[#0A66C2]/10 p-1 text-xs text-[#0A66C2] truncate">
                                9:00 AM - Post
                              </div>
                            </div>
                          )}
                        </>
                      )}
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Queue View */}
        <TabsContent value="queue" className="mt-4">
          <div className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-sm">Your Publishing Queue</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {demoScheduledPosts.map((post) => (
                    <div
                      key={post.id}
                      className="flex items-center gap-3 rounded-lg border p-4 hover:bg-accent/50 transition-colors"
                    >
                      <GripVertical className="h-5 w-5 text-muted-foreground cursor-grab" />
                      <div className="flex-1">
                        <p className="text-sm font-medium truncate">{post.content}</p>
                        <div className="mt-1 flex items-center gap-2 text-xs text-muted-foreground">
                          <Clock className="h-3 w-3" />
                          {new Date(post.scheduledAt).toLocaleDateString("en-US", {
                            weekday: "short",
                            month: "short",
                            day: "numeric",
                            hour: "numeric",
                            minute: "2-digit",
                          })}
                        </div>
                      </div>
                      <Badge className={statusColors[post.status]} variant="secondary">
                        {post.status}
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Kanban View */}
        <TabsContent value="kanban" className="mt-4">
          <div className="flex gap-4 overflow-x-auto pb-4">
            {Object.entries(kanbanColumns).map(([key, col]) => (
              <div key={key} className="flex-shrink-0 w-72">
                <div className={`rounded-lg ${col.color} p-3`}>
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-sm font-semibold">{col.label}</h3>
                    <Badge variant="secondary" className="text-xs">
                      {demoKanban[key as keyof typeof demoKanban]?.length || 0}
                    </Badge>
                  </div>
                  <div className="space-y-2">
                    {demoKanban[key as keyof typeof demoKanban]?.map((post) => (
                      <Card key={post.id} className="cursor-pointer hover:shadow-md transition-shadow">
                        <CardContent className="p-3">
                          <p className="text-sm">{post.content}</p>
                          <div className="mt-2 flex gap-1">
                            {post.tags.map((tag) => (
                              <Badge key={tag} variant="outline" className="text-xs">
                                {tag}
                              </Badge>
                            ))}
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                    <Button variant="ghost" size="sm" className="w-full text-muted-foreground">
                      <Plus className="mr-1 h-3 w-3" />
                      Add
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
