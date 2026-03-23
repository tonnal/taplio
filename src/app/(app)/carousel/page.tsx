"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Plus,
  Trash2,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  Download,
  RefreshCw,
  GripVertical,
  Palette,
} from "lucide-react";
import { toast } from "sonner";

interface Slide {
  id: string;
  title: string;
  body: string;
  bgColor: string;
}

const defaultSlides: Slide[] = [
  { id: "1", title: "5 Habits That Changed My Career", body: "A thread on personal growth", bgColor: "#0A66C2" },
  { id: "2", title: "1. Wake Up Early", body: "Starting at 5 AM gave me 3 extra hours of focused work every day", bgColor: "#0A66C2" },
  { id: "3", title: "2. Read Daily", body: "30 minutes of reading = 20+ books per year. Knowledge compounds.", bgColor: "#0A66C2" },
  { id: "4", title: "3. Network Intentionally", body: "One meaningful connection per week > 100 random LinkedIn requests", bgColor: "#0A66C2" },
  { id: "5", title: "Follow for More", body: "Hit the follow button for daily career tips & insights", bgColor: "#0A66C2" },
];

const bgPresets = [
  "#0A66C2", "#1a1a2e", "#16213e", "#0f3460",
  "#533483", "#e94560", "#2d6a4f", "#264653",
];

export default function CarouselPage() {
  const [slides, setSlides] = useState<Slide[]>(defaultSlides);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [aiTopic, setAiTopic] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);

  const addSlide = () => {
    setSlides([
      ...slides,
      {
        id: Date.now().toString(),
        title: "New Slide",
        body: "Add your content here",
        bgColor: slides[slides.length - 1]?.bgColor || "#0A66C2",
      },
    ]);
    setCurrentSlide(slides.length);
  };

  const removeSlide = (index: number) => {
    if (slides.length <= 1) return;
    setSlides(slides.filter((_, i) => i !== index));
    setCurrentSlide(Math.max(0, currentSlide - 1));
  };

  const updateSlide = (index: number, field: keyof Slide, value: string) => {
    setSlides(slides.map((s, i) => (i === index ? { ...s, [field]: value } : s)));
  };

  const handleAiGenerate = () => {
    if (!aiTopic.trim()) {
      toast.error("Please enter a topic");
      return;
    }
    setIsGenerating(true);
    setTimeout(() => {
      setSlides([
        { id: "g1", title: aiTopic, body: "A comprehensive guide", bgColor: "#0A66C2" },
        { id: "g2", title: "The Problem", body: "Most people struggle with this because they don't have a clear framework", bgColor: "#0A66C2" },
        { id: "g3", title: "Step 1: Understand", body: "Before you can solve any problem, you need to deeply understand it", bgColor: "#0A66C2" },
        { id: "g4", title: "Step 2: Plan", body: "Create a simple, actionable plan. Don't overcomplicate it.", bgColor: "#0A66C2" },
        { id: "g5", title: "Step 3: Execute", body: "Consistent action beats perfect planning. Start before you're ready.", bgColor: "#0A66C2" },
        { id: "g6", title: "Step 4: Review", body: "Track your progress weekly. Adjust your approach based on results.", bgColor: "#0A66C2" },
        { id: "g7", title: "Key Takeaway", body: `Master ${aiTopic.toLowerCase()} by following this simple 4-step framework`, bgColor: "#0A66C2" },
        { id: "g8", title: "Follow for More!", body: "Like this carousel? Follow me for daily insights and tips.", bgColor: "#0A66C2" },
      ]);
      setCurrentSlide(0);
      setIsGenerating(false);
      toast.success("Carousel generated!");
    }, 1500);
  };

  const current = slides[currentSlide];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Carousel Builder</h1>
          <p className="text-muted-foreground">Create stunning LinkedIn carousels</p>
        </div>
        <Button variant="outline" onClick={() => toast.success("PDF export coming soon!")}>
          <Download className="mr-2 h-4 w-4" />
          Export PDF
        </Button>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Preview */}
        <div className="space-y-4">
          {/* Slide Preview */}
          <Card>
            <CardContent className="p-6">
              <div
                className="aspect-[4/5] rounded-lg flex flex-col items-center justify-center p-8 text-white text-center transition-colors"
                style={{ backgroundColor: current?.bgColor || "#0A66C2" }}
              >
                <h2 className="text-2xl font-bold mb-4">{current?.title || "Title"}</h2>
                <p className="text-lg opacity-90">{current?.body || "Body text"}</p>
                <div className="mt-auto pt-8 text-sm opacity-60">
                  {currentSlide + 1} / {slides.length}
                </div>
              </div>

              {/* Navigation */}
              <div className="flex items-center justify-between mt-4">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setCurrentSlide(Math.max(0, currentSlide - 1))}
                  disabled={currentSlide === 0}
                >
                  <ChevronLeft className="h-4 w-4" />
                </Button>
                <div className="flex gap-1">
                  {slides.map((_, i) => (
                    <button
                      key={i}
                      className={`h-2 w-2 rounded-full transition-colors ${
                        i === currentSlide ? "bg-[#0A66C2]" : "bg-gray-300"
                      }`}
                      onClick={() => setCurrentSlide(i)}
                    />
                  ))}
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setCurrentSlide(Math.min(slides.length - 1, currentSlide + 1))}
                  disabled={currentSlide === slides.length - 1}
                >
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* AI Generate */}
          <Card>
            <CardHeader>
              <CardTitle className="text-sm flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-[#0A66C2]" />
                AI Auto-Generate
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Input
                placeholder="Enter a topic for your carousel..."
                value={aiTopic}
                onChange={(e) => setAiTopic(e.target.value)}
              />
              <Button
                onClick={handleAiGenerate}
                disabled={isGenerating}
                className="w-full bg-[#0A66C2] hover:bg-[#004182]"
              >
                {isGenerating ? (
                  <RefreshCw className="mr-2 h-4 w-4 animate-spin" />
                ) : (
                  <Sparkles className="mr-2 h-4 w-4" />
                )}
                Generate Carousel
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Editor */}
        <div className="space-y-4">
          {/* Current Slide Editor */}
          {current && (
            <Card>
              <CardHeader>
                <CardTitle className="text-sm">
                  Slide {currentSlide + 1} of {slides.length}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label>Title</Label>
                  <Input
                    value={current.title}
                    onChange={(e) => updateSlide(currentSlide, "title", e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label>Body</Label>
                  <Textarea
                    value={current.body}
                    onChange={(e) => updateSlide(currentSlide, "body", e.target.value)}
                    className="min-h-[100px]"
                  />
                </div>
                <div className="space-y-2">
                  <Label className="flex items-center gap-2">
                    <Palette className="h-4 w-4" />
                    Background Color
                  </Label>
                  <div className="flex gap-2 flex-wrap">
                    {bgPresets.map((color) => (
                      <button
                        key={color}
                        className={`h-8 w-8 rounded-full border-2 transition-transform ${
                          current.bgColor === color ? "border-foreground scale-110" : "border-transparent"
                        }`}
                        style={{ backgroundColor: color }}
                        onClick={() => updateSlide(currentSlide, "bgColor", color)}
                      />
                    ))}
                    <input
                      type="color"
                      value={current.bgColor}
                      onChange={(e) => updateSlide(currentSlide, "bgColor", e.target.value)}
                      className="h-8 w-8 rounded-full cursor-pointer"
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Slide List */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm">All Slides</CardTitle>
                <Button size="sm" variant="outline" onClick={addSlide}>
                  <Plus className="mr-1 h-3 w-3" />
                  Add Slide
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {slides.map((slide, i) => (
                  <div
                    key={slide.id}
                    className={`flex items-center gap-2 rounded-lg border p-3 cursor-pointer transition-colors ${
                      i === currentSlide ? "border-[#0A66C2] bg-[#0A66C2]/5" : "hover:bg-accent/50"
                    }`}
                    onClick={() => setCurrentSlide(i)}
                  >
                    <GripVertical className="h-4 w-4 text-muted-foreground cursor-grab" />
                    <div
                      className="h-6 w-6 rounded shrink-0"
                      style={{ backgroundColor: slide.bgColor }}
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate">{slide.title}</p>
                    </div>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={(e) => {
                        e.stopPropagation();
                        removeSlide(i);
                      }}
                      disabled={slides.length <= 1}
                    >
                      <Trash2 className="h-3 w-3" />
                    </Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
