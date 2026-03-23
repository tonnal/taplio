"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  MessageCircle,
  Send,
  Sparkles,
  RefreshCw,
  Heart,
  Reply,
  Eye,
} from "lucide-react";
import { toast } from "sonner";

const demoFeedPosts = [
  {
    id: "1",
    author: "Jane Smith",
    headline: "CEO @ GrowthCo",
    content: "Just launched our new product after 6 months of development. The response has been incredible — 500 signups in the first hour! Here's what we learned about product launches...",
    likes: 234,
    comments: 45,
    timeAgo: "2h",
  },
  {
    id: "2",
    author: "Mike Johnson",
    headline: "VP Sales @ Enterprise Inc",
    content: "The #1 sales strategy that nobody talks about: Actually caring about your prospects. Not as a tactic. As a genuine practice. The results speak for themselves.",
    likes: 567,
    comments: 89,
    timeAgo: "4h",
  },
  {
    id: "3",
    author: "Lisa Park",
    headline: "Product Manager | Writer",
    content: "Hot take: Most roadmaps are fiction. Instead of planning 12 months ahead, try planning 12 weeks. Ship faster, learn faster, win faster.",
    likes: 890,
    comments: 123,
    timeAgo: "6h",
  },
];

const myPostComments = [
  {
    id: "c1",
    authorName: "Alex Turner",
    authorHeadline: "Developer",
    content: "This is exactly what I needed to hear today. Thank you for sharing!",
    postSnippet: "5 lessons from failing my first startup...",
    timeAgo: "1h",
  },
  {
    id: "c2",
    authorName: "Rachel Kim",
    authorHeadline: "Marketing Director",
    content: "Point #3 resonates so much. I've been through the same experience.",
    postSnippet: "5 lessons from failing my first startup...",
    timeAgo: "3h",
  },
  {
    id: "c3",
    authorName: "Tom Davis",
    authorHeadline: "Startup Founder",
    content: "Can you share more about how you dealt with the financial stress during that time?",
    postSnippet: "5 lessons from failing my first startup...",
    timeAgo: "5h",
  },
];

export default function EngagePage() {
  const [commentDrafts, setCommentDrafts] = useState<Record<string, string>>({});
  const [generating, setGenerating] = useState<string | null>(null);
  const [replyDrafts, setReplyDrafts] = useState<Record<string, string>>({});

  const handleGenerateComment = (postId: string, postContent: string) => {
    setGenerating(postId);
    setTimeout(() => {
      setCommentDrafts((prev) => ({
        ...prev,
        [postId]: "Great insight! I've found that the key to success is consistency and genuine engagement. Your approach of focusing on fundamentals resonates with my own experience building products.",
      }));
      setGenerating(null);
    }, 1000);
  };

  const handleGenerateReply = (commentId: string) => {
    setGenerating(commentId);
    setTimeout(() => {
      setReplyDrafts((prev) => ({
        ...prev,
        [commentId]: "Thank you for sharing your perspective! I'd love to connect and discuss this further.",
      }));
      setGenerating(null);
    }, 1000);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Engage</h1>
        <p className="text-muted-foreground">Comment on posts and manage replies with AI assistance</p>
      </div>

      <Tabs defaultValue="feed">
        <TabsList>
          <TabsTrigger value="feed">
            <Eye className="mr-2 h-4 w-4" />
            Comment Feed
          </TabsTrigger>
          <TabsTrigger value="replies">
            <Reply className="mr-2 h-4 w-4" />
            Reply Manager
          </TabsTrigger>
        </TabsList>

        {/* Comment Feed */}
        <TabsContent value="feed" className="mt-4 space-y-4">
          {demoFeedPosts.map((post) => (
            <Card key={post.id}>
              <CardContent className="p-5">
                <div className="flex items-center gap-3 mb-3">
                  <div className="h-10 w-10 rounded-full bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center text-white font-bold text-sm">
                    {post.author[0]}
                  </div>
                  <div>
                    <p className="font-semibold text-sm">{post.author}</p>
                    <p className="text-xs text-muted-foreground">{post.headline} · {post.timeAgo}</p>
                  </div>
                </div>

                <p className="text-sm whitespace-pre-wrap">{post.content}</p>

                <div className="mt-3 flex items-center gap-4 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <Heart className="h-3 w-3" />
                    {post.likes}
                  </span>
                  <span className="flex items-center gap-1">
                    <MessageCircle className="h-3 w-3" />
                    {post.comments}
                  </span>
                </div>

                <div className="mt-4 space-y-2">
                  <div className="flex gap-2">
                    <Textarea
                      placeholder="Write a comment..."
                      value={commentDrafts[post.id] || ""}
                      onChange={(e) =>
                        setCommentDrafts((prev) => ({ ...prev, [post.id]: e.target.value }))
                      }
                      className="min-h-[60px] text-sm"
                    />
                  </div>
                  <div className="flex gap-2">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleGenerateComment(post.id, post.content)}
                      disabled={generating === post.id}
                    >
                      {generating === post.id ? (
                        <RefreshCw className="mr-1 h-3 w-3 animate-spin" />
                      ) : (
                        <Sparkles className="mr-1 h-3 w-3" />
                      )}
                      AI Comment
                    </Button>
                    <Button
                      size="sm"
                      className="bg-[#0A66C2] hover:bg-[#004182]"
                      disabled={!commentDrafts[post.id]?.trim()}
                      onClick={() => {
                        toast.success("Comment sent!");
                        setCommentDrafts((prev) => ({ ...prev, [post.id]: "" }));
                      }}
                    >
                      <Send className="mr-1 h-3 w-3" />
                      Send
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </TabsContent>

        {/* Reply Manager */}
        <TabsContent value="replies" className="mt-4 space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-sm">Comments on Your Posts</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {myPostComments.map((comment) => (
                <div key={comment.id} className="rounded-lg border p-4">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="h-8 w-8 rounded-full bg-gradient-to-br from-green-400 to-blue-500 flex items-center justify-center text-white text-xs font-bold">
                      {comment.authorName[0]}
                    </div>
                    <div>
                      <p className="font-medium text-sm">{comment.authorName}</p>
                      <p className="text-xs text-muted-foreground">{comment.authorHeadline} · {comment.timeAgo}</p>
                    </div>
                  </div>
                  <p className="text-xs text-muted-foreground mb-1">
                    On: &quot;{comment.postSnippet}&quot;
                  </p>
                  <p className="text-sm">{comment.content}</p>

                  <div className="mt-3 space-y-2">
                    <Textarea
                      placeholder="Write a reply..."
                      value={replyDrafts[comment.id] || ""}
                      onChange={(e) =>
                        setReplyDrafts((prev) => ({ ...prev, [comment.id]: e.target.value }))
                      }
                      className="min-h-[50px] text-sm"
                    />
                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleGenerateReply(comment.id)}
                        disabled={generating === comment.id}
                      >
                        {generating === comment.id ? (
                          <RefreshCw className="mr-1 h-3 w-3 animate-spin" />
                        ) : (
                          <Sparkles className="mr-1 h-3 w-3" />
                        )}
                        AI Reply
                      </Button>
                      <Button
                        size="sm"
                        className="bg-[#0A66C2] hover:bg-[#004182]"
                        disabled={!replyDrafts[comment.id]?.trim()}
                        onClick={() => {
                          toast.success("Reply sent!");
                          setReplyDrafts((prev) => ({ ...prev, [comment.id]: "" }));
                        }}
                      >
                        <Send className="mr-1 h-3 w-3" />
                        Reply
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
