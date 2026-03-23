"use client";

import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button, buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Search,
  Heart,
  MessageCircle,
  Repeat2,
  Eye,
  Bookmark,
  RefreshCw,
  Sparkles,
  ExternalLink,
} from "lucide-react";
import { toast } from "sonner";

const demoViralPosts = [
  {
    id: "1",
    author: "Sarah Johnson",
    headline: "VP Marketing @ TechCorp",
    avatar: "",
    content: "I got rejected from 47 jobs in 2020.\n\nToday, I lead a marketing team of 30.\n\nHere's what nobody tells you about rejection:\n\n1. Every 'no' refines your pitch\n2. Rejection builds resilience\n3. The right 'yes' is worth 100 'no's\n4. Your worst moments become your best stories\n5. Persistence is the ultimate superpower\n\nDon't let rejection define you.\nLet it refine you.\n\n♻️ Repost if you agree",
    likes: 15420,
    comments: 892,
    reposts: 3210,
    impressions: 245000,
    niche: "Career",
    hookType: "Personal Story",
    format: "List",
  },
  {
    id: "2",
    author: "Alex Chen",
    headline: "Founder & CEO @ StartupXYZ",
    avatar: "",
    content: "Stop building features.\nStart solving problems.\n\nThe best product strategy I've ever seen:\n\n→ Talk to 100 customers\n→ Find the pattern\n→ Build the simplest solution\n→ Ship in 2 weeks\n→ Measure what matters\n→ Repeat\n\nFeatures don't win markets.\nSolutions do.",
    likes: 9823,
    comments: 456,
    reposts: 1890,
    impressions: 178000,
    niche: "Startups",
    hookType: "Bold Statement",
    format: "Framework",
  },
  {
    id: "3",
    author: "Maria Garcia",
    headline: "Leadership Coach | Author",
    avatar: "",
    content: "The most successful leaders I know share one trait:\n\nThey listen more than they speak.\n\nIn a world obsessed with 'thought leadership'\nand 'personal branding'\n\nThe quiet leaders are winning.\n\nThey:\n✅ Ask questions before giving answers\n✅ Admit what they don't know\n✅ Give credit to their team\n✅ Stay curious, not defensive\n✅ Lead by example, not by title\n\nLeadership isn't about being the loudest voice.\nIt's about being the most trusted one.",
    likes: 12340,
    comments: 678,
    reposts: 2560,
    impressions: 198000,
    niche: "Leadership",
    hookType: "Question",
    format: "List",
  },
  {
    id: "4",
    author: "David Kim",
    headline: "AI/ML Engineer @ BigTech",
    avatar: "",
    content: "I spent 200 hours learning AI tools this year.\n\nHere are the 7 that actually changed how I work:\n\n1. Claude for deep analysis and writing\n2. Cursor for coding 10x faster\n3. Perplexity for research\n4. Midjourney for visual content\n5. Notion AI for documentation\n6. Otter for meeting notes\n7. Gamma for presentations\n\nThe AI revolution isn't coming.\nIt's already here.\n\nWhat tools would you add to this list?",
    likes: 23100,
    comments: 1340,
    reposts: 5670,
    impressions: 412000,
    niche: "AI & Tech",
    hookType: "Number/Stat",
    format: "List",
  },
];

const niches = ["All", "Career", "Startups", "Leadership", "AI & Tech", "Marketing", "Sales", "Product"];
const formats = ["All", "List", "Story", "Framework", "Opinion", "How-to"];
const hookTypes = ["All", "Personal Story", "Bold Statement", "Question", "Number/Stat"];

export default function InspirationPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedNiche, setSelectedNiche] = useState("All");
  const [selectedFormat, setSelectedFormat] = useState("All");
  const [savedPosts, setSavedPosts] = useState<Set<string>>(new Set());

  const toggleSave = (id: string) => {
    setSavedPosts((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
        toast.success("Removed from saved");
      } else {
        next.add(id);
        toast.success("Saved to collection!");
      }
      return next;
    });
  };

  const filteredPosts = demoViralPosts.filter((post) => {
    if (selectedNiche !== "All" && post.niche !== selectedNiche) return false;
    if (selectedFormat !== "All" && post.format !== selectedFormat) return false;
    if (searchQuery && !post.content.toLowerCase().includes(searchQuery.toLowerCase())) return false;
    return true;
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Inspiration</h1>
          <p className="text-muted-foreground">Discover viral LinkedIn posts and get inspired</p>
        </div>
        <Button variant="outline">
          <Sparkles className="mr-2 h-4 w-4" />
          Find Ideas for Me
        </Button>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-3">
        <div className="relative flex-1 min-w-[200px]">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search posts..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9"
          />
        </div>
        <Select value={selectedNiche} onValueChange={(v) => v && setSelectedNiche(v)}>
          <SelectTrigger className="w-[140px]">
            <SelectValue placeholder="Niche" />
          </SelectTrigger>
          <SelectContent>
            {niches.map((n) => (
              <SelectItem key={n} value={n}>{n}</SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select value={selectedFormat} onValueChange={(v) => v && setSelectedFormat(v)}>
          <SelectTrigger className="w-[140px]">
            <SelectValue placeholder="Format" />
          </SelectTrigger>
          <SelectContent>
            {formats.map((f) => (
              <SelectItem key={f} value={f}>{f}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Posts Grid */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        {filteredPosts.map((post) => (
          <Card key={post.id} className="hover:shadow-md transition-shadow">
            <CardContent className="p-5">
              {/* Author */}
              <div className="flex items-center gap-3 mb-3">
                <div className="h-10 w-10 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center text-white font-bold text-sm">
                  {post.author[0]}
                </div>
                <div>
                  <p className="font-semibold text-sm">{post.author}</p>
                  <p className="text-xs text-muted-foreground">{post.headline}</p>
                </div>
              </div>

              {/* Content */}
              <p className="text-sm whitespace-pre-wrap line-clamp-6">{post.content}</p>

              {/* Tags */}
              <div className="mt-3 flex gap-2">
                <Badge variant="secondary" className="text-xs">{post.niche}</Badge>
                <Badge variant="outline" className="text-xs">{post.format}</Badge>
                <Badge variant="outline" className="text-xs">{post.hookType}</Badge>
              </div>

              {/* Metrics */}
              <div className="mt-3 flex items-center gap-4 text-xs text-muted-foreground">
                <span className="flex items-center gap-1">
                  <Heart className="h-3 w-3" />
                  {post.likes.toLocaleString()}
                </span>
                <span className="flex items-center gap-1">
                  <MessageCircle className="h-3 w-3" />
                  {post.comments.toLocaleString()}
                </span>
                <span className="flex items-center gap-1">
                  <Repeat2 className="h-3 w-3" />
                  {post.reposts.toLocaleString()}
                </span>
                <span className="flex items-center gap-1">
                  <Eye className="h-3 w-3" />
                  {post.impressions.toLocaleString()}
                </span>
              </div>

              {/* Actions */}
              <div className="mt-4 flex gap-2">
                <Button
                  size="sm"
                  variant={savedPosts.has(post.id) ? "default" : "outline"}
                  onClick={() => toggleSave(post.id)}
                  className={savedPosts.has(post.id) ? "bg-[#0A66C2]" : ""}
                >
                  <Bookmark className="mr-1 h-3 w-3" />
                  {savedPosts.has(post.id) ? "Saved" : "Save"}
                </Button>
                <a href="/create" className={buttonVariants({ size: "sm", variant: "outline" })}>
                  <RefreshCw className="mr-1 h-3 w-3" />
                  Repurpose
                </a>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
