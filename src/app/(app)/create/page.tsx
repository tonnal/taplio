"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Sparkles,
  Send,
  Clock,
  Image as ImageIcon,
  BarChart3,
  FileText,
  Hash,
  MessageCircle,
  Wand2,
  RefreshCw,
  Lightbulb,
  Copy,
  Check,
} from "lucide-react";
import { toast } from "sonner";

const LINKEDIN_CHAR_LIMIT = 3000;

export default function CreatePage() {
  const [content, setContent] = useState("");
  const [firstComment, setFirstComment] = useState("");
  const [postType, setPostType] = useState("TEXT");
  const [aiTopic, setAiTopic] = useState("");
  const [aiTone, setAiTone] = useState("professional");
  const [aiFormat, setAiFormat] = useState("story");
  const [aiLength, setAiLength] = useState("medium");
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedHooks, setGeneratedHooks] = useState<string[]>([]);
  const [showAiPanel, setShowAiPanel] = useState(false);
  const [copiedHook, setCopiedHook] = useState<number | null>(null);

  const charCount = content.length;
  const isOverLimit = charCount > LINKEDIN_CHAR_LIMIT;

  const handleGeneratePost = async () => {
    if (!aiTopic.trim()) {
      toast.error("Please enter a topic or idea");
      return;
    }
    setIsGenerating(true);
    // Simulated AI generation - will connect to tRPC
    setTimeout(() => {
      setContent(`🔑 ${aiTopic}\n\nHere's what most people get wrong about this...\n\nAfter spending 5 years in the industry, I've learned that:\n\n1. The fundamentals matter more than trends\n2. Consistency beats perfection every time\n3. Your network is your net worth\n4. Learning never stops\n5. Failures are just lessons in disguise\n\nThe best time to start was yesterday.\nThe second best time is now.\n\nWhat's your experience with ${aiTopic.toLowerCase()}?\n\n#LinkedIn #Growth #${aiTopic.replace(/\s+/g, "")}`);
      setIsGenerating(false);
      toast.success("Post generated!");
    }, 1500);
  };

  const handleGenerateHooks = async () => {
    if (!content.trim() && !aiTopic.trim()) {
      toast.error("Please enter content or a topic first");
      return;
    }
    setIsGenerating(true);
    setTimeout(() => {
      setGeneratedHooks([
        `I made $0 in my first year. Here's what changed everything.`,
        `Stop scrolling. This will change how you think about ${aiTopic || "your career"}.`,
        `Everyone told me I was crazy. They were right — and that's why it worked.`,
        `Unpopular opinion: ${aiTopic || "The conventional wisdom"} is completely wrong.`,
        `I spent 1,000 hours studying ${aiTopic || "this topic"}. Here are my top 5 takeaways:`,
        `The #1 mistake I see people make with ${aiTopic || "their LinkedIn presence"}:`,
        `This simple framework changed my entire approach to ${aiTopic || "growth"}:`,
        `Delete this from your vocabulary if you want to succeed:`,
      ]);
      setIsGenerating(false);
    }, 1000);
  };

  const handleImproveDraft = async () => {
    if (!content.trim()) {
      toast.error("Please write a draft first");
      return;
    }
    setIsGenerating(true);
    setTimeout(() => {
      setContent((prev) => `🎯 ${prev.split("\n")[0]?.replace(/^[^\w]*/, "") || prev}\n\n(This caught your attention, right?)\n\n${prev}\n\n↳ Save this for later\n♻️ Repost to help others\n\nWhat do you think? Drop a comment below 👇`);
      setIsGenerating(false);
      toast.success("Draft improved!");
    }, 1500);
  };

  const copyHook = (index: number, hook: string) => {
    navigator.clipboard.writeText(hook);
    setCopiedHook(index);
    setTimeout(() => setCopiedHook(null), 2000);
  };

  const useHook = (hook: string) => {
    setContent(hook + "\n\n" + content);
    toast.success("Hook added to your post!");
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Create Post</h1>
          <p className="text-muted-foreground">Write and schedule your LinkedIn content</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => setShowAiPanel(!showAiPanel)}>
            <Sparkles className="mr-2 h-4 w-4" />
            AI Tools
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Main Editor */}
        <div className="lg:col-span-2 space-y-4">
          <Card>
            <CardContent className="p-6">
              {/* Post Type Selector */}
              <div className="mb-4 flex gap-2">
                {[
                  { type: "TEXT", icon: FileText, label: "Text" },
                  { type: "IMAGE", icon: ImageIcon, label: "Image" },
                  { type: "CAROUSEL", icon: FileText, label: "Carousel" },
                  { type: "POLL", icon: BarChart3, label: "Poll" },
                ].map(({ type, icon: Icon, label }) => (
                  <Button
                    key={type}
                    variant={postType === type ? "default" : "outline"}
                    size="sm"
                    onClick={() => setPostType(type)}
                    className={postType === type ? "bg-[#0A66C2] hover:bg-[#004182]" : ""}
                  >
                    <Icon className="mr-1 h-4 w-4" />
                    {label}
                  </Button>
                ))}
              </div>

              {/* Content Editor */}
              <Textarea
                placeholder="What do you want to share with your network?"
                value={content}
                onChange={(e) => setContent(e.target.value)}
                className="min-h-[300px] resize-none text-base"
              />

              {/* Character counter */}
              <div className="mt-2 flex items-center justify-between">
                <div className="flex gap-2">
                  <Button variant="ghost" size="sm">
                    <Hash className="h-4 w-4" />
                  </Button>
                  <Button variant="ghost" size="sm">
                    <ImageIcon className="h-4 w-4" />
                  </Button>
                </div>
                <span className={`text-sm ${isOverLimit ? "text-red-500 font-medium" : "text-muted-foreground"}`}>
                  {charCount} / {LINKEDIN_CHAR_LIMIT}
                </span>
              </div>

              <Separator className="my-4" />

              {/* First Comment */}
              <div>
                <Label className="text-sm text-muted-foreground flex items-center gap-2">
                  <MessageCircle className="h-4 w-4" />
                  First Comment (posted automatically after publishing)
                </Label>
                <Textarea
                  placeholder="Add a first comment to boost engagement..."
                  value={firstComment}
                  onChange={(e) => setFirstComment(e.target.value)}
                  className="mt-2 min-h-[80px]"
                />
              </div>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <div className="flex gap-2">
            <Button variant="outline" className="flex-1" onClick={() => toast.success("Draft saved!")}>
              Save as Draft
            </Button>
            <Dialog>
              <DialogTrigger>
                <Button variant="outline" className="flex-1">
                  <Clock className="mr-2 h-4 w-4" />
                  Schedule
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Schedule Post</DialogTitle>
                </DialogHeader>
                <div className="space-y-4 py-4">
                  <div className="space-y-2">
                    <Label>Date & Time</Label>
                    <Input type="datetime-local" />
                  </div>
                  <Button className="w-full bg-[#0A66C2] hover:bg-[#004182]">
                    <Clock className="mr-2 h-4 w-4" />
                    Schedule Post
                  </Button>
                </div>
              </DialogContent>
            </Dialog>
            <Button className="flex-1 bg-[#0A66C2] hover:bg-[#004182]">
              <Send className="mr-2 h-4 w-4" />
              Publish Now
            </Button>
          </div>
        </div>

        {/* Right Panel: Preview + AI */}
        <div className="space-y-4">
          {/* LinkedIn Preview */}
          <Card>
            <CardHeader>
              <CardTitle className="text-sm">LinkedIn Preview</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="rounded-lg border bg-white p-4 dark:bg-gray-900">
                <div className="flex items-center gap-3">
                  <div className="h-12 w-12 rounded-full bg-gray-200 dark:bg-gray-700" />
                  <div>
                    <p className="font-semibold text-sm">Your Name</p>
                    <p className="text-xs text-gray-500">Your headline</p>
                    <p className="text-xs text-gray-400">Just now</p>
                  </div>
                </div>
                <div className="mt-3 text-sm whitespace-pre-wrap">
                  {content ? (
                    <>
                      {content.length > 210 ? (
                        <>
                          {content.slice(0, 210)}...
                          <span className="text-[#0A66C2] cursor-pointer"> see more</span>
                        </>
                      ) : (
                        content
                      )}
                    </>
                  ) : (
                    <p className="text-gray-400 italic">Your post preview will appear here...</p>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* AI Tools Panel */}
          <Card>
            <CardHeader>
              <CardTitle className="text-sm flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-[#0A66C2]" />
                AI Writing Tools
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <Tabs defaultValue="generate">
                <TabsList className="w-full">
                  <TabsTrigger value="generate" className="flex-1 text-xs">Generate</TabsTrigger>
                  <TabsTrigger value="hooks" className="flex-1 text-xs">Hooks</TabsTrigger>
                  <TabsTrigger value="improve" className="flex-1 text-xs">Improve</TabsTrigger>
                </TabsList>

                <TabsContent value="generate" className="space-y-3 mt-3">
                  <Input
                    placeholder="Enter a topic or idea..."
                    value={aiTopic}
                    onChange={(e) => setAiTopic(e.target.value)}
                  />
                  <Select value={aiTone} onValueChange={(v) => v && setAiTone(v)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Tone" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="professional">Professional</SelectItem>
                      <SelectItem value="casual">Casual</SelectItem>
                      <SelectItem value="storytelling">Storytelling</SelectItem>
                      <SelectItem value="controversial">Controversial</SelectItem>
                    </SelectContent>
                  </Select>
                  <Select value={aiFormat} onValueChange={(v) => v && setAiFormat(v)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Format" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="list">List</SelectItem>
                      <SelectItem value="story">Story</SelectItem>
                      <SelectItem value="how-to">How-to</SelectItem>
                      <SelectItem value="opinion">Opinion</SelectItem>
                      <SelectItem value="case-study">Case Study</SelectItem>
                    </SelectContent>
                  </Select>
                  <Button
                    onClick={handleGeneratePost}
                    disabled={isGenerating}
                    className="w-full bg-[#0A66C2] hover:bg-[#004182]"
                  >
                    {isGenerating ? (
                      <RefreshCw className="mr-2 h-4 w-4 animate-spin" />
                    ) : (
                      <Wand2 className="mr-2 h-4 w-4" />
                    )}
                    {isGenerating ? "Generating..." : "Generate Post"}
                  </Button>
                </TabsContent>

                <TabsContent value="hooks" className="space-y-3 mt-3">
                  <p className="text-xs text-muted-foreground">
                    Generate compelling hook variations for your post.
                  </p>
                  <Button
                    onClick={handleGenerateHooks}
                    disabled={isGenerating}
                    className="w-full"
                    variant="outline"
                  >
                    {isGenerating ? (
                      <RefreshCw className="mr-2 h-4 w-4 animate-spin" />
                    ) : (
                      <Lightbulb className="mr-2 h-4 w-4" />
                    )}
                    Generate Hooks
                  </Button>
                  {generatedHooks.length > 0 && (
                    <div className="space-y-2 max-h-[300px] overflow-y-auto">
                      {generatedHooks.map((hook, i) => (
                        <div
                          key={i}
                          className="rounded-lg border p-3 text-sm hover:bg-accent cursor-pointer group"
                        >
                          <p>{hook}</p>
                          <div className="flex gap-2 mt-2 opacity-0 group-hover:opacity-100 transition-opacity">
                            <Button size="sm" variant="ghost" onClick={() => copyHook(i, hook)}>
                              {copiedHook === i ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
                            </Button>
                            <Button size="sm" variant="ghost" onClick={() => useHook(hook)}>
                              Use this
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </TabsContent>

                <TabsContent value="improve" className="space-y-3 mt-3">
                  <p className="text-xs text-muted-foreground">
                    AI will enhance your draft with better hooks, formatting, and CTAs.
                  </p>
                  <Button
                    onClick={handleImproveDraft}
                    disabled={isGenerating || !content.trim()}
                    className="w-full"
                    variant="outline"
                  >
                    {isGenerating ? (
                      <RefreshCw className="mr-2 h-4 w-4 animate-spin" />
                    ) : (
                      <Wand2 className="mr-2 h-4 w-4" />
                    )}
                    Improve My Draft
                  </Button>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
